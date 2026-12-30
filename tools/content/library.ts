/** Reads content/ from disk, checks its shape and produces what the app imports. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import type { Chapter, CourseCard, CourseDetail, Project, Question, Resource, Source } from '../../src/data/library-types.ts';
import { renderMarkdown, type Rendered } from './markdown.ts';

const resourceKinds: Resource['kind'][] = ['Book', 'Course', 'Practice', 'Reading', 'Reference', 'Video'];

/** Words a minute for careful study reading. */
const readingSpeed = 180;

export interface CompiledChapter extends Chapter {
  practiceMinutes: number;
  stats: Omit<Rendered, 'html' | 'sections' | 'words'>;
}

export interface CompiledCourse {
  card: CourseCard;
  detail: CourseDetail;
  chapters: CompiledChapter[];
}

class ContentError extends Error {
  constructor(file: string, message: string) {
    super(`${file}: ${message}`);
  }
}

function need(file: string, value: unknown, name: string): asserts value {
  if (value === undefined || value === null || value === '') throw new ContentError(file, `missing ${name}`);
}

function strings(file: string, value: unknown, name: string, least: number): string[] {
  if (!Array.isArray(value) || value.length < least || value.some((v) => typeof v !== 'string' || !v.trim())) {
    throw new ContentError(file, `${name} needs at least ${least} entries of text`);
  }
  return value as string[];
}

export function checkQuestions(file: string, value: unknown, name: string): Question[] {
  if (!Array.isArray(value)) throw new ContentError(file, `${name} is not a list`);
  return value.map((entry, i) => {
    const q = entry as Partial<Question>;
    const where = `${name} ${i + 1}`;
    need(file, q.q, `${where} question`);
    need(file, q.why, `${where} explanation`);
    const options = strings(file, q.options, `${where} options`, 3);
    if (new Set(options).size !== options.length) throw new ContentError(file, `${where} repeats an option`);
    if (!Number.isInteger(q.answer) || q.answer! < 0 || q.answer! >= options.length) {
      throw new ContentError(file, `${where} answer is not one of its options`);
    }
    return { q: q.q, options, answer: q.answer!, why: q.why };
  });
}

export function splitFrontmatter(file: string, text: string): { data: Record<string, unknown>; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(text);
  if (!match) throw new ContentError(file, 'missing frontmatter');
  return { data: parseYaml(match[1]!) as Record<string, unknown>, body: match[2]! };
}

export function compileChapter(file: string, courseId: string): CompiledChapter {
  const name = file.split('/').pop()!;
  const parts = /^(\d{2})-([a-z0-9-]+)\.md$/.exec(name);
  if (!parts) throw new ContentError(file, 'name chapters like 03-planning.md');
  const number = Number(parts[1]);
  const { data, body } = splitFrontmatter(file, readFileSync(file, 'utf8'));
  need(file, data.title, 'title');
  need(file, data.summary, 'summary');
  let rendered: Rendered;
  try {
    rendered = renderMarkdown(body, number);
  } catch (error) {
    throw new ContentError(file, (error as Error).message);
  }
  const terms = data.terms as { term: string; definition: string }[] | undefined;
  if (!Array.isArray(terms) || terms.some((t) => !t?.term || !t?.definition)) throw new ContentError(file, 'terms need a term and a definition');
  const { html, sections, words, ...stats } = rendered;
  return {
    courseId,
    id: parts[2]!,
    number,
    title: String(data.title),
    summary: String(data.summary),
    objectives: strings(file, data.objectives, 'objectives', 1),
    html,
    sections,
    terms,
    quiz: checkQuestions(file, data.quiz, 'quiz'),
    sources: strings(file, data.sources, 'sources', 1),
    minutes: Math.max(1, Math.round(words / readingSpeed)),
    words,
    practiceMinutes: Number(data.practice ?? 0),
    stats,
  };
}

export type PlanStatus = 'published' | 'draft' | 'planned';

export interface PlanEntry {
  school: string;
  id: string;
  title: string;
  level: 1 | 2 | 3;
  status: PlanStatus;
  after?: string[];
  covers?: string[];
}

/** The curriculum plan, flattened to one list. */
export function readCurriculum(contentDir: string): PlanEntry[] {
  const schools = parseYaml(readFileSync(join(contentDir, 'curriculum.yaml'), 'utf8')) as Record<string, Omit<PlanEntry, 'school'>[]>;
  return Object.entries(schools).flatMap(([school, entries]) => entries.map((entry) => ({ ...entry, school })));
}

/** Folders of written courses. Without drafts, only the ones the plan marks as published. */
export function courseDirs(contentDir: string, { drafts = true } = {}): string[] {
  const root = join(contentDir, 'courses');
  if (!existsSync(root)) return [];
  const published = drafts ? undefined : new Set(readCurriculum(contentDir).filter((e) => e.status === 'published').map((e) => e.id));
  return readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(root, e.name, 'course.yaml')) && (!published || published.has(e.name)))
    .map((e) => join(root, e.name))
    .sort();
}

export function chapterFiles(dir: string): string[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => join(dir, f));
}

export function compileCourse(dir: string): CompiledCourse {
  const file = join(dir, 'course.yaml');
  const meta = parseYaml(readFileSync(file, 'utf8')) as Record<string, unknown>;
  const id = dir.split('/').pop()!;
  for (const key of ['code', 'title', 'school', 'discipline', 'level', 'summary', 'motif']) need(file, meta[key], key);
  if (!['Introductory', 'Intermediate', 'Advanced'].includes(String(meta.level))) throw new ContentError(file, 'unknown level');

  const chapters = chapterFiles(dir).map((f) => compileChapter(f, id));
  chapters.forEach((chapter, i) => {
    if (chapter.number !== i + 1) throw new ContentError(file, `chapter numbers must run 1, 2, 3: found ${chapter.number} at position ${i + 1}`);
  });
  if (new Set(chapters.map((c) => c.id)).size !== chapters.length) throw new ContentError(file, 'two chapters share a name');

  const sources = (meta.sources ?? []) as Source[];
  for (const source of sources) {
    for (const key of ['id', 'title', 'by', 'url', 'licence', 'use', 'accessed'] as const) need(file, source[key], `source ${key}`);
    if (!/^https:\/\//.test(source.url)) throw new ContentError(file, `source address must be https: ${source.url}`);
    if (source.use !== 'consulted' && source.use !== 'adapted') throw new ContentError(file, `source use must be consulted or adapted: ${source.id}`);
  }
  const known = new Set(sources.map((s) => s.id));
  for (const chapter of chapters) {
    for (const ref of chapter.sources) if (!known.has(ref)) throw new ContentError(file, `chapter ${chapter.number} cites an unlisted source: ${ref}`);
  }
  const resources = (meta.resources ?? []) as Resource[];
  for (const resource of resources) {
    for (const key of ['title', 'url', 'by', 'kind', 'note'] as const) need(file, resource[key], `resource ${key}`);
    if (!resourceKinds.includes(resource.kind)) throw new ContentError(file, `unknown resource kind: ${resource.kind}`);
  }

  const project = meta.project as Partial<Project> & { brief?: string };
  need(file, project?.title, 'project title');
  need(file, project.brief, 'project brief');
  const rubric = project.rubric ?? [];
  const weight = rubric.reduce((n, r) => n + r.weight, 0);
  if (weight !== 100) throw new ContentError(file, `rubric weights add up to ${weight}, not 100`);

  const words = chapters.reduce((n, c) => n + c.words, 0);
  const minutes = chapters.reduce((n, c) => n + c.minutes + c.practiceMinutes, 0) + Number(project.hours ?? 0) * 60;
  const hours = Math.round(minutes / 60);

  return {
    card: {
      id,
      code: String(meta.code),
      title: String(meta.title),
      school: String(meta.school),
      discipline: String(meta.discipline),
      level: meta.level as CourseCard['level'],
      summary: String(meta.summary),
      motif: String(meta.motif),
      hours,
      weeks: Math.max(4, Math.ceil(hours / 6)),
      chapterIds: chapters.map((c) => c.id),
      topics: chapters.map((c) => c.title),
    },
    detail: {
      id,
      description: strings(file, meta.description, 'description', 1),
      prerequisites: (meta.prerequisites ?? []) as string[],
      outcomes: strings(file, meta.outcomes, 'outcomes', 4),
      chapters: chapters.map((c) => ({
        id: c.id,
        number: c.number,
        title: c.title,
        summary: c.summary,
        lessons: c.sections.filter((s) => s.number).map((s) => s.title),
        minutes: c.minutes + c.practiceMinutes,
        questions: c.quiz.length,
      })),
      project: {
        title: project.title,
        briefHtml: renderMarkdown(project.brief, 0).html,
        deliverables: strings(file, project.deliverables, 'project deliverables', 2),
        rubric,
        hours: Number(project.hours ?? 0),
      },
      exam: checkQuestions(file, meta.exam, 'exam'),
      resources,
      sources,
      words,
    },
    chapters,
  };
}

export function compileLibrary(contentDir: string, options?: { drafts?: boolean }): CompiledCourse[] {
  return courseDirs(contentDir, options).map(compileCourse);
}
