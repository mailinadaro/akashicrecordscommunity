export interface CalendarEventInput {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly dateLabel: string;
  readonly timeLabel: string;
  readonly location: string;
  /** Compact UTC format: YYYYMMDDTHHMMSSZ */
  readonly startUtcCompact: string;
  /** Compact UTC format: YYYYMMDDTHHMMSSZ */
  readonly endUtcCompact: string;
  /** ISO UTC format: YYYY-MM-DDTHH:mm:ssZ */
  readonly startUtcIso: string;
  /** ISO UTC format: YYYY-MM-DDTHH:mm:ssZ */
  readonly endUtcIso: string;
  readonly downloadFilename: string;
}

export interface CalendarEventLinks extends CalendarEventInput {
  readonly googleCalendarUrl: string;
  readonly outlookUrl: string;
  readonly iCalUrl: string;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function buildCalendarEventLinks(
  event: CalendarEventInput
): CalendarEventLinks {
  const googleParams = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${event.startUtcCompact}/${event.endUtcCompact}`,
    details: event.description,
    location: event.location,
  });

  const outlookParams = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    startdt: event.startUtcIso,
    enddt: event.endUtcIso,
    subject: event.title,
    body: event.description,
    location: event.location,
  });

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Akashic Records Community//Onboarding 2027//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@akashicrecordscommunity.com`,
    "DTSTAMP:20261211T000000Z",
    `DTSTART:${event.startUtcCompact}`,
    `DTEND:${event.endUtcCompact}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const iCalUrl = `data:text/calendar;charset=utf8,${encodeURIComponent(
    icsLines.join("\r\n")
  )}`;

  return {
    ...event,
    googleCalendarUrl: `https://calendar.google.com/calendar/render?${googleParams.toString()}`,
    outlookUrl: `https://outlook.live.com/calendar/0/deeplink/compose?${outlookParams.toString()}`,
    iCalUrl,
  };
}
