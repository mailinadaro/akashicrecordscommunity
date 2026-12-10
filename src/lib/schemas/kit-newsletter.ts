import { z } from "zod";
import {
  COUNTRY_OPTIONS,
  OTHER_COUNTRY_CODE,
  normalizeInternationalWhatsapp,
} from "@/lib/schemas/whatsapp";

export { COUNTRY_OPTIONS, OTHER_COUNTRY_CODE, normalizeInternationalWhatsapp };

export const DEFAULT_NEWSLETTER_ORIGIN = "web-newsletter";

export const kitNewsletterSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(2, "Por favor ingresa tu nombre.")
      .max(120, "El nombre no puede superar los 120 caracteres."),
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
    origenCaptacion: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .default(DEFAULT_NEWSLETTER_ORIGIN),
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

export type KitNewsletterInput = z.input<typeof kitNewsletterSchema>;
export type KitNewsletterParsed = z.output<typeof kitNewsletterSchema>;

export type KitNewsletterField =
  | "firstName"
  | "email"
  | "countryCode"
  | "whatsapp";

export interface KitNewsletterActionResult {
  success: boolean;
  subscriberName?: string;
  message?: string;
  fieldErrors?: Partial<Record<KitNewsletterField, string>>;
}
