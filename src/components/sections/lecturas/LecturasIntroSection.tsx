import { PlayCircle } from "lucide-react";
import { lecturasConfig } from "@/config/pages/lecturas.config";

export default function LecturasIntroSection() {
  const { introSection } = lecturasConfig;

  return (
    <section
      id="como-funciona"
      className="w-full bg-[#FBF9F5] py-20 md:py-24 border-b border-[#E8E4DD]"
    >
      <div className="container-editorial">
        <div className="mx-auto max-w-3xl text-center">
          <span className="type-label text-[#946533] tracking-[0.2em]">
            {introSection.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-[1.15] text-[#331E45]">
            {introSection.title}
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A3F44] font-light">
            {introSection.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* Gentle first-time reader video callout */}
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3 rounded-lg border border-[#E8E4DD] bg-white px-5 py-4 text-left shadow-[0_2px_10px_rgba(51,30,69,0.03)]">
            <PlayCircle
              className="w-5 h-5 text-[#C26D53] shrink-0"
              aria-hidden="true"
            />
            <div className="text-center sm:text-left">
              <p className="text-xs font-medium text-[#331E45]">
                {introSection.firstTimeVideoTitle}
              </p>
              <a
                href={introSection.firstTimeVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#C26D53] underline underline-offset-4 hover:text-[#331E45]"
              >
                {introSection.firstTimeVideoLabel} →
              </a>
            </div>
          </div>
        </div>

        {/* Ordered 01 -> 02 -> 03 process steps */}
        <div className="mt-16">
          <h3 className="text-center font-display text-2xl sm:text-3xl text-[#331E45]">
            {introSection.stepsHeading}
          </h3>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {introSection.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-lg border border-[#E8E4DD] bg-white p-6 sm:p-7"
              >
                <span className="font-display text-3xl font-medium text-[#CE8B34]">
                  {step.number}
                </span>
                <h4 className="mt-3 font-display text-2xl text-[#331E45]">
                  {step.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A3F44] font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
