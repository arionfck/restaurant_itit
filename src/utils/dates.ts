const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function twoDigits(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function toDateString(d: Date): string {
  return `${d.getFullYear()}-${twoDigits(d.getMonth() + 1)}-${twoDigits(d.getDate())}`;
}

function parseDate(date: string): Date {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function dayOfWeek(date: string): number {
  return parseDate(date).getDay();
}

export function nextSevenDays(): string[] {
  const days: string[] = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    days.push(toDateString(d));
  }
  return days;
}

export function formatDate(date: string): string {
  const d = parseDate(date);
  return `${DAY_NAMES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
}

export function dayLabel(date: string): string {
  const days = nextSevenDays();
  if (date === days[0]) return 'Today';
  if (date === days[1]) return 'Tomorrow';
  return formatDate(date);
}

export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function fromMinutes(total: number): string {
  const minutesInDay = ((total % 1440) + 1440) % 1440;
  return `${twoDigits(Math.floor(minutesInDay / 60))}:${twoDigits(minutesInDay % 60)}`;
}

export const TIME_SLOTS: string[] = [];
for (let m = toMinutes('11:00'); m <= toMinutes('21:00'); m += 30) {
  TIME_SLOTS.push(fromMinutes(m));
}

export function minutesFromNow(date: string, time: string, now: Date = new Date()): number {
  const start = parseDate(date);
  start.setMinutes(toMinutes(time));
  return Math.round((start.getTime() - now.getTime()) / 60000);
}
