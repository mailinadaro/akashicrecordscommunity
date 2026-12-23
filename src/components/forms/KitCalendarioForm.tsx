"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendGTMEvent } from "@next/third-parties/google";
import { AlertCircle, ArrowRight } from "lucide-react";
import { subscribeToKitCalendario } from "@/app/actions/kit";
import {
  DEFAULT_CALENDARIO_ORIGIN,
  kitCalendarioSchema,
  type KitCalendarioField,
  type KitCalendarioInput,
  type KitCalendarioParsed,
} from "@/lib/schemas/kit-calendario";
import { calendarioLeadMagnetConfig } from "@/config/pages/calendario-lead-magnet.config";

export interface KitCalendarioFormProps {
  readonly origenCaptacion?: string;
  readonly redirectTo?: string;
}

export default function KitCalendarioForm({
  origenCaptacion = DEFAULT_CALENDARIO_ORIGIN,
  redirectTo = calendarioLeadMagnetConfig.thankYouPath,
}: KitCalendarioFormProps = {}) {
  const router = useRouter();
  const hasSucceededRef = useRef(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<KitCalendarioInput, unknown, KitCalendarioParsed>({
    resolver: zodResolver(kitCalendarioSchema),
    defaultValues: {
      firstName: "",
      email: "",
      origenCaptacion,
      honeypot: "",
    },
  });

  const isBusy = isSubmitting || isRedirecting;
  const { form } = calendarioLeadMagnetConfig;

  const onSubmit = async (data: KitCalendarioParsed) => {
    if (hasSucceededRef.current) return;

    setServerError(null);

    try {
      const result = await subscribeToKitCalendario({
        firstName: data.firstName,
        email: data.email,
        origenCaptacion,
        honeypot: data.honeypot,
      });

      if (!result.success) {
        if (result.fieldErrors) {
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            if (message) {
              setError(field as KitCalendarioField, {
                type: "server",
                message,
              });
            }
          }
        }
        setServerError(
          result.message ||
            "No pudimos completar tu registro. Revisa los datos e intenta nuevamente."
        );
        return;
      }

      hasSucceededRef.current = true;
      setIsRedirecting(true);

      try {
        sendGTMEvent({
          event: "generate_lead",
          lead_source: origenCaptacion,
          lead_magnet: "calendario_mensual",
          edition: calendarioLeadMagnetConfig.currentEdition.monthLabel,
        });
      } catch {
        // Non-blocking analytics dispatch
      }

      const params = new URLSearchParams();
      const subscriberName = (result.subscriberName || data.firstName).trim();
      const subscriberEmail = (result.subscriberEmail || data.email).trim();
      if (subscriberName) {
        params.set("name", subscriberName);
      }
      if (subscriberEmail) {
        params.set("email", subscriberEmail);
      }

      const queryString = params.toString();
      const targetUrl = queryString
        ? `${redirectTo}?${queryString}`
        : redirectTo;
      router.push(targetUrl);
    } catch {
      setServerError(
        "Ocurrió un error de conexión al enviar tu solicitud. Intenta nuevamente."
      );
    }
  };

  return (
    <div className="w-full">
      {serverError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-xl border border-gold-700/40 bg-gold-500/10 px-4 py-3 text-left text-xs sm:text-sm text-plum-950"
        >
          <AlertCircle
            className="w-4 h-4 text-gold-700 shrink-0 mt-0.5"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <span className="font-medium leading-relaxed">{serverError}</span>
        </div>
      )}

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        {/* Campo 1: Nombre */}
        <div className="flex flex-col gap-2 text-left">
          <label
            htmlFor="calendario-first-name"
            className="block font-body text-xs sm:text-sm font-medium text-plum-950"
          >
            {form.nameLabel}
          </label>
          <input
            id="calendario-first-name"
            type="text"
            maxLength={120}
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={
              errors.firstName ? "calendario-first-name-error" : undefined
            }
            placeholder={form.namePlaceholder}
            className={`w-full h-12 rounded-xl bg-surface-page border ${
              errors.firstName
                ? "border-gold-700 ring-1 ring-gold-700/30"
                : "border-plum-950/20"
            } px-4 font-body text-sm text-plum-950 placeholder:text-plum-600/80 transition-colors duration-200 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/35`}
            {...register("firstName")}
          />
          {errors.firstName && (
            <p
              id="calendario-first-name-error"
              role="alert"
              className="text-xs text-[#8A3324] font-medium"
            >
              {errors.firstName.message}
            </p>
          )}
        </div>

        {/* Campo 2: Email */}
        <div className="flex flex-col gap-2 text-left">
          <label
            htmlFor="calendario-email"
            className="block font-body text-xs sm:text-sm font-medium text-plum-950"
          >
            {form.emailLabel}
          </label>
          <input
            id="calendario-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "calendario-email-error" : undefined
            }
            placeholder={form.emailPlaceholder}
            className={`w-full h-12 rounded-xl bg-surface-page border ${
              errors.email
                ? "border-gold-700 ring-1 ring-gold-700/30"
                : "border-plum-950/20"
            } px-4 font-body text-sm text-plum-950 placeholder:text-plum-600/80 transition-colors duration-200 focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/35`}
            {...register("email")}
          />
          {errors.email && (
            <p
              id="calendario-email-error"
              role="alert"
              className="text-xs text-[#8A3324] font-medium"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Honeypot anti-spam */}
        <input
          type="text"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          {...register("honeypot")}
        />

        {/* Botón CTA único */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={isBusy}
            className="w-full h-12 sm:h-[52px] group inline-flex items-center justify-center gap-2 rounded-xl bg-surface-action-gold hover:bg-surface-action-gold-hover px-6 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.11em] text-text-on-gold shadow-[0_10px_24px_rgba(148,101,51,0.22)] transition-all duration-200 active:scale-[0.98] disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            <span>
              {isRedirecting
                ? form.redirectingLabel
                : isSubmitting
                  ? form.submittingLabel
                  : form.submitLabel}
            </span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="font-body text-xs text-plum-600 leading-relaxed text-left">
          {form.footnote}
        </p>
      </form>
    </div>
  );
}
