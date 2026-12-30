const LOCALE = 'en-US';

const weekdayLong = new Intl.DateTimeFormat(LOCALE, { weekday: 'long' });
const weekdayShort = new Intl.DateTimeFormat(LOCALE, { weekday: 'short' });
const dayMonth = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long' });
const dayMonthShort = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short' });
const monthShort = new Intl.DateTimeFormat(LOCALE, { month: 'short' });
const monthLong = new Intl.DateTimeFormat(LOCALE, { month: 'long' });
const full = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Whole calendar days from `from` to `to`, ignoring clock time and DST shifts. */
export function daysBetween(from: Date, to: Date): number {
  return Math.round((startOfDay(to).getTime() - startOfDay(from).getTime()) / 86_400_000);
}

export function atTime(date: Date, hhmm: string): Date {
  const [h = 0, m = 0] = hhmm.split(':').map(Number);
  const next = startOfDay(date);
  next.setHours(h, m, 0, 0);
  return next;
}

export const formatWeekday = (d: Date) => weekdayLong.format(d);
export const formatWeekdayShort = (d: Date) => weekdayShort.format(d);
export const formatDayMonth = (d: Date) => dayMonth.format(d);
export const formatDayMonthShort = (d: Date) => dayMonthShort.format(d);
export const formatMonth = (d: Date) => monthLong.format(d);
export const formatMonthShort = (d: Date) => monthShort.format(d);
export const formatFullDate = (d: Date) => full.format(d);

export function formatLongDate(d: Date): string {
  return `${formatWeekday(d)} ${formatDayMonth(d)}`;
}

export function relativeDay(date: Date, now: Date): string {
  const days = daysBetween(now, date);
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  if (days > 1 && days < 7) return formatWeekday(date);
  return formatDayMonthShort(date);
}

export function greeting(now: Date): string {
  const hour = now.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function timeAgo(daysAgo: number): string {
  if (daysAgo <= 0) return 'Today';
  if (daysAgo === 1) return 'Yesterday';
  return `${daysAgo} days ago`;
}

/** The next September and January intakes after `now`. */
export function upcomingIntakes(now: Date): string[] {
  const year = now.getFullYear();
  const september = now.getMonth() < 7 ? year : year + 1;
  return [`September ${september}`, `January ${september + 1}`];
}
