"use server";

import {
  brevoOptinSchema,
  type BrevoOptinActionResult,
  type BrevoOptinField,
  type BrevoOptinFunnel,
  type BrevoOptinInput,
  type BrevoOptinParsed,
} from "@/lib/schemas/brevo-optin";
import { subscribeToKitReplay } from "@/app/actions/kit";

const BREVO_CONTACTS_ENDPOINT = "https://api.brevo.com/v3/contacts";
const BREVO_EVENT_LIST_ID = 79;
const DEFAULT_BREVO_REPLAY_LIST_ID = 86;
const BREVO_TIMEOUT_MS = 10_000;

function resolveBrevoListIds(funnel: BrevoOptinFunnel): number[] {
  if (funnel !== "replay") {
    return [BREVO_EVENT_LIST_ID];
  }

  const envReplayId = Number.parseInt(
    process.env.BREVO_REPLAY_LIST_ID?.trim() ?? "",
    10
  );
  const replayListId =
    Number.isInteger(envReplayId) && envReplayId > 0
      ? envReplayId
      : DEFAULT_BREVO_REPLAY_LIST_ID;

  // Keep Replay leads strictly isolated in list 86 so they never trigger
  // live-event automations tied to list 79.
  return [replayListId];
}

function extractFirstName(fullName: string): string {
  const firstToken = fullName.trim().split(/\s+/)[0] ?? "";
  return firstToken.slice(0, 48);
}

/**
 * Deduplicates concurrent identical submissions in the same Node process
 * so rapid double-submits do not issue redundant Brevo API requests.
 */
const inFlightRequests = new Map<string, Promise<BrevoOptinActionResult>>();

interface BrevoApiErrorBody {
  code?: string;
  message?: string;
  metadata?: {
    duplicate_identifiers?: string[];
  };
}

interface BrevoUpsertAttributes {
  FIRSTNAME: string;
  NOMBRE_COMPLETO: string;
  WHATSAPP?: string;
  FECHA_REGISTRO: string;
  ORIGEN_REGISTRO: string;
  EVENTO: string;
  WHATSAPP_VIP: boolean;
}

function getRegistrationDateIso(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function extractFieldErrors(
  issues: ReadonlyArray<{ path: PropertyKey[]; message: string }>
): Partial<Record<BrevoOptinField, string>> {
  const fieldErrors: Partial<Record<BrevoOptinField, string>> = {};
  const validFields = new Set<BrevoOptinField>([
    "fullName",
    "email",
    "countryCode",
    "whatsapp",
  ]);

  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && validFields.has(key as BrevoOptinField)) {
      const field = key as BrevoOptinField;
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
  }

  return fieldErrors;
}

async function parseBrevoErrorBody(
  response: Response
): Promise<BrevoApiErrorBody | null> {
  try {
    const rawText = await response.text();
    if (!rawText) return null;
    return JSON.parse(rawText) as BrevoApiErrorBody;
  } catch {
    return null;
  }
}

async function sendBrevoContactRequest(
  email: string,
  attributes: BrevoUpsertAttributes,
  listIds: readonly number[],
  apiKey: string,
  signal: AbortSignal
): Promise<Response> {
  // Do not send emailBlacklisted, smsBlacklisted, or OPT_IN so existing
  // communication consent preferences in Brevo remain untouched.
  const payload = {
    email,
    attributes,
    listIds,
    updateEnabled: true,
  };

  return fetch(BREVO_CONTACTS_ENDPOINT, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal,
  });
}

async function upsertBrevoContact(
  data: BrevoOptinParsed,
  apiKey: string
): Promise<BrevoOptinActionResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), BREVO_TIMEOUT_MS);
  const listIds = resolveBrevoListIds(data.funnel);
  const firstName = extractFirstName(data.fullName);

  try {
    const baseAttributes: BrevoUpsertAttributes = {
      FIRSTNAME: data.fullName,
      NOMBRE_COMPLETO: data.fullName,
      WHATSAPP: data.whatsappE164,
      FECHA_REGISTRO: getRegistrationDateIso(),
      ORIGEN_REGISTRO: data.origenRegistro,
      EVENTO: data.evento,
      WHATSAPP_VIP: false,
    };

    const response = await sendBrevoContactRequest(
      data.email,
      baseAttributes,
      listIds,
      apiKey,
      controller.signal
    );

    if (response.status === 201 || response.status === 204 || response.ok) {
      return { success: true, subscriberName: firstName };
    }

    const errorBody = await parseBrevoErrorBody(response);

    if (response.status === 400) {
      const normalizedMessage = errorBody?.message?.toLowerCase() ?? "";
      const duplicateIds = errorBody?.metadata?.duplicate_identifiers ?? [];
      const isDuplicateWhatsapp =
        errorBody?.code === "duplicate_parameter" &&
        (duplicateIds.includes("WHATSAPP") ||
          normalizedMessage.includes("whatsapp"));

      // If this WhatsApp already belongs to another email contact in Brevo,
      // still register the new email in the target lists so the lead receives access.
      if (isDuplicateWhatsapp) {
        console.warn(
          "[Brevo] Duplicate WHATSAPP identifier detected; retrying upsert without WHATSAPP"
        );
        const attributesWithoutWhatsapp: BrevoUpsertAttributes = {
          FIRSTNAME: baseAttributes.FIRSTNAME,
          NOMBRE_COMPLETO: baseAttributes.NOMBRE_COMPLETO,
          FECHA_REGISTRO: baseAttributes.FECHA_REGISTRO,
          ORIGEN_REGISTRO: baseAttributes.ORIGEN_REGISTRO,
          EVENTO: baseAttributes.EVENTO,
          WHATSAPP_VIP: baseAttributes.WHATSAPP_VIP,
        };
        const retryResponse = await sendBrevoContactRequest(
          data.email,
          attributesWithoutWhatsapp,
          listIds,
          apiKey,
          controller.signal
        );
        if (
          retryResponse.status === 201 ||
          retryResponse.status === 204 ||
          retryResponse.ok
        ) {
          return { success: true, subscriberName: firstName };
        }
      }

      const isWhatsappError =
        normalizedMessage.includes("whatsapp") ||
        normalizedMessage.includes("phone") ||
        normalizedMessage.includes("sms");
      const isEmailError = normalizedMessage.includes("email");

      console.error(
        `[Brevo] Contact upsert rejected with HTTP 400 (${errorBody?.code ?? "unknown"})`
      );

      if (isWhatsappError) {
        const whatsappMsg =
          "El número de WhatsApp no es válido para el país seleccionado. Verifica el código de país y tu número (o escríbelo completo con +código).";
        return {
          success: false,
          message: whatsappMsg,
          fieldErrors: { whatsapp: whatsappMsg },
        };
      }

      if (isEmailError) {
        const emailMsg =
          "Por favor verifica que tu correo electrónico sea válido.";
        return {
          success: false,
          message: emailMsg,
          fieldErrors: { email: emailMsg },
        };
      }

      return {
        success: false,
        message:
          "No se pudo validar tu registro. Revisa los datos e intenta nuevamente.",
      };
    }

    if (response.status === 429) {
      return {
        success: false,
        message:
          "Estamos recibiendo muchas solicitudes en este momento. Espera unos segundos e intenta nuevamente.",
      };
    }

    console.error(
      `[Brevo] Contact upsert failed with HTTP ${response.status} (${errorBody?.code ?? "unknown"})`
    );
    return {
      success: false,
      message:
        "No se pudo completar tu registro en este momento. Por favor intenta nuevamente.",
    };
  } catch (error) {
    const isAbort = error instanceof Error && error.name === "AbortError";
    console.error(
      isAbort
        ? "[Brevo] Request timed out"
        : "[Brevo] Network error during contact upsert"
    );
    return {
      success: false,
      message:
        "Ocurrió un error de conexión al guardar tu registro. Intenta nuevamente.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function registerReplayLead(
  data: BrevoOptinParsed,
  brevoApiKey: string | undefined
): Promise<BrevoOptinActionResult> {
  const firstName = extractFirstName(data.fullName);

  const [kitResult, brevoResult] = await Promise.all([
    subscribeToKitReplay({
      firstName: firstName || data.fullName,
      email: data.email,
      whatsappE164: data.whatsappE164,
      origenCaptacion: data.origenRegistro,
    }),
    brevoApiKey
      ? upsertBrevoContact(data, brevoApiKey)
      : Promise.resolve<BrevoOptinActionResult>({
          success: false,
          message: "Brevo API key not configured",
        }),
  ]);

  if (kitResult.success) {
    if (!brevoResult.success && brevoApiKey) {
      console.warn(
        "[Brevo:Replay] Secondary backup upsert to list 86 failed; lead captured in Kit"
      );
    }
    return { success: true, subscriberName: firstName };
  }

  if (brevoResult.success) {
    console.warn(
      "[Kit:Replay] Primary Kit sync failed; lead captured in Brevo list 86 backup"
    );
    return { success: true, subscriberName: firstName };
  }

  if (brevoResult.fieldErrors) {
    return brevoResult;
  }

  if (kitResult.fieldErrors?.email) {
    return {
      success: false,
      message: kitResult.message || kitResult.fieldErrors.email,
      fieldErrors: { email: kitResult.fieldErrors.email },
    };
  }

  return {
    success: false,
    message:
      kitResult.message ||
      brevoResult.message ||
      "No se pudo completar tu registro en este momento. Por favor intenta nuevamente.",
  };
}

/**
 * Registers or updates a lead in Brevo (list 79 for live events) or,
 * for the Replay funnel, registers primarily in Kit (tag LEAD_REPLAY_ENTRE_DOS_CICLOS)
 * with a clean backup in Brevo list 86 only.
 */
export async function registerContactInBrevo(
  rawInput: BrevoOptinInput
): Promise<BrevoOptinActionResult> {
  const parsed = brevoOptinSchema.safeParse(rawInput);

  if (!parsed.success) {
    const fieldErrors = extractFieldErrors(parsed.error.issues);
    const firstMessage =
      parsed.error.issues[0]?.message ??
      "Por favor completa tu nombre, email y número de WhatsApp.";
    return {
      success: false,
      message: firstMessage,
      fieldErrors,
    };
  }

  // Honeypot anti-spam check: silently accept without calling Brevo or Kit.
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return {
      success: true,
      subscriberName: extractFirstName(parsed.data.fullName),
    };
  }

  const brevoApiKey = process.env.BREVO_AKASHIC_API_KEY?.trim();
  const kitApiKey = process.env.KIT_API_KEY?.trim();

  if (parsed.data.funnel === "replay") {
    if (!kitApiKey && !brevoApiKey) {
      console.error(
        "[Replay] Missing both KIT_API_KEY and BREVO_AKASHIC_API_KEY environment variables"
      );
      return {
        success: false,
        message:
          "El servicio de registro no está disponible temporalmente. Intenta más tarde.",
      };
    }

    const dedupeKey = `${parsed.data.email}::${parsed.data.funnel}::${parsed.data.evento}`;
    const existingRequest = inFlightRequests.get(dedupeKey);
    if (existingRequest) {
      return existingRequest;
    }

    const requestPromise = registerReplayLead(parsed.data, brevoApiKey).finally(
      () => {
        inFlightRequests.delete(dedupeKey);
      }
    );

    inFlightRequests.set(dedupeKey, requestPromise);
    return requestPromise;
  }

  if (!brevoApiKey) {
    console.error("[Brevo] Missing BREVO_AKASHIC_API_KEY environment variable");
    return {
      success: false,
      message:
        "El servicio de registro no está disponible temporalmente. Intenta más tarde.",
    };
  }

  const dedupeKey = `${parsed.data.email}::${parsed.data.funnel}::${parsed.data.evento}`;
  const existingRequest = inFlightRequests.get(dedupeKey);
  if (existingRequest) {
    return existingRequest;
  }

  const requestPromise = upsertBrevoContact(parsed.data, brevoApiKey).finally(
    () => {
      inFlightRequests.delete(dedupeKey);
    }
  );

  inFlightRequests.set(dedupeKey, requestPromise);
  return requestPromise;
}
