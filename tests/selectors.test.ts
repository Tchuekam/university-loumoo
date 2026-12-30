import { describe, expect, it } from 'vitest';
import { catalog, getCourse } from '../src/data/catalog';
import { daysBetween, upcomingIntakes } from '../src/data/dates';
import { courseProgress, distribute, dueDate, dueLabel, gradeSummary, nextSession, searchCatalog, teachingWeek } from '../src/data/selectors';
import type { ClassSlot, TermRecord, StudioCourse } from '../src/data/types';

const slot = (weekday: ClassSlot['weekday'], start: string, end: string): ClassSlot => ({
  courseId: 'algorithms',
  weekday,
  start,
  end,
  room: 'A1',
  type: 'Lecture',
});

// Wednesday 30 December 2026, 12:00 local time.
const wednesday = new Date(2026, 11, 30, 12, 0);

describe('courseProgress', () => {
  const course = getCourse('algorithms') as StudioCourse;

  it('starts at the first lesson', () => {
    const progress = courseProgress(course, []);
    expect(progress).toMatchObject({ done: 0, total: 6, percent: 0 });
    expect(progress.next?.id).toBe(course.modules[0]!.lessons[0]!.id);
  });

  it('ignores ids that are not lessons of this course', () => {
    expect(courseProgress(course, ['nope']).done).toBe(0);
  });

  it('has no next lesson once everything is done', () => {
    const all = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
    expect(courseProgress(course, all)).toMatchObject({ percent: 100, next: undefined });
  });
});

describe('nextSession', () => {
  it('returns a class that is in progress', () => {
    expect(nextSession([slot(3, '11:00', '13:00')], wednesday)?.slot.start).toBe('11:00');
  });

  it('skips classes that have ended and crosses into next week', () => {
    const found = nextSession([slot(3, '08:00', '09:00'), slot(1, '09:00', '10:00')], wednesday);
    expect(found?.start).toEqual(new Date(2027, 0, 4, 9, 0));
  });

  it('wraps to the same weekday seven days later', () => {
    const found = nextSession([slot(3, '08:00', '09:00')], wednesday);
    expect(daysBetween(wednesday, found!.start)).toBe(7);
  });

  it('has nothing to offer without classes', () => {
    expect(nextSession([], wednesday)).toBeUndefined();
  });
});

describe('teachingWeek', () => {
  it('shows the current week on a weekday', () => {
    const week = teachingWeek([], wednesday);
    expect(week).toHaveLength(5);
    expect(week[0]!.date).toEqual(new Date(2026, 11, 28));
  });

  it('moves to the coming week at the weekend', () => {
    expect(teachingWeek([], new Date(2027, 0, 2, 10, 0))[0]!.date).toEqual(new Date(2027, 0, 4));
    expect(teachingWeek([], new Date(2027, 0, 3, 10, 0))[0]!.date).toEqual(new Date(2027, 0, 4));
  });
});

describe('due labels', () => {
  it.each([
    [-1, 'Overdue'],
    [0, 'Due today'],
    [1, 'Due tomorrow'],
    [6, 'Due in 6 days'],
  ])('%i days from now reads "%s"', (days, label) => {
    expect(dueLabel(dueDate(days, wednesday), wednesday)).toBe(label);
  });
});

describe('gradeSummary', () => {
  it('weights grades by credits', () => {
    const terms: TermRecord[] = [
      {
        term: 't',
        courses: [
          { code: 'a', title: 'a', credits: 6, grade: 'A' },
          { code: 'b', title: 'b', credits: 4, grade: 'B' },
        ],
      },
    ];
    expect(gradeSummary(terms)).toEqual({ credits: 10, gpa: 3.6 });
  });

  it('is zero without courses', () => {
    expect(gradeSummary([])).toEqual({ credits: 0, gpa: 0 });
  });
});

describe('searchCatalog', () => {
  const ids = (query: string) => searchCatalog(catalog, query).flatMap((g) => g.items.map((i) => i.id));

  it('returns nothing for an empty query', () => {
    expect(searchCatalog(catalog, '   ')).toEqual([]);
  });

  it('matches word starts and requires every word', () => {
    expect(ids('comp sci')).toContain('bsc-computer-science');
    expect(ids('computer zebra')).toEqual([]);
  });

  it('ignores case, accents and apostrophes', () => {
    expect(ids('ARCHITECTURE')).toContain('ba-architecture');
    expect(ids('archítecture')).toContain('ba-architecture');
  });

  it('finds things by what they are', () => {
    expect(ids('scholarship')).toContain('merit-scholarship');
    expect(searchCatalog(catalog, 'degree')[0]!.kind).toBe('program');
  });
});

describe('distribute', () => {
  it('fills the shortest column first and keeps every entry', () => {
    const entries = [3, 1, 1, 1, 1].map((weight, id) => ({ id, weight }));
    const columns = distribute(entries, 2);
    expect(columns.map((c) => c.map((e) => e.id))).toEqual([[0, 4], [1, 2, 3]]);
  });

  it('always has at least one column', () => {
    expect(distribute([{ weight: 1 }], 0)).toHaveLength(1);
  });
});

describe('upcomingIntakes', () => {
  it('offers this September until August, then next year', () => {
    expect(upcomingIntakes(new Date(2026, 2, 1))).toEqual(['September 2026', 'January 2027']);
    expect(upcomingIntakes(wednesday)).toEqual(['September 2027', 'January 2028']);
  });
});
