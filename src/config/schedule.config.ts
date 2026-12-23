/**
 * Fuente Única de Verdad (SSOT) para el calendario vigente de
 * Membresía Alma Presente e Iniciación Akáshica en Vivo.
 *
 * REGLA OPERATIVA:
 * Si cambian las fechas de inicio o de las jornadas en vivo, edita ÚNICAMENTE
 * `RAW_SCHEDULE` aquí arriba. Todas las páginas (`/iniciacion`, `/alma-presente`,
 * `/thank-you/*`, `/entre-dos-ciclos`, `/thank-you/workbook`, `/thank-you/calendario`),
 * los enlaces `.ics` / Google Calendar y el endpoint público `/api/schedule`
 * (consumido por el embed de Wix) se actualizan automáticamente.
 */

export interface RawInitiationSession {
  readonly number: string;
  readonly dateIso: string; // YYYY-MM-DD (hora local México, UTC-6)
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly calendarDescription: string;
}

export const RAW_SCHEDULE = {
  year: 2027,
  circleUrl: "https://escuela.akashicrecordscommunity.com",
  mexicoUtcOffsetHours: -6, // CST fijo en México (sin horario de verano)
  membership: {
    startDateIso: "2027-02-01",
    weeklyMeditationSchedule: "Todos los jueves · 08:00 h México · 30 min",
  },
  initiation: {
    startTimeMx: "10:00",
    endTimeMx: "13:30",
    sessions: [
      {
        number: "01",
        dateIso: "2027-02-20",
        title: "Jornada 1: Recordar y Conectar",
        shortTitle: "Recordar y Conectar",
        summary:
          "Fundamentos de los Registros Akáshicos, autonomía espiritual, Maestros y Guías, y preparación de tu espacio sagrado.",
        calendarDescription:
          "Primer encuentro en vivo por Zoom con Tamara Ciriza. El enlace de acceso está disponible en Circle y en la comunidad de WhatsApp de Iniciación.",
      },
      {
        number: "02",
        dateIso: "2027-02-27",
        title: "Jornada 2: Escuchar y Calibrar",
        shortTitle: "Escuchar y Calibrar",
        summary:
          "Oración sagrada de apertura y cierre, canales de percepción, discernimiento y tu primera práctica guiada.",
        calendarDescription:
          "Segundo encuentro en vivo por Zoom con Tamara Ciriza. Oración sagrada, canales de percepción y primera práctica guiada.",
      },
      {
        number: "03",
        dateIso: "2027-03-06",
        title: "Jornada 3: Integrar y Sostener",
        shortTitle: "Integrar y Sostener",
        summary:
          "Preguntas profundas, lectura personal completa y diseño de tu Mapa de Práctica Espiritual cotidiana.",
        calendarDescription:
          "Tercer encuentro en vivo por Zoom con Tamara Ciriza. Práctica de lectura personal completa y Mapa de Práctica Espiritual.",
      },
    ] satisfies readonly RawInitiationSession[],
  },
} as const;

const MONTHS_LOWER = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
] as const;

const MONTHS_CAP = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
] as const;

const MONTHS_SHORT = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
] as const;

const WEEKDAYS_CAP = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
] as const;

const WEEKDAYS_PLURAL_LOWER = [
  "domingos",
  "lunes",
  "martes",
  "miércoles",
  "jueves",
  "viernes",
  "sábados",
] as const;

interface ParsedDate {
  readonly year: number;
  readonly month: number; // 1..12
  readonly day: number; // 1..31
  readonly weekdayIndex: number; // 0=Dom..6=Sab
}

function parseIsoDate(dateIso: string): ParsedDate {
  const [y, m, d] = dateIso.split("-").map(Number);
  const utcDate = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return {
    year: y,
    month: m,
    day: d,
    weekdayIndex: utcDate.getUTCDay(),
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function buildUtcStrings(
  dateIso: string,
  timeMx: string,
  offsetHours: number
): { readonly iso: string; readonly compact: string } {
  const { year, month, day } = parseIsoDate(dateIso);
  const [hh, mm] = timeMx.split(":").map(Number);
  // Local MX (UTC-6) -> UTC by subtracting offsetHours (-(-6) = +6)
  const utc = new Date(Date.UTC(year, month - 1, day, hh - offsetHours, mm, 0));
  const Y = utc.getUTCFullYear();
  const M = pad2(utc.getUTCMonth() + 1);
  const D = pad2(utc.getUTCDate());
  const H = pad2(utc.getUTCHours());
  const Min = pad2(utc.getUTCMinutes());
  return {
    iso: `${Y}-${M}-${D}T${H}:${Min}:00Z`,
    compact: `${Y}${M}${D}T${H}${Min}00Z`,
  };
}

function formatDayMonthYear(p: ParsedDate): string {
  return `${p.day} de ${MONTHS_LOWER[p.month - 1]} de ${p.year}`;
}

function formatFullWeekdayDate(p: ParsedDate): string {
  return `${WEEKDAYS_CAP[p.weekdayIndex]} ${p.day} de ${MONTHS_LOWER[p.month - 1]} de ${p.year}`;
}

function formatSpanishDayList(days: readonly number[]): string {
  if (days.length === 0) return "";
  if (days.length === 1) return String(days[0]);
  if (days.length === 2) return `${days[0]} y ${days[1]}`;
  return `${days.slice(0, -1).join(", ")} y ${days[days.length - 1]}`;
}

function formatSessionsSpan(
  parsed: readonly ParsedDate[],
  includeYear: boolean
): string {
  const groups: Array<{ month: number; year: number; days: number[] }> = [];
  for (const p of parsed) {
    const last = groups[groups.length - 1];
    if (last && last.month === p.month && last.year === p.year) {
      last.days.push(p.day);
    } else {
      groups.push({ month: p.month, year: p.year, days: [p.day] });
    }
  }

  const parts = groups.map(
    (g) => `${formatSpanishDayList(g.days)} de ${MONTHS_LOWER[g.month - 1]}`
  );
  const base =
    parts.length <= 1
      ? parts[0] ?? ""
      : `${parts.slice(0, -1).join(", ")} y ${parts[parts.length - 1]}`;
  const finalYear = parsed[parsed.length - 1]?.year ?? RAW_SCHEDULE.year;
  return includeYear ? `${base} de ${finalYear}` : base;
}

function formatEditionLabel(parsed: readonly ParsedDate[]): string {
  const uniqueMonths: number[] = [];
  for (const p of parsed) {
    if (!uniqueMonths.includes(p.month)) uniqueMonths.push(p.month);
  }
  const year = parsed[parsed.length - 1]?.year ?? RAW_SCHEDULE.year;
  if (uniqueMonths.length === 1) {
    return `${MONTHS_CAP[uniqueMonths[0] - 1]} ${year}`;
  }
  return `${MONTHS_CAP[uniqueMonths[0] - 1]} – ${MONTHS_CAP[uniqueMonths[uniqueMonths.length - 1] - 1]} ${year}`;
}

export interface ComputedInitiationSession {
  readonly number: string;
  readonly id: string;
  readonly dateIso: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly summary: string;
  readonly calendarDescription: string;
  readonly dateLabel: string;
  readonly shortDateLabel: string;
  readonly weekBadge: string;
  readonly timeLabel: string;
  readonly timeShortLabel: string;
  readonly startUtcCompact: string;
  readonly endUtcCompact: string;
  readonly startUtcIso: string;
  readonly endUtcIso: string;
  readonly downloadFilename: string;
}

const memParsed = parseIsoDate(RAW_SCHEDULE.membership.startDateIso);
const memStartUtc = buildUtcStrings(
  RAW_SCHEDULE.membership.startDateIso,
  "10:00",
  RAW_SCHEDULE.mexicoUtcOffsetHours
);
const memEndUtc = buildUtcStrings(
  RAW_SCHEDULE.membership.startDateIso,
  "11:00",
  RAW_SCHEDULE.mexicoUtcOffsetHours
);
const memDayStartUtc = buildUtcStrings(
  RAW_SCHEDULE.membership.startDateIso,
  "00:00",
  RAW_SCHEDULE.mexicoUtcOffsetHours
);
const memDayEndUtc = buildUtcStrings(
  RAW_SCHEDULE.membership.startDateIso,
  "23:59",
  RAW_SCHEDULE.mexicoUtcOffsetHours
);

const iniParsed = RAW_SCHEDULE.initiation.sessions.map((s) =>
  parseIsoDate(s.dateIso)
);

const iniTimeLabel = `${RAW_SCHEDULE.initiation.startTimeMx} a ${RAW_SCHEDULE.initiation.endTimeMx} h (horario de México)`;
const iniTimeShortLabel = `${RAW_SCHEDULE.initiation.startTimeMx} a ${RAW_SCHEDULE.initiation.endTimeMx} h (México)`;

const computedSessions: readonly ComputedInitiationSession[] =
  RAW_SCHEDULE.initiation.sessions.map((session, idx) => {
    const p = iniParsed[idx];
    const startUtc = buildUtcStrings(
      session.dateIso,
      RAW_SCHEDULE.initiation.startTimeMx,
      RAW_SCHEDULE.mexicoUtcOffsetHours
    );
    const endUtc = buildUtcStrings(
      session.dateIso,
      RAW_SCHEDULE.initiation.endTimeMx,
      RAW_SCHEDULE.mexicoUtcOffsetHours
    );
    const compactDate = session.dateIso.replaceAll("-", "");
    const shortDateLabel = `${p.day} ${MONTHS_SHORT[p.month - 1]}`;
    return {
      number: session.number,
      id: `iniciacion-jornada-${idx + 1}-${compactDate}`,
      dateIso: session.dateIso,
      title: session.title,
      shortTitle: session.shortTitle,
      summary: session.summary,
      calendarDescription: session.calendarDescription,
      dateLabel: formatFullWeekdayDate(p),
      shortDateLabel,
      weekBadge: `${shortDateLabel} · Semana ${idx + 1}`,
      timeLabel: iniTimeLabel,
      timeShortLabel: iniTimeShortLabel,
      startUtcCompact: startUtc.compact,
      endUtcCompact: endUtc.compact,
      startUtcIso: startUtc.iso,
      endUtcIso: endUtc.iso,
      downloadFilename: `iniciacion-jornada-${idx + 1}-${p.year}.ics`,
    };
  });

const firstIni = iniParsed[0];
const firstSession = computedSessions[0];
const lastSession = computedSessions[computedSessions.length - 1];
const weekdayPluralLower = WEEKDAYS_PLURAL_LOWER[firstIni.weekdayIndex];
const weekdayPluralCap =
  weekdayPluralLower.charAt(0).toUpperCase() + weekdayPluralLower.slice(1);

const liveDatesLabel = formatSessionsSpan(iniParsed, true);
const liveDatesShortLabel = formatSessionsSpan(iniParsed, false);
const editionLabel = formatEditionLabel(iniParsed);
const firstSessionDateShort = `${firstIni.day} de ${MONTHS_LOWER[firstIni.month - 1]}`;
const firstSessionDateFull = formatDayMonthYear(firstIni);
const firstSessionUpper = `${firstIni.day} DE ${MONTHS_CAP[firstIni.month - 1].toUpperCase()} DE ${firstIni.year}`;

export const SCHEDULE_CONFIG = {
  year: RAW_SCHEDULE.year,
  circleUrl: RAW_SCHEDULE.circleUrl,
  membership: {
    startDateIso: RAW_SCHEDULE.membership.startDateIso,
    startIsoMx: `${RAW_SCHEDULE.membership.startDateIso}T00:00:00-06:00`,
    startDateLabel: formatDayMonthYear(memParsed),
    startDateShortLabel: `${memParsed.day} de ${MONTHS_LOWER[memParsed.month - 1]}`,
    startDateFullLabel: formatFullWeekdayDate(memParsed),
    startMonthLabel: MONTHS_CAP[memParsed.month - 1],
    startDayNumber: pad2(memParsed.day),
    startWeekdayLabel: `${WEEKDAYS_CAP[memParsed.weekdayIndex]} · Inicio oficial`,
    startUtcIso: memStartUtc.iso,
    endUtcIso: memEndUtc.iso,
    startUtcCompact: memStartUtc.compact,
    endUtcCompact: memEndUtc.compact,
    wixEventStartIso: memDayStartUtc.iso,
    wixEventEndIso: memDayEndUtc.iso,
    datesBadge: `Inicio oficial: ${formatDayMonthYear(memParsed)} · Zoom y Circle`,
    weeklyMeditationSchedule: RAW_SCHEDULE.membership.weeklyMeditationSchedule,
  },
  initiation: {
    editionLabel,
    editionLowerLabel: editionLabel.toLowerCase(),
    liveDatesLabel,
    liveDatesShortLabel,
    weekdayPluralLower,
    weekdayPluralCap,
    weekdayLiveDatesLabel: `${weekdayPluralLower} ${liveDatesLabel}`,
    weekdayLiveDatesCapLabel: `${weekdayPluralCap} ${liveDatesLabel}`,
    scheduleLabel: iniTimeLabel,
    scheduleShortLabel: iniTimeShortLabel,
    datesBadge: `${liveDatesLabel} · ${iniTimeLabel}`,
    datesShortBadge: `${weekdayPluralCap} ${liveDatesLabel} · ${iniTimeShortLabel} · Zoom`,
    firstSessionDateShort,
    firstSessionDateFull,
    firstSessionUpper,
    firstSessionMonthLabel: MONTHS_CAP[firstIni.month - 1],
    firstSessionDayNumber: pad2(firstIni.day),
    firstSessionWeekdayLabel: `${WEEKDAYS_CAP[firstIni.weekdayIndex]} · ${computedSessions.length} semanas`,
    wixEventStartIso: firstSession.startUtcIso,
    wixEventEndIso: lastSession.endUtcIso,
    sessions: computedSessions,
  },
} as const;

export function getPublicSchedulePayload() {
  return {
    version: 1,
    year: SCHEDULE_CONFIG.year,
    circleUrl: SCHEDULE_CONFIG.circleUrl,
    membership: {
      startDateIso: SCHEDULE_CONFIG.membership.startDateIso,
      startDateLabel: SCHEDULE_CONFIG.membership.startDateLabel,
      startDateShortLabel: SCHEDULE_CONFIG.membership.startDateShortLabel,
      startMonthLabel: SCHEDULE_CONFIG.membership.startMonthLabel,
      startDayNumber: SCHEDULE_CONFIG.membership.startDayNumber,
      startWeekdayLabel: SCHEDULE_CONFIG.membership.startWeekdayLabel,
      eventStartIso: SCHEDULE_CONFIG.membership.wixEventStartIso,
      eventEndIso: SCHEDULE_CONFIG.membership.wixEventEndIso,
    },
    initiation: {
      editionLabel: SCHEDULE_CONFIG.initiation.editionLabel,
      liveDatesLabel: SCHEDULE_CONFIG.initiation.liveDatesLabel,
      liveDatesShortLabel: SCHEDULE_CONFIG.initiation.liveDatesShortLabel,
      scheduleLabel: SCHEDULE_CONFIG.initiation.scheduleLabel,
      scheduleShortLabel: SCHEDULE_CONFIG.initiation.scheduleShortLabel,
      firstSessionDateShort: SCHEDULE_CONFIG.initiation.firstSessionDateShort,
      firstSessionMonthLabel: SCHEDULE_CONFIG.initiation.firstSessionMonthLabel,
      firstSessionDayNumber: SCHEDULE_CONFIG.initiation.firstSessionDayNumber,
      firstSessionWeekdayLabel:
        SCHEDULE_CONFIG.initiation.firstSessionWeekdayLabel,
      eventStartIso: SCHEDULE_CONFIG.initiation.wixEventStartIso,
      eventEndIso: SCHEDULE_CONFIG.initiation.wixEventEndIso,
      sessions: SCHEDULE_CONFIG.initiation.sessions.map((s) => ({
        number: s.number,
        dateIso: s.dateIso,
        dateLabel: s.dateLabel,
        shortDateLabel: s.shortDateLabel,
        weekBadge: s.weekBadge,
        timeLabel: s.timeLabel,
        title: s.title,
      })),
    },
  };
}
