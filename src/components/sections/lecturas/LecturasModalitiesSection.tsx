import { Check, Clock, Compass, MessageCircle, Sparkles } from "lucide-react";
import { lecturasConfig } from "@/config/pages/lecturas.config";

export default function LecturasModalitiesSection() {
  const { modalitiesSection, agendaMode } = lecturasConfig;
  const footnote =
    agendaMode === "enero-2027"
      ? modalitiesSection.agendaFootnoteSeasonal
      : modalitiesSection.agendaFootnoteEvergreen;

  return (
    <section
      id="modalidades"
      className="w-full bg-white py-20 md:py-24 border-b border-[#E8E4DD]"
    >
      <div className="container-editorial">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="type-label text-[#946533] tracking-[0.2em]">
            {modalitiesSection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#331E45]">
            {modalitiesSection.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A3F44] font-light">
            {modalitiesSection.intro}
          </p>
        </div>

        {/* Dual cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {modalitiesSection.items.map((mod) => {
            const isFeatured = Boolean(mod.featured);
            return (
              <article
                key={mod.id}
                className={`flex flex-col justify-between rounded-lg border p-7 sm:p-9 transition-shadow duration-200 ${
                  isFeatured
                    ? "border-[#CE8B34]/60 bg-[#FBF9F5] shadow-[0_12px_36px_rgba(51,30,69,0.06)]"
                    : "border-[#E8E4DD] bg-[#FFFFFF] shadow-[0_4px_20px_rgba(51,30,69,0.04)]"
                }`}
              >
                <div>
                  {/* Top badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                        isFeatured
                          ? "bg-[#331E45] text-[#FBF9F5]"
                          : "bg-[#7C8B7A]/15 text-[#5E6D5C]"
                      }`}
                    >
                      {isFeatured ? (
                        <Sparkles className="w-3 h-3 text-[#DFB084]" aria-hidden="true" />
                      ) : (
                        <Compass className="w-3 h-3" aria-hidden="true" />
                      )}
                      {mod.badge}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#735D8B]">
                      <Clock className="w-3.5 h-3.5 text-[#CE8B34]" aria-hidden="true" />
                      {mod.duration}
                    </span>
                  </div>

                  {/* Title & tagline */}
                  <h3 className="mt-5 font-display text-3xl sm:text-[2.15rem] leading-tight text-[#331E45]">
                    {mod.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#331E45]/90 font-normal">
                    {mod.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A3F44] font-light">
                    {mod.description}
                  </p>

                  {/* Pricing strip */}
                  <div className="mt-6 rounded-md border border-[#E8E4DD] bg-white px-5 py-4">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-3xl sm:text-4xl font-semibold text-[#331E45]">
                        {mod.priceMxn}
                      </span>
                      <span className="text-sm font-medium text-[#735D8B]">
                        / {mod.priceUsd}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#4A3F44]/80">
                      {mod.paymentNote}
                    </p>
                    {mod.durationNote ? (
                      <p className="mt-1 text-xs font-medium text-[#946533]">
                        {mod.duration} · {mod.durationNote}
                      </p>
                    ) : null}
                  </div>

                  {/* Tools & highlights */}
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#946533]">
                    {mod.tools}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {mod.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#4A3F44]"
                      >
                        <Check
                          className="w-4 h-4 text-[#C26D53] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-[#E8E4DD] pt-4 text-xs sm:text-sm leading-relaxed text-[#4A3F44]/90 italic">
                    {mod.idealFor}
                  </p>
                </div>

                {/* CTA */}
                <div className="mt-7">
                  <a
                    href={mod.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-medium transition-colors duration-200 ${
                      isFeatured
                        ? "bg-[#331E45] text-white hover:bg-[#946533]"
                        : "bg-[#C26D53] text-white hover:bg-[#A65840]"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {mod.ctaLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Calm agenda footnote & undecided human exit */}
        <div className="mx-auto mt-10 max-w-2xl text-center space-y-4">
          <p className="text-xs sm:text-sm text-[#4A3F44]/85">{footnote}</p>

          <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-md border border-[#E8E4DD] bg-[#FBF9F5] px-5 py-3 text-sm text-[#4A3F44]">
            <span>{modalitiesSection.undecidedPrompt}</span>
            <a
              href={modalitiesSection.undecidedWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C26D53] underline underline-offset-4 hover:text-[#331E45]"
            >
              {modalitiesSection.undecidedCtaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
