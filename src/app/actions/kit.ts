"use server";

import {
  kitNewsletterSchema,
  type KitNewsletterActionResult,
  type KitNewsletterField,
  type KitNewsletterInput,
  type KitNewsletterParsed,
} from "@/lib/schemas/kit-newsletter";
import { siteConfig } from "@/config/site.config";

const KIT_API_BASE = "https://api.kit.com/v4";
const DEFAULT_KIT_NEWSLETTER_FORM_ID = "10217695";
const KIT_TIMEOUT_MS = 10_000;

/**
 * Deduplicates concurrent identical submissions in the same Node process
 * so rapid double-submits do not issue redundant Kit API requests.
 */
const inFlightRequests = new Map<string, Promise<KitNewsletterActionResult>>();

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
