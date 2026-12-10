"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { subscribeToKitNewsletter } from "@/app/actions/kit";
import {
  COUNTRY_OPTIONS,
  DEFAULT_NEWSLETTER_ORIGIN,
  OTHER_COUNTRY_CODE,
  kitNewsletterSchema,
  type KitNewsletterField,
  type KitNewsletterInput,
  type KitNewsletterParsed,
} from "@/lib/schemas/kit-newsletter";
import { newsletterConfig } from "@/config/pages/newsletter.config";

export interface KitNewsletterFormProps {
  readonly origenCaptacion?: string;
}

export default function KitNewsletterForm({
  origenCaptacion = DEFAULT_NEWSLETTER_ORIGIN,
}: KitNewsletterFormProps = {}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmedName, setConfirmedName] = useState<string | null>(null);
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<KitNewsletterInput, unknown, KitNewsletterParsed>({
    resolver: zodResolver(kitNewsletterSchema),
    defaultValues: {
      firstName: "",
      email: "",
      countryCode: "+52",
      whatsapp: "",
      origenCaptacion,
      honeypot: "",
    },
  });

  const selectedCountryCode = watch("countryCode");
  const whatsappPlaceholder =
    selectedCountryCode === OTHER_COUNTRY_CODE
      ? "Ej: +39 320 123 4567"
      : "Tu número móvil";

  const onSubmit = async (data: KitNewsletterParsed) => {
    setServerError(null);

    try {
      const result = await subscribeToKitNewsletter({
        firstName: data.firstName,
        email: data.email,
        countryCode: data.countryCode,
        whatsapp: data.whatsapp,
        origenCaptacion,
        honeypot: data.honeypot,
      });

      if (!result.success) {
        if (result.fieldErrors) {
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            if (message) {
              setError(field as KitNewsletterField, {
                type: "server",
                message,
              });
            }
          }
        }
        setServerError(
          result.message ||
            "No pudimos guardar tu suscripción. Revisa los datos e intenta nuevamente."
        );
        return;
      }

      setConfirmedName(result.subscriberName || data.firstName);
      setConfirmedEmail(data.email);
    } catch {
      setServerError(
        "Ocurrió un error de conexión al enviar tu suscripción. Intenta nuevamente."
      );
    }
  };

  const handleReset = () => {
    setConfirmedName(null);
    setConfirmedEmail(null);
    setServerError(null);
    reset();
  };

  if (confirmedName) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center text-center gap-4 py-4 sm:py-6"
      >
        <div className="w-12 h-12 rounded-full bg-gold-500/15 border border-gold-400/40 flex items-center justify-center text-gold-300">
          <CheckCircle2 className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
        </div>

        <div className="space-y-2 max-w-md">
          <h3 className="font-display italic text-2xl sm:text-3xl text-white leading-[1.15] pb-1">
            {newsletterConfig.form.successTitlePrefix}, {confirmedName}
          </h3>
          <p className="font-body text-sm sm:text-[15px] text-white/90 leading-relaxed">
            {newsletterConfig.form.successDescription}
          </p>
          {confirmedEmail && (
            <p className="font-body text-xs sm:text-sm text-gold-200 leading-relaxed pt-1">
              Enviamos los próximos mensajes a{" "}
              <strong className="font-semibold text-white">{confirmedEmail}</strong>.{" "}
              {newsletterConfig.form.successCheckInboxNote}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-2 inline-flex items-center justify-center rounded-xl border border-gold-400/35 px-4 py-2.5 text-xs font-medium text-gold-200 hover:border-gold-300 hover:text-white transition-colors cursor-pointer"
        >
          {newsletterConfig.form.resetLabel}
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      {serverError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-xl border border-gold-400/60 bg-[#2a1026] px-4 py-3 text-left text-xs sm:text-sm text-[#FFEAD2]"
        >
          <AlertCircle
            className="w-4 h-4 text-gold-300 shrink-0 mt-0.5"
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
            htmlFor="newsletter-first-name"
            className="block font-body text-xs sm:text-sm font-medium text-[#FAF1E4]"
          >
            Tu nombre
          </label>
          <input
            id="newsletter-first-name"
            type="text"
            maxLength={120}
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={
              errors.firstName ? "newsletter-first-name-error" : undefined
            }
            placeholder="Escribe tu nombre"
            className={`w-full h-12 rounded-xl bg-[#20112d] border ${
              errors.firstName ? "border-gold-300" : "border-gold-400/35"
            } px-4 font-body text-sm text-white placeholder:text-plum-200/80 transition-colors duration-200 focus:outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-400/45`}
            {...register("firstName")}
          />
          {errors.firstName && (
            <p
              id="newsletter-first-name-error"
              role="alert"
              className="text-xs text-[#FFD7A8] font-medium"
            >
              {errors.firstName.message}
            </p>
          )}
        </div>

        {/* Campo 2: Email */}
        <div className="flex flex-col gap-2 text-left">
          <label
            htmlFor="newsletter-email"
            className="block font-body text-xs sm:text-sm font-medium text-[#FAF1E4]"
          >
            Tu mejor email
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "newsletter-email-error" : undefined}
            placeholder="ejemplo@correo.com"
            className={`w-full h-12 rounded-xl bg-[#20112d] border ${
              errors.email ? "border-gold-300" : "border-gold-400/35"
            } px-4 font-body text-sm text-white placeholder:text-plum-200/80 transition-colors duration-200 focus:outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-400/45`}
            {...register("email")}
          />
          {errors.email && (
            <p
              id="newsletter-email-error"
              role="alert"
              className="text-xs text-[#FFD7A8] font-medium"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Campo 3: WhatsApp con selector de país */}
        <div className="flex flex-col gap-2 text-left">
          <label
            htmlFor="newsletter-whatsapp"
            className="block font-body text-xs sm:text-sm font-medium text-[#FAF1E4]"
          >
            Tu WhatsApp
          </label>
          <div className="flex w-full gap-2.5" style={{ direction: "ltr" }}>
            <div className="w-32 sm:w-40 shrink-0">
              <select
                aria-label="Código de país"
                className="w-full h-12 rounded-xl bg-[#20112d] border border-gold-400/35 px-3 font-body text-xs sm:text-sm text-[#FAF1E4] transition-colors duration-200 focus:outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-400/45 cursor-pointer"
                {...register("countryCode")}
              >
                {COUNTRY_OPTIONS.map((option) => (
                  <option
                    key={option.code}
                    value={option.code}
                    className="bg-plum-950 text-white"
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-0">
              <input
                id="newsletter-whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                aria-invalid={Boolean(errors.whatsapp)}
                aria-describedby={
                  errors.whatsapp ? "newsletter-whatsapp-error" : undefined
                }
                placeholder={whatsappPlaceholder}
                className={`w-full h-12 rounded-xl bg-[#20112d] border ${
                  errors.whatsapp ? "border-gold-300" : "border-gold-400/35"
                } px-4 font-body text-sm text-white placeholder:text-plum-200/80 transition-colors duration-200 focus:outline-none focus:border-gold-300 focus:ring-2 focus:ring-gold-400/45`}
                {...register("whatsapp")}
              />
            </div>
          </div>
          {errors.whatsapp && (
            <p
              id="newsletter-whatsapp-error"
              role="alert"
              className="text-xs text-[#FFD7A8] font-medium"
            >
              {errors.whatsapp.message}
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
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 sm:h-[52px] group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 hover:bg-gold-400 px-6 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-plum-950 shadow-lg shadow-black/30 transition-all duration-200 active:scale-[0.98] disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            <span>
              {isSubmitting
                ? newsletterConfig.form.submittingLabel
                : newsletterConfig.form.submitLabel}
            </span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </button>
        </div>

        <p className="text-center font-body text-xs sm:text-sm text-plum-200 leading-relaxed">
          {newsletterConfig.form.footnote}
        </p>
      </form>
    </div>
  );
}
