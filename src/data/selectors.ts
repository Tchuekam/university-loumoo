/** Pure functions over catalogue and student data. Covered by tests/. */
import { addDays, atTime, daysBetween, startOfDay } from './dates';
import type { CatalogItem, ClassSlot, Course, Grade, Kind, TermRecord } from './types';

/* Course progress --------------------------------------------------------- */

export interface Unit {
  id: string;
  title: string;
}

export interface Progress {
  done: number;
  total: number;
  percent: number;
  next: Unit | undefined;
}

/** What a student works through: lessons in a studio course, chapters in a long-form one. */
export function courseUnits(course: Course): Unit[] {
  return course.format === 'library'
    ? course.chapterIds.map((id, i) => ({ id, title: course.topics[i] ?? id }))
    : course.modules.flatMap((m) => m.lessons);
}

export function courseProgress(course: Course, completed: readonly string[] | undefined): Progress {
  const units = courseUnits(course);
  const set = new Set(completed);
  const done = units.filter((u) => set.has(u.id)).length;
  return {
    done,
    total: units.length,
    percent: units.length === 0 ? 0 : Math.round((done / units.length) * 100),
    next: units.find((u) => !set.has(u.id)),
  };
}

/* Timetable --------------------------------------------------------------- */

export interface Session {
  slot: ClassSlot;
  start: Date;
  end: Date;
}

function sessionOn(slot: ClassSlot, date: Date): Session {
  return { slot, start: atTime(date, slot.start), end: atTime(date, slot.end) };
}

/** 1 = Monday … 7 = Sunday */
function isoWeekday(date: Date): number {
  return date.getDay() === 0 ? 7 : date.getDay();
}

export function sessionsOn(slots: readonly ClassSlot[], date: Date): Session[] {
  const weekday = isoWeekday(date);
  return slots
    .filter((s) => s.weekday === weekday)
    .map((s) => sessionOn(s, date))
    .sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** The class in progress, or else the next one to start within seven days. */
export function nextSession(slots: readonly ClassSlot[], now: Date): Session | undefined {
  for (let offset = 0; offset <= 7; offset += 1) {
    const found = sessionsOn(slots, addDays(startOfDay(now), offset)).find((s) => s.end > now);
    if (found) return found;
  }
  return undefined;
}

export interface Day {
  date: Date;
  sessions: Session[];
}

/** Monday to Friday of this week, or of next week once the weekend begins. */
export function teachingWeek(slots: readonly ClassSlot[], now: Date): Day[] {
  const weekday = isoWeekday(now);
  const monday = addDays(startOfDay(now), weekday <= 5 ? 1 - weekday : 8 - weekday);
  return Array.from({ length: 5 }, (_, i) => {
    const date = addDays(monday, i);
    return { date, sessions: sessionsOn(slots, date) };
  });
}

/* Deadlines --------------------------------------------------------------- */

export function dueDate(dueInDays: number, now: Date): Date {
  return atTime(addDays(now, dueInDays), '23:59');
}

export function dueLabel(due: Date, now: Date): string {
  const days = daysBetween(now, due);
  if (days < 0) return 'Overdue';
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  return `Due in ${days} days`;
}

/* Record ------------------------------------------------------------------ */

const points: Record<Grade, number> = {
  A: 4,
  'A-': 3.7,
  'B+': 3.3,
  B: 3,
  'B-': 2.7,
  'C+': 2.3,
  C: 2,
  D: 1,
  F: 0,
};

export function gradeSummary(terms: readonly TermRecord[]): { credits: number; gpa: number } {
  let credits = 0;
  let weighted = 0;
  for (const term of terms) {
    for (const c of term.courses) {
      credits += c.credits;
      weighted += c.credits * points[c.grade];
    }
  }
  return { credits, gpa: credits === 0 ? 0 : Math.round((weighted / credits) * 100) / 100 };
}

/* Search ------------------------------------------------------------------ */

const searchOrder: Kind[] = ['program', 'course', 'event', 'opportunity', 'story', 'school'];

/** Lower-cases and strips accents and apostrophes so "cafe" finds "café". */
export function normalise(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .trim();
}

const kindWords: Record<Kind, string> = {
  program: 'program programme degree',
  course: 'course class module',
  event: 'event',
  story: 'story campus life',
  opportunity: 'opportunity scholarship exchange assistantship funding',
  school: 'school faculty',
};

function score(item: CatalogItem, terms: string[]): number {
  const title = normalise(item.title);
  const taught = item.kind === 'course' && item.format === 'library' ? [item.discipline, ...item.topics] : [];
  const extra = normalise(
    [item.summary, item.school ?? '', kindWords[item.kind], item.kind === 'opportunity' ? item.type : '', ...taught].join(' '),
  );
  let total = 0;
  for (const term of terms) {
    if (title.startsWith(term)) total += 6;
    else if (title.split(/\W+/).some((word) => word.startsWith(term))) total += 4;
    else if (extra.split(/\W+/).some((word) => word.startsWith(term))) total += 1;
    else return 0; // every term has to match something
  }
  return total;
}

export function searchCatalog(items: readonly CatalogItem[], query: string): { kind: Kind; items: CatalogItem[] }[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const matches = items
    .map((item) => ({ item, score: score(item, terms) }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return searchOrder
    .map((kind) => ({ kind, items: matches.filter((m) => m.item.kind === kind).map((m) => m.item) }))
    .filter((group) => group.items.length > 0);
}

/* Layout ------------------------------------------------------------------ */

/**
 * Masonry placement: each entry goes to the currently shortest column.
 * `weight` is the entry's approximate height relative to the column width.
 */
export function distribute<T extends { weight: number }>(entries: readonly T[], columns: number): T[][] {
  const count = Math.max(1, Math.floor(columns));
  const result: T[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  for (const entry of entries) {
    let target = 0;
    for (let i = 1; i < count; i += 1) {
      if (heights[i]! < heights[target]! - 0.001) target = i;
    }
    result[target]!.push(entry);
    heights[target]! += entry.weight;
  }
  return result;
}
