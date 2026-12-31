import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { chapterFiles, compileCourse, courseDirs, readCurriculum } from '../tools/content/library';

const content = fileURLToPath(new URL('../content', import.meta.url));
const plan = readCurriculum(content);
const written = courseDirs(content).map((dir) => ({ dir, course: compileCourse(dir) }));
const statusOf = (id: string) => plan.find((e) => e.id === id)?.status;
const published = written.filter(({ course }) => statusOf(course.card.id) === 'published');

const repeated = (values: string[]) => values.filter((v, i) => values.indexOf(v) !== i);

describe('curriculum plan', () => {
  it('uses each course id and title once', () => {
    expect(repeated(plan.map((e) => e.id))).toEqual([]);
    expect(repeated(plan.map((e) => e.title.toLowerCase()))).toEqual([]);
  });

  it('gives every course a known level and status', () => {
    for (const entry of plan) {
      expect([1, 2, 3], entry.id).toContain(entry.level);
      expect(['published', 'draft', 'planned'], entry.id).toContain(entry.status);
    }
  });

  it('only names prerequisites that are in the plan', () => {
    const ids = new Set(plan.map((e) => e.id));
    for (const entry of plan) for (const id of entry.after ?? []) expect(ids, `${entry.id} after ${id}`).toContain(id);
  });

  it('lists every written course under its own school and title', () => {
    for (const { course } of written) {
      const entry = plan.find((e) => e.id === course.card.id);
      expect(entry, course.card.id).toBeDefined();
      expect([entry!.school, entry!.title], course.card.id).toEqual([course.card.school, course.card.title]);
      expect(entry!.status, course.card.id).not.toBe('planned');
    }
  });

  it('publishes only courses that have been written', () => {
    for (const entry of plan.filter((e) => e.status === 'published')) {
      expect(existsSync(join(content, 'courses', entry.id, 'course.yaml')), entry.id).toBe(true);
    }
  });
});

describe('written courses', () => {
  it('contain no placeholder text', () => {
    const banned = /\b(TODO|TBD|FIXME|lorem ipsum|coming soon|to be written|as an AI(?: language)? model|I am an AI)\b/i;
    for (const { dir } of written) {
      for (const file of [join(dir, 'course.yaml'), ...chapterFiles(dir)]) {
        expect(banned.exec(readFileSync(file, 'utf8'))?.[0], file).toBeUndefined();
      }
    }
  });
});

describe.each(published.map((p) => [p.course.card.id, p.course] as const))('published course %s', (_, course) => {
  const { detail, chapters } = course;

  it('has at least ten chapters with different titles', () => {
    expect(chapters.length).toBeGreaterThanOrEqual(10);
    expect(repeated(chapters.map((c) => c.title))).toEqual([]);
  });

  it('teaches each chapter at length, with structure and practice', () => {
    for (const chapter of chapters) {
      const headings = chapter.sections.map((s) => s.title);
      expect(chapter.words, `${chapter.id}: words`).toBeGreaterThanOrEqual(2000);
      expect(chapter.objectives.length, `${chapter.id}: objectives`).toBeGreaterThanOrEqual(3);
      expect(chapter.sections.filter((s) => s.number).length, `${chapter.id}: lessons`).toBeGreaterThanOrEqual(4);
      expect(chapter.stats.diagrams + chapter.stats.tables, `${chapter.id}: diagrams and tables`).toBeGreaterThanOrEqual(2);
      expect(chapter.stats.cases, `${chapter.id}: case study`).toBeGreaterThanOrEqual(1);
      expect(headings, chapter.id).toEqual(expect.arrayContaining(['Exercises', 'Summary']));
      expect(chapter.terms.length, `${chapter.id}: key terms`).toBeGreaterThanOrEqual(6);
      expect(chapter.quiz.length, `${chapter.id}: knowledge check`).toBeGreaterThanOrEqual(5);
    }
  });

  it('closes with an assessment, a project, resources and sources', () => {
    expect(detail.outcomes.length).toBeGreaterThanOrEqual(5);
    expect(detail.exam.length).toBeGreaterThanOrEqual(15);
    expect(detail.resources.length).toBeGreaterThanOrEqual(4);
    expect(detail.resources.some((r) => r.kind === 'Video'), 'a video').toBe(true);
    expect(detail.sources.length).toBeGreaterThanOrEqual(3);
    const cited = new Set(chapters.flatMap((c) => c.sources));
    expect(detail.sources.filter((s) => !cited.has(s.id)).map((s) => s.id), 'sources no chapter cites').toEqual([]);
  });

  it('does not repeat a question', () => {
    const questions = [...chapters.flatMap((c) => c.quiz), ...detail.exam].map((q) => q.q);
    expect(repeated(questions)).toEqual([]);
  });

  // The app shows options in the order written, so a favoured position would let a student guess.
  it('spreads the correct answers across positions', () => {
    const sets = { 'chapter quizzes': chapters.flatMap((c) => c.quiz), 'final exam': detail.exam };
    for (const [label, questions] of Object.entries(sets)) {
      const counts = [0, 1, 2, 3].map((position) => questions.filter((q) => q.answer === position).length);
      expect(Math.max(...counts) / questions.length, label).toBeLessThanOrEqual(0.4);
    }
  });
});
