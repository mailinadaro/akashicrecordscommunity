import {
  Calendar,
  Coffee,
  ExternalLink,
  Palette,
  PenLine,
  PlayCircle,
  ShieldCheck,
  Video,
} from "lucide-react";
import type {
  LecturasPreparacionConfig,
  OnboardingStepItem,
} from "@/config/pages/lecturas-preparacion.config";

export interface SessionLogisticsBlockProps {
  readonly zoomCard: LecturasPreparacionConfig["zoomCard"];
  readonly onboarding: LecturasPreparacionConfig["onboarding"];
  readonly firstTimeReading: LecturasPreparacionConfig["firstTimeReading"];
}

function StepIcon({ icon }: { readonly icon: OnboardingStepItem["icon"] }) {
  const cls = "w-4 h-4 text-[#C26D53]";
  switch (icon) {
    case "calendar":
      return <Calendar className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={cls} aria-hidden="true" />;
    case "palette":
      return <Palette className={cls} aria-hidden="true" />;
    case "video":
      return <Video className={cls} aria-hidden="true" />;
    case "pen":
      return <PenLine className={cls} aria-hidden="true" />;
  }
}

export default function SessionLogisticsBlock({
  zoomCard,
  onboarding,
  firstTimeReading,
}: SessionLogisticsBlockProps) {
  return (
    <section
      aria-labelledby="zoom-access-heading"
      className="w-full pb-16 sm:pb-20 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        {/* Subcomponente A: ZoomAccessCard */}
        <div className="mx-auto max-w-2xl rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] p-7 sm:p-9 shadow-[0_6px_28px_rgba(45,45,45,0.04)] text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C26D53]">
            <Video className="w-4 h-4" aria-hidden="true" />
            <span>{zoomCard.kicker}</span>
          </div>

          <h2
            id="zoom-access-heading"
            className="mt-3 font-display text-2xl sm:text-3xl text-[#2D2D2D] font-medium"
          >
            {zoomCard.title}
          </h2>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2D2D2D]/80 font-light">
            {zoomCard.description}
          </p>

          <div className="mt-6">
            <a
              href={zoomCard.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-md bg-[#C26D53] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#A95A42]"
            >
              <Video className="w-4 h-4" aria-hidden="true" />
              <span>{zoomCard.ctaLabel}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90" aria-hidden="true" />
            </a>
          </div>

          {/* Meeting ID & Passcode for easy mobile/app access */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 rounded-md bg-[#FBF9F5] border border-[#E8E4DD] px-4 py-2.5 text-xs text-[#2D2D2D]/80">
            <span>
              ID de reunión:{" "}
              <strong className="font-semibold text-[#2D2D2D]">
                {zoomCard.meetingId}
              </strong>
            </span>
            <span className="hidden sm:inline text-[#E8E4DD]">|</span>
            <span>
              Código de acceso:{" "}
              <strong className="font-semibold text-[#2D2D2D]">
                {zoomCard.passcode}
              </strong>
            </span>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-[#2D2D2D]/70">
            {zoomCard.microCopy}
          </p>
        </div>

        {/* Subcomponente B: OnboardingSteps (Guía completa de preparación de Tamara) */}
        <div className="mt-16 sm:mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7C8B7A]">
              {onboarding.eyebrow}
            </span>
            <h2 className="mt-2.5 font-display text-2xl sm:text-4xl text-[#2D2D2D] font-medium">
              {onboarding.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#2D2D2D]/80 font-light">
              {onboarding.intro}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {onboarding.steps.map((step) => (
              <article
                key={step.stepNumber}
                className="rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] p-6 shadow-[0_2px_12px_rgba(45,45,45,0.025)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-medium text-[#D4AF37]">
                    {step.stepNumber}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FBF9F5] border border-[#E8E4DD]">
                    <StepIcon icon={step.icon} />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl text-[#2D2D2D] font-medium leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2D2D2D]/80 font-light">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Subcomponente C (Evergreen): Video para primera lectura */}
        <div className="mx-auto mt-10 max-w-3xl rounded-xl border border-[#E8E4DD] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_2px_12px_rgba(45,45,45,0.025)]">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7C8B7A]/15 text-[#7C8B7A]">
              <PlayCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7C8B7A]">
                {firstTimeReading.badge}
              </span>
              <h3 className="mt-1 font-display text-xl sm:text-2xl text-[#2D2D2D] font-medium">
                {firstTimeReading.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2D2D2D]/80 font-light">
                {firstTimeReading.description}
              </p>
            </div>
          </div>

          <a
            href={firstTimeReading.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-[#C26D53] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#C26D53] transition-colors duration-200 hover:bg-[#C26D53] hover:text-white"
          >
            <PlayCircle className="w-4 h-4" aria-hidden="true" />
            <span>{firstTimeReading.ctaLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
