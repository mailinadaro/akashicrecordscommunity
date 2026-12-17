import { Clock, MessageCircle, Users } from "lucide-react";
import { lecturasConfig } from "@/config/pages/lecturas.config";

export default function LecturasTeamSection() {
  const { teamSection, agendaMode } = lecturasConfig;
  const subtitle =
    agendaMode === "enero-2027"
      ? teamSection.subtitleSeasonal
      : teamSection.subtitleEvergreen;

  return (
    <section
      id="equipo"
      className="w-full bg-[#F3F0EA] py-20 md:py-24 border-b border-[#E8E4DD]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Summary & price card */}
          <div className="lg:col-span-5">
            <span className="type-label text-[#946533] tracking-[0.2em] inline-flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-[#CE8B34]" aria-hidden="true" />
              {teamSection.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-[1.15] text-[#331E45]">
              {teamSection.title}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A3F44] font-light">
              {subtitle}
            </p>

            <div className="mt-7 rounded-lg border border-[#E8E4DD] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#946533]">
                {teamSection.formatNote}
              </p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-display text-3xl font-semibold text-[#331E45]">
                  {teamSection.priceMxn}
                </span>
              </div>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#4A3F44]/85">
                <Clock className="w-3.5 h-3.5 text-[#CE8B34]" aria-hidden="true" />
                {teamSection.duration}
              </p>

              <div className="mt-5">
                <a
                  href={teamSection.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#331E45] bg-transparent px-5 py-3 text-sm font-medium text-[#331E45] transition-colors duration-200 hover:bg-[#331E45] hover:text-white"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {teamSection.ctaLabel}
                </a>
              </div>
            </div>
          </div>

          {/* Readers grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {teamSection.readers.map((reader) => (
              <div
                key={reader.id}
                className="rounded-lg border border-[#E8E4DD] bg-white p-5 sm:p-6"
              >
                <h3 className="font-display text-2xl text-[#331E45]">
                  {reader.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A3F44] font-light">
                  {reader.specialty}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
