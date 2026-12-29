"use client";

import React, { useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { confirmBuyerOnboardingWhatsapp } from "@/app/actions/brevo";
import { buildWhatsAppUrl } from "@/config/site.config";
import {
  COUNTRY_OPTIONS,
  OTHER_COUNTRY_CODE,
  getOnboardingPlanMeta,
  type OnboardingPlan,
  type OnboardingWhatsappField,
} from "@/lib/schemas/onboarding-whatsapp";

export interface PostPurchaseWhatsappCardProps {
  readonly variant: OnboardingPlan;
  readonly whatsappTitle: string;
  readonly whatsappDescription: string;
  readonly whatsappCtaLabel: string;
  readonly whatsappUrl: string;
  readonly initialName?: string;
  readonly initialEmail?: string;
  readonly orderNumber?: string;
}

interface SavedOnboardingState {
  readonly unlocked: boolean;
  readonly submitted: boolean;
  readonly name?: string;
  readonly whatsappE164?: string;
}

const STORAGE_PREFIX = "arc_onboarding_wa_v1_";

function readStoredState(storageKey: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function subscribeStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function parseStoredState(raw: string | null): SavedOnboardingState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SavedOnboardingState>;
    if (typeof parsed.unlocked === "boolean") {
      return {
        unlocked: parsed.unlocked,
        submitted: Boolean(parsed.submitted),
        name: typeof parsed.name === "string" ? parsed.name : undefined,
        whatsappE164:
          typeof parsed.whatsappE164 === "string"
            ? parsed.whatsappE164
            : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export default function PostPurchaseWhatsappCard({
  variant,
  whatsappTitle,
  whatsappDescription,
  whatsappCtaLabel,
  whatsappUrl,
  initialName = "",
  initialEmail = "",
  orderNumber = "",
}: PostPurchaseWhatsappCardProps) {
  const storageKey = `${STORAGE_PREFIX}${variant}`;
  const planMeta = getOnboardingPlanMeta(variant);
  const directWhatsappUrl = buildWhatsAppUrl(planMeta.welcomeWhatsappPrompt);

  const storedRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStoredState(storageKey),
    () => null
  );
  const storedState = parseStoredState(storedRaw);

  const [localState, setLocalState] = useState<SavedOnboardingState | null>(
    null
  );
  const [forceShowForm, setForceShowForm] = useState(false);

  const [fullName, setFullName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [countryCode, setCountryCode] = useState<string>("+52");
  const [whatsapp, setWhatsapp] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<OnboardingWhatsappField, string>>
  >({});

  const effectiveState = localState ?? storedState;
  const isUnlocked = Boolean(effectiveState?.unlocked) && !forceShowForm;

  function persistState(next: SavedOnboardingState) {
    setLocalState(next);
    setForceShowForm(false);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode restrictions.
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const result = await confirmBuyerOnboardingWhatsapp({
        fullName,
        email,
        countryCode,
        whatsapp,
        plan: variant,
        orderNumber,
        honeypot,
      });

      if (!result.success) {
        setFieldErrors(result.fieldErrors ?? {});
        setErrorMessage(
          result.message ??
            "Por favor revisa los datos e intenta nuevamente."
        );
        return;
      }

      persistState({
        unlocked: true,
        submitted: true,
        name: result.subscriberName ?? fullName.trim(),
        whatsappE164: result.whatsappE164,
      });
    } catch {
      setErrorMessage(
        "Ocurrió un error de conexión al guardar tu WhatsApp. Intenta nuevamente o escríbenos directo abajo."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSkipToAccess() {
    persistState({
      unlocked: true,
      submitted: false,
    });
  }

  if (isUnlocked) {
    return (
      <div className="pp-hero-item w-full max-w-xl rounded-2xl border border-gold-400/45 bg-surface-page p-5 sm:p-6 shadow-[0_18px_46px_rgba(51,30,69,0.08)]">
        {effectiveState?.submitted && (
          <div className="mb-4 rounded-xl border border-emerald-600/25 bg-emerald-50/80 px-4 py-3 flex items-start gap-2.5 text-left">
            <CheckCircle2
              className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
            <p className="font-body text-xs sm:text-sm text-emerald-950 leading-relaxed">
              ¡Listo
              {effectiveState.name ? `, ${effectiveState.name}` : ""}! Guardamos
              tu WhatsApp
              {effectiveState.whatsappE164
                ? ` (${effectiveState.whatsappE164})`
                : ""}
              . Nuestro equipo te escribirá personalmente en menos de 24 horas
              para acompañarte con tus accesos.
            </p>
          </div>
        )}

        <div className="flex items-start gap-3 mb-4">
          <span className="w-10 h-10 rounded-full bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0 mt-0.5">
            <MessageCircle
              className="w-5 h-5 text-gold-700"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
          <div>
            <h2 className="font-body text-sm sm:text-base font-semibold text-plum-950 mb-1">
              {whatsappTitle}
            </h2>
            <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed">
              {whatsappDescription}
            </p>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[52px] group inline-flex items-center justify-center gap-2 rounded-xl bg-surface-action-gold hover:bg-surface-action-gold-hover px-5 sm:px-6 py-3 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-text-on-gold shadow-[0_10px_24px_rgba(148,101,51,0.24)] transition-all duration-200 active:scale-[0.98] text-center"
        >
          <span>{whatsappCtaLabel}</span>
          <ArrowUpRight
            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </a>

        {!effectiveState?.submitted && (
          <div className="mt-3.5 text-center">
            <button
              type="button"
              onClick={() => setForceShowForm(true)}
              className="font-body text-xs text-plum-600 hover:text-plum-950 underline underline-offset-4 decoration-gold-400/60 transition-colors cursor-pointer"
            >
              Quiero registrar mi WhatsApp para recibir bienvenida en 24 h
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pp-hero-item w-full max-w-xl rounded-2xl border border-gold-400/55 bg-surface-page p-5 sm:p-6 shadow-[0_18px_46px_rgba(51,30,69,0.09)]">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/12 border border-gold-400/35 px-3 py-1 font-body text-[11px] font-semibold uppercase tracking-[0.08em] text-gold-700 mb-3">
        <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
        <span>Paso 1 de 2 · Bienvenida personalizada en 24 h</span>
      </div>

      <div className="flex items-start gap-3 mb-4">
        <span className="w-10 h-10 rounded-full bg-gold-500/15 border border-gold-400/35 flex items-center justify-center shrink-0 mt-0.5">
          <Phone
            className="w-4 h-4 text-gold-700"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </span>
        <div>
          <h2 className="font-body text-sm sm:text-base font-semibold text-plum-950 mb-1">
            Confirma tu WhatsApp para activar tu bienvenida y accesos
          </h2>
          <p className="font-body text-xs sm:text-sm font-light text-plum-600 leading-relaxed">
            Déjanos tu número para escribirte personalmente dentro de las
            próximas 24 horas, confirmar que tus accesos funcionen bien y
            sumarte a nuestra comunidad de WhatsApp.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="onboarding-website">Sitio web</label>
          <input
            id="onboarding-website"
            name="honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="onboarding-fullname"
              className="block font-body text-xs font-medium text-plum-950 mb-1"
            >
              Nombre completo
            </label>
            <input
              id="onboarding-fullname"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Tu nombre y apellido"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={isSubmitting}
              aria-invalid={Boolean(fieldErrors.fullName)}
              className="w-full rounded-xl border border-border-default bg-surface-secondary/70 px-3.5 py-2.5 font-body text-sm text-plum-950 placeholder:text-plum-600/55 focus:border-gold-500 focus:bg-surface-page focus:outline-none transition-colors"
            />
            {fieldErrors.fullName && (
              <p className="mt-1 font-body text-xs text-red-700">
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="onboarding-email"
              className="block font-body text-xs font-medium text-plum-950 mb-1"
            >
              Correo de tu compra
            </label>
            <input
              id="onboarding-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              aria-invalid={Boolean(fieldErrors.email)}
              className="w-full rounded-xl border border-border-default bg-surface-secondary/70 px-3.5 py-2.5 font-body text-sm text-plum-950 placeholder:text-plum-600/55 focus:border-gold-500 focus:bg-surface-page focus:outline-none transition-colors"
            />
            {fieldErrors.email && (
              <p className="mt-1 font-body text-xs text-red-700">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="onboarding-whatsapp"
            className="block font-body text-xs font-medium text-plum-950 mb-1"
          >
            WhatsApp (con código de país)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <select
              id="onboarding-country"
              name="countryCode"
              aria-label="Código de país de WhatsApp"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              disabled={isSubmitting}
              className="sm:col-span-5 rounded-xl border border-border-default bg-surface-secondary/70 px-3 py-2.5 font-body text-sm text-plum-950 focus:border-gold-500 focus:bg-surface-page focus:outline-none transition-colors"
            >
              {COUNTRY_OPTIONS.map((option) => (
                <option key={option.code} value={option.code}>
                  {option.label}
                </option>
              ))}
            </select>

            <input
              id="onboarding-whatsapp"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel-national"
              placeholder={
                countryCode === OTHER_COUNTRY_CODE
                  ? "+34 665 744 083"
                  : "Ej. 55 1234 5678"
              }
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              disabled={isSubmitting}
              aria-invalid={Boolean(fieldErrors.whatsapp)}
              className="sm:col-span-7 rounded-xl border border-border-default bg-surface-secondary/70 px-3.5 py-2.5 font-body text-sm text-plum-950 placeholder:text-plum-600/55 focus:border-gold-500 focus:bg-surface-page focus:outline-none transition-colors"
            />
          </div>
          {fieldErrors.whatsapp && (
            <p className="mt-1 font-body text-xs text-red-700">
              {fieldErrors.whatsapp}
            </p>
          )}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 font-body text-xs text-red-800"
          >
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-[52px] group inline-flex items-center justify-center gap-2 rounded-xl bg-surface-action-gold hover:bg-surface-action-gold-hover disabled:opacity-65 px-5 sm:px-6 py-3 font-body text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-text-on-gold shadow-[0_10px_24px_rgba(148,101,51,0.24)] transition-all duration-200 active:scale-[0.98] text-center cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
              <span>Guardando tus datos...</span>
            </>
          ) : (
            <>
              <span>CONFIRMAR MI WHATSAPP Y VER MIS ACCESOS</span>
              <ArrowUpRight
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </form>

      <div className="mt-4 pt-3.5 border-t border-border-default/75 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-body text-plum-600">
        <a
          href={directWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-medium text-gold-700 hover:text-plum-950 underline underline-offset-4 decoration-gold-400/50 transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>O salúdanos directo en WhatsApp en 1 toque</span>
        </a>

        <button
          type="button"
          onClick={handleSkipToAccess}
          className="text-left sm:text-right text-plum-600/85 hover:text-plum-950 underline underline-offset-4 decoration-border-default transition-colors cursor-pointer"
        >
          Ya compartí mi WhatsApp · Ver accesos
        </button>
      </div>
    </div>
  );
}
