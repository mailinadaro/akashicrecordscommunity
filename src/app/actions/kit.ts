"use server";

import {
  kitNewsletterSchema,
  type KitNewsletterActionResult,
  type KitNewsletterField,
  type KitNewsletterInput,
  type KitNewsletterParsed,
} from "@/lib/schemas/kit-newsletter";
import {
  kitCalendarioSchema,
  type KitCalendarioActionResult,
  type KitCalendarioField,
  type KitCalendarioInput,
} from "@/lib/schemas/kit-calendario";
import {
  kitWorkbookSchema,
  type KitWorkbookActionResult,
  type KitWorkbookField,
  type KitWorkbookInput,
} from "@/lib/schemas/kit-workbook";
import { siteConfig } from "@/config/site.config";

const KIT_API_BASE = "https://api.kit.com/v4";
const DEFAULT_KIT_NEWSLETTER_FORM_ID = "10217695";
const DEFAULT_KIT_CALENDARIO_FORM_ID = "10313811";
const DEFAULT_KIT_CALENDARIO_TAG_ID = "27192514";
const DEFAULT_KIT_WORKBOOK_FORM_ID = "10315045";
const DEFAULT_KIT_WORKBOOK_TAG_ID = "27198651";
const DEFAULT_KIT_REPLAY_TAG_ID = "27427224";
const KIT_TIMEOUT_MS = 10_000;

/**
 * Deduplicates concurrent identical submissions in the same Node process
 * so rapid double-submits do not issue redundant Kit API requests.
 */
const inFlightRequests = new Map<string, Promise<KitNewsletterActionResult>>();
const inFlightCalendarioRequests = new Map<
  string,
  Promise<KitCalendarioActionResult>
>();
const inFlightWorkbookRequests = new Map<
  string,
  Promise<KitWorkbookActionResult>
>();

interface KitSubscriberResponse {
  subscriber?: {
    id?: number;
    first_name?: string | null;
    email_address?: string;
    state?: string;
  };
  errors?: string[];
}

interface KitErrorBody {
  errors?: string[];
  message?: string;
}

function extractFieldErrors(
  issues: ReadonlyArray<{ path: PropertyKey[]; message: string }>
): Partial<Record<KitNewsletterField, string>> {
  const fieldErrors: Partial<Record<KitNewsletterField, string>> = {};
  const validFields = new Set<KitNewsletterField>([
    "firstName",
    "email",
    "countryCode",
    "whatsapp",
  ]);

  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && validFields.has(key as KitNewsletterField)) {
      const field = key as KitNewsletterField;
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
  }

  return fieldErrors;
}

async function parseJsonSafe<T>(response: Response): Promise<T | null> {
  try {
    const raw = await response.text();
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function upsertAndSubscribeInKit(
  data: KitNewsletterParsed,
  apiKey: string,
  formId: string
): Promise<KitNewsletterActionResult> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), KIT_TIMEOUT_MS);

  const headers: HeadersInit = {
    "X-Kit-Api-Key": apiKey,
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  try {
    // 1. Upsert subscriber with name and custom fields (whatsapp + origen_captacion)
    const upsertResponse = await fetch(`${KIT_API_BASE}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email_address: data.email,
        first_name: data.firstName,
        state: "active",
        fields: {
          whatsapp: data.whatsappE164,
          origen_captacion: data.origenCaptacion,
        },
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!upsertResponse.ok) {
      const errorBody = await parseJsonSafe<KitErrorBody>(upsertResponse);
      const joinedErrors = (errorBody?.errors ?? []).join(" ").toLowerCase();

      if (upsertResponse.status === 422) {
        if (joinedErrors.includes("email")) {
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
            "No pudimos validar tus datos. Revísalos e intenta nuevamente.",
        };
      }

      if (upsertResponse.status === 429) {
        return {
          success: false,
          message:
            "Estamos recibiendo muchas solicitudes en este momento. Espera unos segundos e intenta nuevamente.",
        };
      }

      console.error(
        `[Kit] Subscriber upsert failed with HTTP ${upsertResponse.status}`
      );
      return {
        success: false,
        message:
          "No pudimos completar tu suscripción en este momento. Por favor intenta nuevamente.",
      };
    }

    const upsertJson =
      await parseJsonSafe<KitSubscriberResponse>(upsertResponse);
    const subscriberId = upsertJson?.subscriber?.id;
    const referrer = `${siteConfig.seo.siteUrl}/newsletter`;

    // 2. Associate the subscriber with the Kit newsletter form so form automations/incentives trigger
    const formEndpoint = subscriberId
      ? `${KIT_API_BASE}/forms/${encodeURIComponent(formId)}/subscribers/${subscriberId}`
      : `${KIT_API_BASE}/forms/${encodeURIComponent(formId)}/subscribers`;

    const formBody = subscriberId
      ? { referrer }
      : { email_address: data.email, referrer };

    const formResponse = await fetch(formEndpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(formBody),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!formResponse.ok) {
      if (formResponse.status === 429) {
        return {
          success: false,
          message:
            "Estamos recibiendo muchas solicitudes en este momento. Espera unos segundos e intenta nuevamente.",
        };
      }

      console.error(
        `[Kit] Form subscription failed for form ${formId} with HTTP ${formResponse.status}`
      );
      return {
        success: false,
        message:
          "No pudimos completar tu suscripción al newsletter en este momento. Intenta nuevamente.",
      };
    }

    return {
      success: true,
      subscriberName: data.firstName,
    };
  } catch (error) {
    const isAbort = error instanceof Error && error.name === "AbortError";
    console.error(
      isAbort
        ? "[Kit] Request timed out"
        : "[Kit] Network error during newsletter subscription"
    );
    return {
      success: false,
      message:
        "Ocurrió un error de conexión al guardar tu suscripción. Intenta nuevamente.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Registers or updates a subscriber in Kit API v4 (with WhatsApp custom field)
 * and subscribes them to the configured Kit Newsletter form.
 */
export async function subscribeToKitNewsletter(
  rawInput: KitNewsletterInput
): Promise<KitNewsletterActionResult> {
  const parsed = kitNewsletterSchema.safeParse(rawInput);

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

  // Honeypot anti-spam check: silently accept without calling Kit.
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return { success: true, subscriberName: parsed.data.firstName };
  }

  const apiKey = process.env.KIT_API_KEY?.trim();
  if (!apiKey) {
    console.error("[Kit] Missing KIT_API_KEY environment variable");
    return {
      success: false,
      message:
        "El servicio de suscripción no está disponible temporalmente. Intenta más tarde.",
    };
  }

  const formId =
    process.env.KIT_NEWSLETTER_FORM_ID?.trim() ||
    DEFAULT_KIT_NEWSLETTER_FORM_ID;

  const dedupeKey = `${parsed.data.email}::${formId}`;
  const existingRequest = inFlightRequests.get(dedupeKey);
  if (existingRequest) {
    return existingRequest;
  }

  const requestPromise = upsertAndSubscribeInKit(
    parsed.data,
    apiKey,
    formId
  ).finally(() => {
    inFlightRequests.delete(dedupeKey);
  });

  inFlightRequests.set(dedupeKey, requestPromise);
  return requestPromise;
}

type LeadMagnetField = "firstName" | "email";

interface LeadMagnetSubmissionData {
  readonly firstName: string;
  readonly email: string;
  readonly origenCaptacion: string;
  readonly whatsappE164?: string;
}

interface LeadMagnetActionResult {
  success: boolean;
  subscriberName?: string;
  subscriberEmail?: string;
  message?: string;
  fieldErrors?: Partial<Record<LeadMagnetField, string>>;
}

interface LeadMagnetKitOptions {
  readonly logLabel: string;
  readonly referrerPath: string;
  readonly formFailureMessage: string;
  readonly apiKey: string;
  readonly formId: string;
  readonly tagId: string;
  readonly sequenceId?: string;
}

function extractLeadMagnetFieldErrors<TField extends LeadMagnetField>(
  issues: ReadonlyArray<{ path: PropertyKey[]; message: string }>
): Partial<Record<TField, string>> {
  const fieldErrors: Partial<Record<TField, string>> = {};
  const validFields = new Set<LeadMagnetField>(["firstName", "email"]);

  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && validFields.has(key as LeadMagnetField)) {
      const field = key as TField;
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
  }

  return fieldErrors;
}

async function upsertAndSubscribeLeadMagnetInKit(
  data: LeadMagnetSubmissionData,
  options: LeadMagnetKitOptions
): Promise<LeadMagnetActionResult> {
  const {
    logLabel,
    referrerPath,
    formFailureMessage,
    apiKey,
    formId,
    tagId,
    sequenceId,
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), KIT_TIMEOUT_MS);

  const headers: HeadersInit = {
    "X-Kit-Api-Key": apiKey,
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  try {
    // 1. Upsert subscriber with name, origen_captacion, and optional whatsapp custom field
    const customFields: Record<string, string> = {
      origen_captacion: data.origenCaptacion,
    };
    if (data.whatsappE164) {
      customFields.whatsapp = data.whatsappE164;
    }

    const upsertResponse = await fetch(`${KIT_API_BASE}/subscribers`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email_address: data.email,
        first_name: data.firstName,
        state: "active",
        fields: customFields,
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!upsertResponse.ok) {
      const errorBody = await parseJsonSafe<KitErrorBody>(upsertResponse);
      const joinedErrors = (errorBody?.errors ?? []).join(" ").toLowerCase();

      if (upsertResponse.status === 422) {
        if (joinedErrors.includes("email")) {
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
            "No pudimos validar tus datos. Revísalos e intenta nuevamente.",
        };
      }

      if (upsertResponse.status === 429) {
        return {
          success: false,
          message:
            "Estamos recibiendo muchas solicitudes en este momento. Espera unos segundos e intenta nuevamente.",
        };
      }

      console.error(
        `[Kit:${logLabel}] Subscriber upsert failed with HTTP ${upsertResponse.status}`
      );
      return {
        success: false,
        message:
          "No pudimos completar tu registro en este momento. Por favor intenta nuevamente.",
      };
    }

    const upsertJson =
      await parseJsonSafe<KitSubscriberResponse>(upsertResponse);
    const subscriberId = upsertJson?.subscriber?.id;
    const referrer = `${siteConfig.seo.siteUrl}${referrerPath}`;

    // 2. Associate subscriber with the Kit form (triggers Incentive Email)
    if (formId) {
      const formEndpoint = subscriberId
        ? `${KIT_API_BASE}/forms/${encodeURIComponent(formId)}/subscribers/${subscriberId}`
        : `${KIT_API_BASE}/forms/${encodeURIComponent(formId)}/subscribers`;

      const formBody = subscriberId
        ? { referrer }
        : { email_address: data.email, referrer };

      const formResponse = await fetch(formEndpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(formBody),
        cache: "no-store",
        signal: controller.signal,
      });

      if (!formResponse.ok) {
        if (formResponse.status === 429) {
          return {
            success: false,
            message:
              "Estamos recibiendo muchas solicitudes en este momento. Espera unos segundos e intenta nuevamente.",
          };
        }

        console.error(
          `[Kit:${logLabel}] Form subscription failed for form ${formId} with HTTP ${formResponse.status}`
        );
        return {
          success: false,
          message: formFailureMessage,
        };
      }
    }

    // 3. Apply lead-magnet tag (non-blocking if form succeeded)
    if (tagId) {
      const tagEndpoint = subscriberId
        ? `${KIT_API_BASE}/tags/${encodeURIComponent(tagId)}/subscribers/${subscriberId}`
        : `${KIT_API_BASE}/tags/${encodeURIComponent(tagId)}/subscribers`;

      const tagBody = subscriberId ? {} : { email_address: data.email };

      const tagResponse = await fetch(tagEndpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(tagBody),
        cache: "no-store",
        signal: controller.signal,
      });

      if (!tagResponse.ok) {
        console.warn(
          `[Kit:${logLabel}] Tagging failed for tag ${tagId} with HTTP ${tagResponse.status}`
        );
      }
    }

    // 4. Optional sequence enrollment if configured
    if (sequenceId) {
      const seqEndpoint = subscriberId
        ? `${KIT_API_BASE}/sequences/${encodeURIComponent(sequenceId)}/subscribers/${subscriberId}`
        : `${KIT_API_BASE}/sequences/${encodeURIComponent(sequenceId)}/subscribers`;

      const seqBody = subscriberId ? {} : { email_address: data.email };

      const seqResponse = await fetch(seqEndpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(seqBody),
        cache: "no-store",
        signal: controller.signal,
      });

      if (!seqResponse.ok) {
        console.warn(
          `[Kit:${logLabel}] Sequence enrollment failed for sequence ${sequenceId} with HTTP ${seqResponse.status}`
        );
      }
    }

    return {
      success: true,
      subscriberName: data.firstName,
      subscriberEmail: data.email,
    };
  } catch (error) {
    const isAbort = error instanceof Error && error.name === "AbortError";
    console.error(
      isAbort
        ? `[Kit:${logLabel}] Request timed out`
        : `[Kit:${logLabel}] Network error during lead-magnet subscription`
    );
    return {
      success: false,
      message:
        "Ocurrió un error de conexión al enviar tu solicitud. Intenta nuevamente.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Registers or updates a subscriber in Kit API v4, associates them with the
 * evergreen Monthly Transits Calendar form (triggering the delivery email),
 * and applies the LEAD_MAGNET_CALENDARIO tag.
 */
export async function subscribeToKitCalendario(
  rawInput: KitCalendarioInput
): Promise<KitCalendarioActionResult> {
  const parsed = kitCalendarioSchema.safeParse(rawInput);

  if (!parsed.success) {
    const fieldErrors = extractLeadMagnetFieldErrors<KitCalendarioField>(
      parsed.error.issues
    );
    const firstMessage =
      parsed.error.issues[0]?.message ??
      "Por favor completa tu nombre y correo electrónico.";
    return {
      success: false,
      message: firstMessage,
      fieldErrors,
    };
  }

  // Honeypot anti-spam check: silently accept without calling Kit.
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return {
      success: true,
      subscriberName: parsed.data.firstName,
      subscriberEmail: parsed.data.email,
    };
  }

  const apiKey = process.env.KIT_API_KEY?.trim();
  if (!apiKey) {
    console.error("[Kit:Calendario] Missing KIT_API_KEY environment variable");
    return {
      success: false,
      message:
        "El servicio de descarga no está disponible temporalmente. Intenta más tarde.",
    };
  }

  const formId =
    process.env.KIT_CALENDARIO_FORM_ID?.trim() ||
    DEFAULT_KIT_CALENDARIO_FORM_ID;
  const tagId =
    process.env.KIT_CALENDARIO_TAG_ID?.trim() || DEFAULT_KIT_CALENDARIO_TAG_ID;
  const sequenceId =
    process.env.KIT_CALENDARIO_SEQUENCE_ID?.trim() ||
    process.env.KIT_FOLLOWUP_2027_SEQUENCE_ID?.trim() ||
    undefined;

  const dedupeKey = `${parsed.data.email}::${formId}::${tagId}`;
  const existingRequest = inFlightCalendarioRequests.get(dedupeKey);
  if (existingRequest) {
    return existingRequest;
  }

  const requestPromise = upsertAndSubscribeLeadMagnetInKit(parsed.data, {
    logLabel: "Calendario",
    referrerPath: "/lead-magnet/calendario",
    formFailureMessage:
      "No pudimos enviarte el calendario en este momento. Intenta nuevamente.",
    apiKey,
    formId,
    tagId,
    sequenceId,
  }).finally(() => {
    inFlightCalendarioRequests.delete(dedupeKey);
  });

  inFlightCalendarioRequests.set(dedupeKey, requestPromise);
  return requestPromise;
}

/**
 * Registers or updates a subscriber in Kit API v4, associates them with the
 * Workbook 2026-2027 form (ID 10315045), and applies the LEAD_MAGNET_WORKBOOK tag (ID 27198651).
 */
export async function subscribeToKitWorkbook(
  rawInput: KitWorkbookInput
): Promise<KitWorkbookActionResult> {
  const parsed = kitWorkbookSchema.safeParse(rawInput);

  if (!parsed.success) {
    const fieldErrors = extractLeadMagnetFieldErrors<KitWorkbookField>(
      parsed.error.issues
    );
    const firstMessage =
      parsed.error.issues[0]?.message ??
      "Por favor completa tu nombre y correo electrónico.";
    return {
      success: false,
      message: firstMessage,
      fieldErrors,
    };
  }

  // Honeypot anti-spam check: silently accept without calling Kit.
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return {
      success: true,
      subscriberName: parsed.data.firstName,
      subscriberEmail: parsed.data.email,
    };
  }

  const apiKey = process.env.KIT_API_KEY?.trim();
  if (!apiKey) {
    console.error("[Kit:Workbook] Missing KIT_API_KEY environment variable");
    return {
      success: false,
      message:
        "El servicio de descarga no está disponible temporalmente. Intenta más tarde.",
    };
  }

  const formId =
    process.env.KIT_WORKBOOK_FORM_ID?.trim() || DEFAULT_KIT_WORKBOOK_FORM_ID;
  const tagId =
    process.env.KIT_WORKBOOK_TAG_ID?.trim() || DEFAULT_KIT_WORKBOOK_TAG_ID;
  const sequenceId =
    process.env.KIT_WORKBOOK_SEQUENCE_ID?.trim() ||
    process.env.KIT_FOLLOWUP_2027_SEQUENCE_ID?.trim() ||
    undefined;

  const dedupeKey = `${parsed.data.email}::${formId}::${tagId}`;
  const existingRequest = inFlightWorkbookRequests.get(dedupeKey);
  if (existingRequest) {
    return existingRequest;
  }

  const requestPromise = upsertAndSubscribeLeadMagnetInKit(parsed.data, {
    logLabel: "Workbook",
    referrerPath: "/lead-magnet/workbook",
    formFailureMessage:
      "No pudimos enviarte el workbook en este momento. Intenta nuevamente.",
    apiKey,
    formId,
    tagId,
    sequenceId,
  }).finally(() => {
    inFlightWorkbookRequests.delete(dedupeKey);
  });

  inFlightWorkbookRequests.set(dedupeKey, requestPromise);
  return requestPromise;
}

export interface KitReplayLeadInput {
  readonly firstName: string;
  readonly email: string;
  readonly whatsappE164?: string;
  readonly origenCaptacion: string;
}

/**
 * Registers or updates a Replay ("Entre Dos Ciclos") lead in Kit API v4,
 * applies the LEAD_REPLAY_ENTRE_DOS_CICLOS tag (ID 27427224), and optionally
 * enrolls the subscriber in the configured Kit form/sequence.
 */
export async function subscribeToKitReplay(
  data: KitReplayLeadInput
): Promise<LeadMagnetActionResult> {
  const apiKey = process.env.KIT_API_KEY?.trim();
  if (!apiKey) {
    console.warn("[Kit:Replay] Missing KIT_API_KEY environment variable");
    return {
      success: false,
      message:
        "El servicio de seguimiento no está disponible temporalmente. Intenta más tarde.",
    };
  }

  const formId = process.env.KIT_REPLAY_FORM_ID?.trim() || "";
  const tagId =
    process.env.KIT_REPLAY_TAG_ID?.trim() || DEFAULT_KIT_REPLAY_TAG_ID;
  const sequenceId =
    process.env.KIT_REPLAY_SEQUENCE_ID?.trim() ||
    process.env.KIT_FOLLOWUP_2027_SEQUENCE_ID?.trim() ||
    undefined;

  return upsertAndSubscribeLeadMagnetInKit(
    {
      firstName: data.firstName,
      email: data.email,
      whatsappE164: data.whatsappE164,
      origenCaptacion: data.origenCaptacion,
    },
    {
      logLabel: "Replay",
      referrerPath: "/entre-dos-ciclos",
      formFailureMessage:
        "No pudimos completar tu registro a la replay en este momento. Intenta nuevamente.",
      apiKey,
      formId,
      tagId,
      sequenceId,
    }
  );
}
