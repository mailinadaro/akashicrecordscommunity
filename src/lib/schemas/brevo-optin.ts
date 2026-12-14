import { z } from "zod";
import {
  COUNTRY_OPTIONS,
  OTHER_COUNTRY_CODE,
  normalizeInternationalWhatsapp,
} from "@/lib/schemas/whatsapp";

export { COUNTRY_OPTIONS, OTHER_COUNTRY_CODE, normalizeInternationalWhatsapp };

export const DEFAULT_ORIGEN_REGISTRO = "landing-entre-dos-ciclos";
export const DEFAULT_EVENTO = "EVENTO_ENTRE_DOS_CICLOS_DIC_2026";
export const BREVO_FUNNELS = ["live", "replay"] as const;
export type BrevoOptinFunnel = (typeof BREVO_FUNNELS)[number];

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
    funnel: z.enum(BREVO_FUNNELS).default("live"),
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
  subscriberName?: string;
  message?: string;
  fieldErrors?: Partial<Record<BrevoOptinField, string>>;
}
