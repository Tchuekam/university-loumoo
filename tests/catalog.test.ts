import { describe, expect, it } from 'vitest';
import { catalog, courses, getItem, itemPath, programs, schools } from '../src/data/catalog';
import { images } from '../src/data/images.gen';
import { courseUnits } from '../src/data/selectors';
import { announcements, assignments, certificates, classSlots, demoStudent, initialCompletedLessons, initialEnrolment } from '../src/data/student';

/** Sample data is hand written, so check that every reference resolves. */
describe('catalogue integrity', () => {
  const courseIds = new Set(courses.map((c) => c.id));

  it('uses each id once', () => {
    const ids = catalog.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('points every picture at a generated image with a placeholder', () => {
    for (const item of catalog) {
      if (!item.image) continue;
      expect(images[item.image], `${item.id} -> ${item.image}`).toBeDefined();
      expect(images[item.image].placeholder).toMatch(/^data:image\/webp/);
    }
  });

  it('assigns items only to schools that exist', () => {
    const schoolIds = new Set(schools.map((s) => s.id));
    for (const item of catalog) if (item.kind !== 'school' && item.school) expect(schoolIds.has(item.school)).toBe(true);
  });

  it('links programs to real courses', () => {
    for (const program of programs) {
      expect(program.courseIds.length).toBeGreaterThan(0);
      for (const id of program.courseIds) expect(courseIds.has(id), `${program.id} -> ${id}`).toBe(true);
    }
  });

  it('gives every course lessons or chapters with unique ids', () => {
    for (const course of courses) {
      const units = courseUnits(course).map((u) => u.id);
      expect(units.length).toBeGreaterThan(0);
      expect(new Set(units).size, course.id).toBe(units.length);
    }
  });

  it('builds a path that finds the same item again', () => {
    for (const item of catalog) {
      const [, , id] = itemPath(item).split('/');
      expect(getItem(id)).toBe(item);
    }
  });
});

describe('sample student integrity', () => {
  it('references real courses and lessons', () => {
    for (const id of initialEnrolment) expect(courses.some((c) => c.id === id)).toBe(true);
    for (const [courseId, lessonIds] of Object.entries(initialCompletedLessons)) {
      const course = courses.find((c) => c.id === courseId)!;
      const known = new Set(courseUnits(course).map((u) => u.id));
      for (const lesson of lessonIds) expect(known.has(lesson), `${courseId}: ${lesson}`).toBe(true);
    }
    for (const slot of classSlots) expect(courses.some((c) => c.id === slot.courseId)).toBe(true);
    for (const a of assignments) expect(courses.some((c) => c.id === a.courseId)).toBe(true);
    expect(getItem(demoStudent.programId)?.kind).toBe('program');
  });

  it('gives each record a unique id', () => {
    for (const list of [assignments, certificates, announcements]) {
      expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
    }
  });

  it('never double books the sample timetable', () => {
    const enrolled = classSlots.filter((s) => initialEnrolment.includes(s.courseId));
    for (const a of enrolled) {
      for (const b of enrolled) {
        if (a !== b && a.weekday === b.weekday) expect(a.end <= b.start || b.end <= a.start).toBe(true);
      }
    }
  });
});
