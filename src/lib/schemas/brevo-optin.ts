import { z } from "zod";

export const OTHER_COUNTRY_CODE = "OTHER" as const;

export const COUNTRY_OPTIONS = [
  { code: "+52", label: "+52 MX (México)" },
  { code: "+54", label: "+54 AR (Argentina)" },
  { code: "+57", label: "+57 CO (Colombia)" },
  { code: "+56", label: "+56 CL (Chile)" },
  { code: "+51", label: "+51 PE (Perú)" },
  { code: "+34", label: "+34 ES (España)" },
  { code: "+1", label: "+1 US / CA / PR / DO" },
  { code: "+598", label: "+598 UY (Uruguay)" },
  { code: "+593", label: "+593 EC (Ecuador)" },
  { code: "+506", label: "+506 CR (Costa Rica)" },
  { code: "+502", label: "+502 GT (Guatemala)" },
  { code: "+507", label: "+507 PA (Panamá)" },
  { code: "+504", label: "+504 HN (Honduras)" },
  { code: "+503", label: "+503 SV (El Salvador)" },
  { code: "+505", label: "+505 NI (Nicaragua)" },
  { code: "+591", label: "+591 BO (Bolivia)" },
  { code: "+595", label: "+595 PY (Paraguay)" },
  { code: "+58", label: "+58 VE (Venezuela)" },
  { code: "+55", label: "+55 BR (Brasil)" },
  { code: "+39", label: "+39 IT (Italia)" },
  { code: "+33", label: "+33 FR (Francia)" },
  { code: "+44", label: "+44 UK (Reino Unido)" },
  { code: "+49", label: "+49 DE (Alemania)" },
  { code: "+351", label: "+351 PT (Portugal)" },
  { code: "+41", label: "+41 CH (Suiza)" },
  { code: "+31", label: "+31 NL (Países Bajos)" },
  { code: "+61", label: "+61 AU (Australia)" },
  { code: OTHER_COUNTRY_CODE, label: "Otro (+código)" },
] as const;

/**
 * Minimum raw digit length (including duplicated country code) required before
 * stripping a leading country dial code from the national input, so genuine
 * local numbers whose area code matches the dial code are never truncated.
 */
const DUPLICATE_PREFIX_MIN_LENGTH: Readonly<Record<string, number>> = {
  "1": 11,
  "31": 11,
  "33": 11,
  "34": 11,
  "39": 11,
  "41": 11,
  "44": 12,
  "49": 12,
  "51": 11,
  "52": 12,
  "54": 12,
  "55": 12,
  "56": 11,
  "57": 12,
  "58": 12,
  "61": 11,
  "351": 12,
  "502": 11,
  "503": 11,
  "504": 11,
  "505": 11,
  "506": 11,
  "507": 11,
  "591": 11,
  "593": 12,
  "595": 12,
  "598": 11,
};

export const DEFAULT_ORIGEN_REGISTRO = "landing-entre-dos-ciclos";
export const DEFAULT_EVENTO = "EVENTO_ENTRE_DOS_CICLOS_DIC_2026";

/**
 * Normalizes a user-supplied country selector + WhatsApp input into E.164 format
 * (`+<8..15 digits>`). Handles browser autofill with `+` or `00` prefixes,
 * formatting separators, `OTHER` country mode, and accidentally duplicated
 * country dial codes.
 */
export function normalizeInternationalWhatsapp(
  countryCode: string,
  rawWhatsapp: string
): string | null {
  const trimmedCode = countryCode.trim();
  const compact = rawWhatsapp.trim().replace(/[\s\-()./]/g, "");

  if (!compact) return null;

  // Reject unexpected characters early (letters, symbols other than leading '+')
  if (!/^\+?\d+$/.test(compact)) {
    return null;
  }

  // Case 1: Explicit international prefix (+XX... or 00XX...) overrides selector
  if (compact.startsWith("+") || compact.startsWith("00")) {
    const intlDigits = compact.startsWith("+")
      ? compact.slice(1)
      : compact.slice(2);
    if (!/^[1-9]\d{7,14}$/.test(intlDigits)) {
      return null;
    }
    return `+${intlDigits}`;
  }

  // Case 2: "OTHER" country selected without '+' — expect full international digits
  if (trimmedCode === OTHER_COUNTRY_CODE) {
    if (!/^[1-9]\d{7,14}$/.test(compact)) {
      return null;
    }
    return `+${compact}`;
  }

  if (!/^\+\d{1,4}$/.test(trimmedCode)) {
    return null;
  }

  const dialDigits = trimmedCode.slice(1);
  let nationalDigits = compact;

  // Case 3: Strip accidentally duplicated country dial code (e.g. "+54" + "54911...")
  const minDupLength =
    DUPLICATE_PREFIX_MIN_LENGTH[dialDigits] ?? dialDigits.length + 8;
  if (
    nationalDigits.startsWith(dialDigits) &&
    nationalDigits.length >= minDupLength
  ) {
    nationalDigits = nationalDigits.slice(dialDigits.length);
  }

  if (!/^\d{6,14}$/.test(nationalDigits)) {
    return null;
  }

  const e164Digits = `${dialDigits}${nationalDigits}`;
  if (e164Digits.length < 8 || e164Digits.length > 15) {
    return null;
  }

  return `+${e164Digits}`;
}

export const brevoOptinSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Por favor ingresa tu nombre completo.")
      .max(200, "El nombre no puede superar los 200 caracteres."),
    email: z
      .string()
      .trim()
      .min(1, "Por favor ingresa tu correo electrónico.")
      .email("Por favor ingresa un correo electrónico válido.")
      .max(254, "El correo electrónico es demasiado largo.")
      .transform((value) => value.toLowerCase()),
    countryCode: z
      .string()
      .trim()
      .refine(
        (value) => value === OTHER_COUNTRY_CODE || /^\+\d{1,4}$/.test(value),
        "Selecciona un código de país válido."
      ),
    whatsapp: z
      .string()
      .trim()
      .min(1, "Por favor ingresa tu número de WhatsApp."),
    origenRegistro: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .default(DEFAULT_ORIGEN_REGISTRO),
    evento: z.string().trim().min(1).max(100).default(DEFAULT_EVENTO),
    honeypot: z.string().optional().default(""),
  })
  .superRefine((data, ctx) => {
    const normalized = normalizeInternationalWhatsapp(
      data.countryCode,
      data.whatsapp
    );
    if (!normalized) {
      const message =
        data.countryCode === OTHER_COUNTRY_CODE
          ? "Ingresa tu número completo con código de país (ej. +39 320 123 4567)."
          : "Ingresa un número de WhatsApp válido (solo números, o con +código de país).";
      ctx.addIssue({
        code: "custom",
        path: ["whatsapp"],
        message,
      });
    }
  })
  .transform((data) => {
    const whatsappE164 =
      normalizeInternationalWhatsapp(data.countryCode, data.whatsapp) ?? "";
    return {
      ...data,
      whatsappE164,
    };
  });

export type BrevoOptinInput = z.input<typeof brevoOptinSchema>;
export type BrevoOptinParsed = z.output<typeof brevoOptinSchema>;

export type BrevoOptinField = "fullName" | "email" | "countryCode" | "whatsapp";

export interface BrevoOptinActionResult {
  success: boolean;
  message?: string;
  fieldErrors?: Partial<Record<BrevoOptinField, string>>;
}
