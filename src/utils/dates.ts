// Small helpers for dates ("YYYY-MM-DD") and times ("HH:MM").
// We keep them as strings, so they are easy to save and compare.

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function twoDigits(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

// Date object → "2026-12-25"
export function toDateString(d: Date): string {
  return `${d.getFullYear()}-${twoDigits(d.getMonth() + 1)}-${twoDigits(d.getDate())}`;
}

// "2026-12-25" → Date object at midnight (local time)
function parseDate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// 0 = Sunday ... 6 = Saturday
export function dayOfWeek(date: string): number {
  return parseDate(date).getDay();
}

// Today and the next 6 days.
export function nextSevenDays(): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    days.push(toDateString(d));
  }
  return days;
}

// "2026-12-25" → "Fri 25 Dec"
export function formatDate(date: string): string {
  const d = parseDate(date);
  return `${DAY_NAMES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
}

// "Today", "Tomorrow" or "Fri 25 Dec"
export function dayLabel(date: string): string {
  const days = nextSevenDays();
  if (date === days[0]) return 'Today';
  if (date === days[1]) return 'Tomorrow';
  return formatDate(date);
}

// "19:30" → 1170 (minutes after midnight)
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

// 1170 → "19:30"
export function fromMinutes(total: number): string {
  const minutesInDay = ((total % 1440) + 1440) % 1440;
  return `${twoDigits(Math.floor(minutesInDay / 60))}:${twoDigits(minutesInDay % 60)}`;
}

// Booking times: 11:00, 11:30, ... 21:00 (the restaurant closes at 23:00).
export const TIME_SLOTS: string[] = [];
for (let m = toMinutes('11:00'); m <= toMinutes('21:00'); m += 30) {
  TIME_SLOTS.push(fromMinutes(m));
}

// How many minutes from now until this date and time (negative if it is past).
export function minutesFromNow(date: string, time: string, now: Date = new Date()): number {
  const start = parseDate(date);
  start.setMinutes(toMinutes(time));
  return Math.round((start.getTime() - now.getTime()) / 60000);
}
