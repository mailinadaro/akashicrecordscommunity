import { z } from "zod";

export const DEFAULT_CALENDARIO_ORIGIN = "lead-magnet-calendario";

export const kitCalendarioSchema = z.object({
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
  origenCaptacion: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .default(DEFAULT_CALENDARIO_ORIGIN),
  honeypot: z.string().optional().default(""),
});

export type KitCalendarioInput = z.input<typeof kitCalendarioSchema>;
export type KitCalendarioParsed = z.output<typeof kitCalendarioSchema>;

export type KitCalendarioField = "firstName" | "email";

export interface KitCalendarioActionResult {
  success: boolean;
  subscriberName?: string;
  subscriberEmail?: string;
  message?: string;
  fieldErrors?: Partial<Record<KitCalendarioField, string>>;
}
