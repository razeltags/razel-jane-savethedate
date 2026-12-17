import { saveTheDateData } from '../data/saveTheDateData';

function toUtcIcsDate(isoWithOffset: string): string {
  const date = new Date(isoWithOffset);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

export const SAVE_THE_DATE_ICS_PATH = './razel-jane-save-the-date.ics';

export function getGoogleCalendarUrl(): string {
  const dtStart = toUtcIcsDate(saveTheDateData.date.ceremonyStartIso);
  const dtEnd = toUtcIcsDate(saveTheDateData.date.ceremonyEndIso);
  const title = `Save the Date: ${saveTheDateData.couple.groomFirst} & ${saveTheDateData.couple.brideFirst}'s Wedding`;
  const details = saveTheDateData.couple.hashtag
    ? `Formal wedding invitation with full venue & attire details to follow. ${saveTheDateData.couple.hashtag}`
    : 'Formal wedding invitation with full venue & attire details to follow.';

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${dtStart}/${dtEnd}`,
    ctz: 'Asia/Manila',
    details,
    location: saveTheDateData.date.locationSummary,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadSaveTheDateIcs(): void {
  const nowStamp = toUtcIcsDate(new Date().toISOString());
  const dtStart = toUtcIcsDate(saveTheDateData.date.ceremonyStartIso);
  const dtEnd = toUtcIcsDate(saveTheDateData.date.ceremonyEndIso);

  const summary = `Save the Date: ${saveTheDateData.couple.groomFirst} & ${saveTheDateData.couple.brideFirst}'s Wedding`;
  const description = saveTheDateData.couple.hashtag
    ? `Formal wedding invitation with full venue & attire details to follow. ${saveTheDateData.couple.hashtag}`
    : 'Formal wedding invitation with full venue & attire details to follow.';
  const location = saveTheDateData.date.locationSummary;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Razel & Jane Save the Date//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:save-the-date-razel-jane-2027@wedding-invite`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'razel-jane-save-the-date.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
