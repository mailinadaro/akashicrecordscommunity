import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site.config";

export interface RolloverCreditNoticeProps {
  upgradeUrl?: string;
  className?: string;
}

const DEFAULT_INQUIRY_URL = buildWhatsAppUrl(
  "Hola, estoy realizando la Iniciación Akáshica y quiero consultar por la atención preferencial para sumarme al Plan Anual de Alma Presente."
);

export default function RolloverCreditNotice({
  upgradeUrl = DEFAULT_INQUIRY_URL,
  className = "",
}: RolloverCreditNoticeProps) {
  return (
    <section className={`w-full max-w-4xl mx-auto py-8 px-4 ${className}`}>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-gold-500/12 via-surface-secondary/80 to-gold-500/5 border-2 border-gold-400/35 p-8 sm:p-12 text-center shadow-sm">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-24 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 text-gold-950 border border-gold-400/40 text-[10px] sm:text-xs font-sans uppercase tracking-[0.22em] font-bold mb-4 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-gold-700" aria-hidden="true" />
          <span>✦ Atención preferencial para alumnos ✦</span>
        </div>

        <h4 className="font-display italic text-2xl sm:text-3xl lg:text-4xl text-plum-950 font-normal leading-tight mb-4 max-w-xl mx-auto">
          ¿Te gustaría continuar luego en comunidad durante todo el año?
        </h4>

        <p className="font-body text-sm sm:text-base text-plum-700 font-light leading-relaxed max-w-2xl mx-auto mb-8">
          Queremos que transites esta iniciación con total presencia y sin apuros. Si al finalizar tu proceso sientes el deseo de seguir acompañado/a en el{" "}
          <strong className="font-semibold text-plum-950">
            Plan Anual de Alma Presente
          </strong>
          , cuentas con una{" "}
          <strong className="font-semibold text-gold-800">
            atención preferencial exclusiva para alumnos de la Iniciación
          </strong>
          . Escríbenos cuando estés listo/a y nuestro equipo te comparte las condiciones vigentes.
        </p>

        <div className="flex flex-col items-center justify-center">
          <a
            href={upgradeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-plum-950 hover:bg-plum-900 text-gold-300 hover:text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-md hover:shadow-xl hover:scale-[1.01] cursor-pointer"
          >
            <span>CONSULTAR BENEFICIO PARA ALUMNOS</span>
            <ArrowRight className="w-4 h-4 text-gold-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
