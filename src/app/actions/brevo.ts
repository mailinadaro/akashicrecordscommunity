"use server";

import {
  brevoOptinSchema,
  type BrevoOptinActionResult,
  type BrevoOptinField,
  type BrevoOptinFunnel,
  type BrevoOptinInput,
  type BrevoOptinParsed,
} from "@/lib/schemas/brevo-optin";
import {
  getOnboardingPlanMeta,
  onboardingWhatsappSchema,
  type OnboardingPlan,
  type OnboardingWhatsappField,
  type OnboardingWhatsappInput,
  type OnboardingWhatsappParsed,
  type OnboardingWhatsappResult,
} from "@/lib/schemas/onboarding-whatsapp";
import { subscribeToKitReplay } from "@/app/actions/kit";

const BREVO_CONTACTS_ENDPOINT = "https://api.brevo.com/v3/contacts";
const BREVO_SMTP_EMAIL_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const BREVO_EVENT_LIST_ID = 79;
const DEFAULT_BREVO_REPLAY_LIST_ID = 86;
const DEFAULT_BREVO_ONBOARDING_LIST_ID = 88;
const DEFAULT_BREVO_BUYER_LIST_IDS: Readonly<Record<OnboardingPlan, number | null>> = {
  anual: 83,
  trimestral: 82,
  iniciacion: 80,
  general: null,
};
const DEFAULT_ONBOARDING_ALERT_RECIPIENTS = [
  { email: "mailinadaromdp@gmail.com", name: "Mailin" },
  { email: "ferdevasconcelos2@gmail.com", name: "Fer" },
] as const;
const CRM_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/1Uebiv1EgC3PEyJMmw1KkRMp24hAIL4lSBV6QY7jHSwA/edit?usp=drivesdk";
const BASE_HISTORICA_SHEET_URL =
  "https://docs.google.com/spreadsheets/d/10OIkUZbLU8CiQEuKagMZBLiTYLZ84vmk9jDPhPALN6I/edit?usp=drivesdk";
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

const inFlightOnboardingRequests = new Map<
  string,
  Promise<OnboardingWhatsappResult>
>();

function parsePositiveIntEnv(
  raw: string | undefined,
  fallback: number
): number {
  const parsed = Number.parseInt(raw?.trim() ?? "", 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function resolveOnboardingListIds(plan: OnboardingPlan): number[] {
  const onboardingListId = parsePositiveIntEnv(
    process.env.BREVO_ONBOARDING_LIST_ID,
    DEFAULT_BREVO_ONBOARDING_LIST_ID
  );

  const envMap: Readonly<Record<OnboardingPlan, string | undefined>> = {
    anual: process.env.BREVO_BUYER_ANUAL_LIST_ID,
    trimestral: process.env.BREVO_BUYER_TRIMESTRAL_LIST_ID,
    iniciacion: process.env.BREVO_BUYER_INICIACION_LIST_ID,
    general: undefined,
  };

  const defaultBuyerListId = DEFAULT_BREVO_BUYER_LIST_IDS[plan];
  const buyerListId =
    defaultBuyerListId === null
      ? null
      : parsePositiveIntEnv(envMap[plan], defaultBuyerListId);

  return buyerListId && buyerListId !== onboardingListId
    ? [onboardingListId, buyerListId]
    : [onboardingListId];
}

function resolveAlertRecipients(): Array<{ email: string; name?: string }> {
  const raw = process.env.ONBOARDING_ALERT_EMAILS?.trim();
  if (!raw) {
    return DEFAULT_ONBOARDING_ALERT_RECIPIENTS.map((item) => ({ ...item }));
  }

  const parsed = raw
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter((entry) => entry.includes("@"));

  if (parsed.length === 0) {
    return DEFAULT_ONBOARDING_ALERT_RECIPIENTS.map((item) => ({ ...item }));
  }

  return parsed.map((email) => ({ email }));
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getMexicoTimestampLabel(): string {
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: "America/Mexico_City",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date());
}

function buildBuyerWelcomeMessage(
  firstName: string,
  planShortLabel: string
): string {
  return `Hola ${firstName}, qué alegría darte la bienvenida a ${planShortLabel} 💜 Te escribimos del equipo de Tamara en Akashic Records Community para confirmar que ya pudiste ingresar a Circle y a nuestra comunidad de WhatsApp. ¿Cómo te fue con tus accesos?`;
}

async function sendInternalOnboardingAlert(
  data: OnboardingWhatsappParsed,
  listIds: readonly number[],
  brevoSynced: boolean,
  whatsappDuplicateInBrevo: boolean,
  apiKey: string,
  signal: AbortSignal
): Promise<boolean> {
  const planMeta = getOnboardingPlanMeta(data.plan);
  const firstName = extractFirstName(data.fullName) || data.fullName;
  const waDigits = data.whatsappE164.replace(/\D/g, "");
  const prefilledWelcome = buildBuyerWelcomeMessage(
    firstName,
    planMeta.shortLabel
  );
  const waDirectUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(prefilledWelcome)}`;
  const timestampMx = getMexicoTimestampLabel();

  const safeName = escapeHtml(data.fullName);
  const safeEmail = escapeHtml(data.email);
  const safeWhatsapp = escapeHtml(data.whatsappE164);
  const safePlan = escapeHtml(planMeta.label);
  const safeOrder = data.orderNumber ? escapeHtml(data.orderNumber) : "—";
  const safeTimestamp = escapeHtml(timestampMx);

  const brevoStatusHtml = brevoSynced
    ? whatsappDuplicateInBrevo
      ? `✅ Contacto agregado automáticamente a las listas de Brevo <strong>#${listIds.join(", #")}</strong> (auto-excluido de campañas de venta). <em>Nota: este número de WhatsApp ya estaba asociado a otro correo en Brevo, por eso el teléfono quedó registrado aquí abajo para actualizar la Base Histórica.</em>`
      : `✅ Contacto y WhatsApp guardados automáticamente en Brevo (listas <strong>#${listIds.join(", #")}</strong> — auto-excluido de campañas de venta).`
    : `⚠️ No se pudo actualizar Brevo automáticamente; agrega manualmente <strong>${safeEmail}</strong> a la lista de compradores correspondiente.`;

  const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:24px;background:#f7f4f0;font-family:Arial,Helvetica,sans-serif;color:#2c193d;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e7dfd4;border-radius:14px;overflow:hidden;">
    <div style="background:#331e45;color:#ffffff;padding:20px 24px;">
      <p style="margin:0 0 6px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#e3b778;">Alerta de Compra · Onboarding &lt; 24h</p>
      <h1 style="margin:0;font-size:20px;line-height:1.3;">Nueva compra: ${safePlan}</h1>
    </div>
    <div style="padding:24px;">
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;">
        Se registró una nueva compra y el comprador confirmó su WhatsApp en la página de agradecimiento.
      </p>

      <table role="presentation" style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
        <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6c5a7a;width:140px;">Nombre</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:700;">${safeName}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6c5a7a;">Plan</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:700;">${safePlan}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6c5a7a;">Email de compra</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${safeEmail}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6c5a7a;">WhatsApp</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:700;">${safeWhatsapp}</td></tr>
        <tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#6c5a7a;">Referencia</td><td style="padding:8px 0;border-bottom:1px solid #eee;">${safeOrder}</td></tr>
        <tr><td style="padding:8px 0;color:#6c5a7a;">Fecha (MX)</td><td style="padding:8px 0;">${safeTimestamp}</td></tr>
      </table>

      <div style="margin:22px 0;text-align:center;">
        <a href="${waDirectUrl}" style="display:inline-block;background:#ce8b34;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;padding:14px 22px;border-radius:10px;">
          Escribir ahora por WhatsApp (Onboarding &lt; 24h)
        </a>
      </div>

      <div style="background:#faf7f2;border:1px solid #e9dec9;border-radius:10px;padding:16px 18px;margin-bottom:18px;">
        <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:#331e45;">Acciones pendientes (checklist obligatorio):</p>
        <ol style="margin:0;padding-left:18px;font-size:13px;line-height:1.65;color:#3e2c4d;">
          <li><strong>Onboarding personalizado (&lt; 24h):</strong> tocar el botón de arriba para darle la bienvenida por WhatsApp y confirmar sus accesos a Circle y grupos.</li>
          <li><strong>Actualizar el CRM de Ventas:</strong> buscar a <strong>${safeName}</strong> / <strong>${safeEmail}</strong> en <a href="${CRM_SHEET_URL}" style="color:#946533;font-weight:700;">CRM_Ventas_Comunidad</a> y marcarlo como <strong>Ganado</strong> para <strong>no volver a escribirle como lead</strong>.</li>
          <li><strong>Registrar su teléfono y compra en la Base Histórica:</strong> dejar asentado <strong>${safeWhatsapp}</strong> y esta compra en <a href="${BASE_HISTORICA_SHEET_URL}" style="color:#946533;font-weight:700;">Base 1 — Base Histórica de Clientes</a>.</li>
        </ol>
      </div>

      <p style="margin:0;font-size:12px;line-height:1.55;color:#6c5a7a;">
        ${brevoStatusHtml}
      </p>
    </div>
  </div>
</body>
</html>`;

  const response = await fetch(BREVO_SMTP_EMAIL_ENDPOINT, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: {
        name: "Akashic Records Community",
        email: "hola@akashicrecordscommunity.com",
      },
      to: resolveAlertRecipients(),
      subject: `🎉 Nueva compra (${planMeta.shortLabel}) — Onboarding <24h y actualizar CRM: ${data.fullName}`,
      htmlContent,
      tags: ["onboarding-24h-alert", `plan-${data.plan}`],
    }),
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    const err = await parseBrevoErrorBody(response);
    console.error(
      `[Brevo:OnboardingAlert] Failed to send internal alert HTTP ${response.status} (${err?.code ?? "unknown"})`
    );
    return false;
  }

  return true;
}

async function processBuyerOnboardingWhatsapp(
  data: OnboardingWhatsappParsed,
  apiKey: string
): Promise<OnboardingWhatsappResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), BREVO_TIMEOUT_MS);
  const planMeta = getOnboardingPlanMeta(data.plan);
  const listIds = resolveOnboardingListIds(data.plan);
  const firstName = extractFirstName(data.fullName) || data.fullName;

  try {
    const baseAttributes: BrevoUpsertAttributes = {
      FIRSTNAME: data.fullName,
      NOMBRE_COMPLETO: data.fullName,
      WHATSAPP: data.whatsappE164,
      FECHA_REGISTRO: getRegistrationDateIso(),
      ORIGEN_REGISTRO: planMeta.origenRegistro,
      EVENTO: planMeta.evento,
      WHATSAPP_VIP: false,
    };

    let brevoSynced = false;
    let whatsappDuplicateInBrevo = false;

    const response = await sendBrevoContactRequest(
      data.email,
      baseAttributes,
      listIds,
      apiKey,
      controller.signal
    );

    if (response.status === 201 || response.status === 204 || response.ok) {
      brevoSynced = true;
    } else if (response.status === 400) {
      const errorBody = await parseBrevoErrorBody(response);
      const normalizedMessage = errorBody?.message?.toLowerCase() ?? "";
      const duplicateIds = errorBody?.metadata?.duplicate_identifiers ?? [];
      const isDuplicateWhatsapp =
        errorBody?.code === "duplicate_parameter" &&
        (duplicateIds.includes("WHATSAPP") ||
          normalizedMessage.includes("whatsapp"));

      if (isDuplicateWhatsapp) {
        whatsappDuplicateInBrevo = true;
        const attrsWithoutWa: BrevoUpsertAttributes = {
          FIRSTNAME: baseAttributes.FIRSTNAME,
          NOMBRE_COMPLETO: baseAttributes.NOMBRE_COMPLETO,
          FECHA_REGISTRO: baseAttributes.FECHA_REGISTRO,
          ORIGEN_REGISTRO: baseAttributes.ORIGEN_REGISTRO,
          EVENTO: baseAttributes.EVENTO,
          WHATSAPP_VIP: baseAttributes.WHATSAPP_VIP,
        };
        const retryRes = await sendBrevoContactRequest(
          data.email,
          attrsWithoutWa,
          listIds,
          apiKey,
          controller.signal
        );
        if (retryRes.status === 201 || retryRes.status === 204 || retryRes.ok) {
          brevoSynced = true;
        }
      } else if (
        normalizedMessage.includes("whatsapp") ||
        normalizedMessage.includes("phone") ||
        normalizedMessage.includes("sms")
      ) {
        const whatsappMsg =
          "El número de WhatsApp no es válido para el país seleccionado. Verifica el código de país y tu número.";
        return {
          success: false,
          message: whatsappMsg,
          fieldErrors: { whatsapp: whatsappMsg },
        };
      } else if (normalizedMessage.includes("email")) {
        const emailMsg =
          "Por favor verifica que tu correo electrónico sea válido.";
        return {
          success: false,
          message: emailMsg,
          fieldErrors: { email: emailMsg },
        };
      }
    }

    const alertSent = await sendInternalOnboardingAlert(
      data,
      listIds,
      brevoSynced,
      whatsappDuplicateInBrevo,
      apiKey,
      controller.signal
    );

    if (brevoSynced || alertSent) {
      return {
        success: true,
        subscriberName: firstName,
        whatsappE164: data.whatsappE164,
      };
    }

    return {
      success: false,
      message:
        "No pudimos guardar tu WhatsApp en este momento. Intenta nuevamente o escríbenos directo por WhatsApp abajo.",
    };
  } catch (error) {
    const isAbort = error instanceof Error && error.name === "AbortError";
    console.error(
      isAbort
        ? "[Brevo:Onboarding] Request timed out"
        : "[Brevo:Onboarding] Network error during buyer onboarding sync"
    );
    return {
      success: false,
      message:
        "Ocurrió un error de conexión al guardar tu WhatsApp. Intenta nuevamente o escríbenos directo por WhatsApp abajo.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

function extractOnboardingFieldErrors(
  issues: ReadonlyArray<{ path: PropertyKey[]; message: string }>
): Partial<Record<OnboardingWhatsappField, string>> {
  const fieldErrors: Partial<Record<OnboardingWhatsappField, string>> = {};
  const validFields = new Set<OnboardingWhatsappField>([
    "fullName",
    "email",
    "countryCode",
    "whatsapp",
  ]);

  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && validFields.has(key as OnboardingWhatsappField)) {
      const field = key as OnboardingWhatsappField;
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
  }

  return fieldErrors;
}

/**
 * Confirms a buyer's WhatsApp on post-purchase thank-you pages, syncs them to
 * Brevo buyer/onboarding lists (#88 + #83/#82/#80), and sends an instant
 * transactional alert email to Mailin and Fer for <24h onboarding and CRM sync.
 */
export async function confirmBuyerOnboardingWhatsapp(
  rawInput: OnboardingWhatsappInput
): Promise<OnboardingWhatsappResult> {
  const parsed = onboardingWhatsappSchema.safeParse(rawInput);

  if (!parsed.success) {
    const fieldErrors = extractOnboardingFieldErrors(parsed.error.issues);
    const firstMessage =
      parsed.error.issues[0]?.message ??
      "Por favor completa tu nombre, correo de compra y número de WhatsApp.";
    return {
      success: false,
      message: firstMessage,
      fieldErrors,
    };
  }

  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return {
      success: true,
      subscriberName: extractFirstName(parsed.data.fullName),
      whatsappE164: parsed.data.whatsappE164,
    };
  }

  const brevoApiKey = process.env.BREVO_AKASHIC_API_KEY?.trim();
  if (!brevoApiKey) {
    console.error(
      "[Brevo:Onboarding] Missing BREVO_AKASHIC_API_KEY environment variable"
    );
    return {
      success: false,
      message:
        "El servicio no está disponible temporalmente. Por favor escríbenos directo por WhatsApp abajo.",
    };
  }

  const dedupeKey = `${parsed.data.email}::${parsed.data.plan}::${parsed.data.whatsappE164}`;
  const existing = inFlightOnboardingRequests.get(dedupeKey);
  if (existing) {
    return existing;
  }

  const promise = processBuyerOnboardingWhatsapp(
    parsed.data,
    brevoApiKey
  ).finally(() => {
    inFlightOnboardingRequests.delete(dedupeKey);
  });

  inFlightOnboardingRequests.set(dedupeKey, promise);
  return promise;
}
