/**
 * Shapes of the compiled curriculum. The source is Markdown and YAML in content/,
 * compiled at build time by tools/content. Types only: no runtime code here.
 */

export interface Question {
  q: string;
  options: string[];
  /** Index into options. */
  answer: number;
  why: string;
}

/** What every screen needs to list a course. Kept small: it ships in the first bundle. */
export interface CourseCard {
  id: string;
  code: string;
  title: string;
  school: string;
  discipline: string;
  level: 'Introductory' | 'Intermediate' | 'Advanced';
  summary: string;
  /** Cover artwork, drawn by CourseCover. */
  motif: string;
  /** Reading, practice and project time, rounded. */
  hours: number;
  weeks: number;
  chapterIds: string[];
  /** Chapter titles, so search can find a course by what it teaches. */
  topics: string[];
}

export interface ChapterMeta {
  id: string;
  number: number;
  title: string;
  summary: string;
  lessons: string[];
  minutes: number;
  questions: number;
}

export interface Source {
  id: string;
  title: string;
  by: string;
  url: string;
  licence: string;
  /** "consulted": used to check facts and coverage. "adapted": material reworked under its licence. */
  use: 'consulted' | 'adapted';
  accessed: string;
}

export interface Resource {
  title: string;
  url: string;
  by: string;
  kind: 'Book' | 'Course' | 'Practice' | 'Reading' | 'Reference' | 'Video';
  note: string;
}

export interface Project {
  title: string;
  briefHtml: string;
  deliverables: string[];
  rubric: { criterion: string; weight: number; excellent: string }[];
  hours: number;
}

export interface CourseDetail {
  id: string;
  description: string[];
  prerequisites: string[];
  outcomes: string[];
  chapters: ChapterMeta[];
  project: Project;
  exam: Question[];
  resources: Resource[];
  sources: Source[];
  words: number;
}

export interface Section {
  id: string;
  title: string;
  /** "3.2" for lessons; absent for Exercises and Summary. */
  number?: string;
}

export interface Chapter {
  courseId: string;
  id: string;
  number: number;
  title: string;
  summary: string;
  objectives: string[];
  html: string;
  sections: Section[];
  terms: { term: string; definition: string }[];
  quiz: Question[];
  sources: string[];
  minutes: number;
  words: number;
}
