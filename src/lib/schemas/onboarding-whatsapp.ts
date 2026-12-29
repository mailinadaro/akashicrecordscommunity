import { z } from "zod";
import {
  COUNTRY_OPTIONS,
  OTHER_COUNTRY_CODE,
  normalizeInternationalWhatsapp,
} from "@/lib/schemas/whatsapp";

export { COUNTRY_OPTIONS, OTHER_COUNTRY_CODE, normalizeInternationalWhatsapp };

export const ONBOARDING_PLANS = [
  "anual",
  "trimestral",
  "iniciacion",
  "general",
] as const;

export type OnboardingPlan = (typeof ONBOARDING_PLANS)[number];

export interface OnboardingPlanMeta {
  readonly label: string;
  readonly shortLabel: string;
  readonly origenRegistro: string;
  readonly evento: string;
  readonly welcomeWhatsappPrompt: string;
}

const PLAN_META_MAP: Readonly<Record<OnboardingPlan, OnboardingPlanMeta>> = {
  anual: {
    label: "Plan Anual · Membresía Alma Presente",
    shortLabel: "Plan Anual Alma Presente",
    origenRegistro: "thank-you-alma-presente-anual",
    evento: "COMPRA_2027_MEMBRESIA_ANUAL",
    welcomeWhatsappPrompt:
      "Hola, acabo de inscribirme al Plan Anual de Alma Presente y quiero confirmar mi bienvenida personalizada.",
  },
  trimestral: {
    label: "Plan Trimestral · Membresía Alma Presente",
    shortLabel: "Plan Trimestral Alma Presente",
    origenRegistro: "thank-you-alma-presente-trimestral",
    evento: "COMPRA_2027_MEMBRESIA_TRIMESTRAL",
    welcomeWhatsappPrompt:
      "Hola, acabo de inscribirme al Plan Trimestral de Alma Presente y quiero confirmar mi bienvenida personalizada.",
  },
  iniciacion: {
    label: "Iniciación Akáshica en Vivo",
    shortLabel: "Iniciación Akáshica en Vivo",
    origenRegistro: "thank-you-iniciacion",
    evento: "COMPRA_2027_INICIACION_EN_VIVO",
    welcomeWhatsappPrompt:
      "Hola, acabo de inscribirme a la Iniciación Akáshica en Vivo y quiero confirmar mi bienvenida personalizada.",
  },
  general: {
    label: "Membresía Alma Presente",
    shortLabel: "Membresía Alma Presente",
    origenRegistro: "thank-you-alma-presente",
    evento: "COMPRA_2027_ALMA_PRESENTE",
    welcomeWhatsappPrompt:
      "Hola, acabo de inscribirme a Alma Presente y quiero confirmar mi bienvenida personalizada.",
  },
};

export function getOnboardingPlanMeta(plan: OnboardingPlan): OnboardingPlanMeta {
  return PLAN_META_MAP[plan];
}

export const onboardingWhatsappSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Por favor ingresa tu nombre completo.")
      .max(120, "El nombre no puede superar los 120 caracteres."),
    email: z
      .string()
      .trim()
      .min(1, "Por favor ingresa el correo con el que realizaste tu compra.")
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
    plan: z.enum(ONBOARDING_PLANS).default("general"),
    orderNumber: z.string().trim().max(40).optional().default(""),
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
          ? "Ingresa tu número completo con código de país (ej. +34 665 744 083)."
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

export type OnboardingWhatsappInput = z.input<typeof onboardingWhatsappSchema>;
export type OnboardingWhatsappParsed = z.output<typeof onboardingWhatsappSchema>;

export type OnboardingWhatsappField =
  | "fullName"
  | "email"
  | "countryCode"
  | "whatsapp";

export interface OnboardingWhatsappResult {
  success: boolean;
  subscriberName?: string;
  whatsappE164?: string;
  message?: string;
  fieldErrors?: Partial<Record<OnboardingWhatsappField, string>>;
}
