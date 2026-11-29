export interface CalendarEventDetails {
  title: string;
  description?: string;
  location?: string;
  date: string; // ISO date string or YYYY-MM-DD
  time?: string; // e.g. "18:00" or "6:00 PM"
}

function parseDateTime(dateStr: string, timeStr?: string): { start: Date; end: Date } {
  const baseDate = new Date(dateStr);
  const start = new Date(baseDate);

  if (timeStr) {
    const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)?/i);
    if (match) {
      let hours = parseInt(match[1], 10);
      const minutes = parseInt(match[2], 10);
      const meridian = match[3]?.toUpperCase();

      if (meridian === 'PM' && hours < 12) hours += 12;
      if (meridian === 'AM' && hours === 12) hours = 0;

      start.setHours(hours, minutes, 0, 0);
    }
  }

  // Default duration: 2 hours
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  return { start, end };
}

function formatUtc(d: Date): string {
  return d.toISOString().replace(/-|:|\.\d+/g, '');
}

export function getGoogleCalendarUrl(event: CalendarEventDetails): string {
  const { start, end } = parseDateTime(event.date, event.time);
  const startStr = formatUtc(start);
  const endStr = formatUtc(end);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${startStr}/${endStr}`,
    details: event.description || `Event hosted on Eventify: ${event.title}`,
    location: event.location || 'Online',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: CalendarEventDetails): void {
  const { start, end } = parseDateTime(event.date, event.time);
  const startStr = formatUtc(start);
  const endStr = formatUtc(end);
  const nowStr = formatUtc(new Date());

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Eventify//Event Tickets//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@eventify.app`,
    `DTSTAMP:${nowStr}`,
    `DTSTART:${startStr}`,
    `DTEND:${endStr}`,
    `SUMMARY:${event.title.replace(/[,;]/g, ' ')}`,
    `DESCRIPTION:${(event.description || '').replace(/\n/g, '\\n')}`,
    `LOCATION:${(event.location || '').replace(/[,;]/g, ' ')}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${event.title.replace(/[^a-zA-Z0-9_-]/g, '_')}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
