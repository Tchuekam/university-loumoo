/**
 * Domain model. The UI only depends on these shapes, so the sample data in
 * catalog.ts / student.ts can be replaced by an API without touching screens.
 */
import type { ImageId } from './images.gen';
import type { CourseCard } from './library-types';

export type SchoolId =
  | 'computing'
  | 'software'
  | 'infrastructure'
  | 'business'
  | 'sales'
  | 'marketing'
  | 'media'
  | 'design'
  | 'finance'
  | 'leadership'
  | 'health'
  | 'engineering'
  | 'law';

export type Kind = 'program' | 'course' | 'event' | 'story' | 'opportunity' | 'school';

interface ItemBase {
  /** Unique across the whole catalogue; also the URL slug. */
  id: string;
  title: string;
  summary: string;
  image?: ImageId;
  school?: SchoolId;
}

export interface Program extends ItemBase {
  kind: 'program';
  image: ImageId;
  school: SchoolId;
  award: string;
  years: number;
  mode: string;
  body: string[];
  highlights: string[];
  careers: string[];
  courseIds: string[];
}

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  idea: string;
  points: string[];
  practice: string;
}

export interface Module {
  title: string;
  lessons: Lesson[];
}

export interface Material {
  id: string;
  title: string;
  kind: 'Reading list' | 'Notes' | 'Worksheet' | 'Guide';
  content: string;
}

interface CourseBase extends ItemBase {
  kind: 'course';
  school: SchoolId;
  code: string;
  weeks: number;
  level: 'Introductory' | 'Intermediate' | 'Advanced';
}

/** A timetabled course with classes, an instructor and short lessons. */
export interface StudioCourse extends CourseBase {
  format?: undefined;
  image: ImageId;
  hoursPerWeek: number;
  credits: number;
  instructor: string;
  outcomes: string[];
  modules: Module[];
  materials: Material[];
}

/** A self-paced course of long chapters, compiled from content/. */
export interface LibraryCourse extends CourseBase, Omit<CourseCard, 'school' | 'level' | 'weeks' | 'code' | 'title' | 'summary' | 'id'> {
  format: 'library';
}

export type Course = StudioCourse | LibraryCourse;

export interface EventItem extends ItemBase {
  kind: 'event';
  image: ImageId;
  /** Days from today: sample events always stay in the future. */
  inDays: number;
  start: string;
  end: string;
  place: string;
  body: string[];
}

export interface Story extends ItemBase {
  kind: 'story';
  image: ImageId;
  category: string;
  minutes: number;
  body: string[];
}

export interface Opportunity extends ItemBase {
  kind: 'opportunity';
  type: 'Scholarship' | 'Exchange' | 'Assistantship';
  value: string;
  deadlineInDays: number;
  eligibility: string;
  body: string[];
}

export interface School extends ItemBase {
  kind: 'school';
  id: SchoolId;
  /** Schools without a photograph are drawn (see Art). */
  image?: ImageId;
  short: string;
  body: string[];
}

export type CatalogItem = Program | Course | EventItem | Story | Opportunity | School;

/* Student records --------------------------------------------------------- */

export interface Student {
  name: string;
  firstName: string;
  studentId: string;
  email: string;
  programId: string;
  year: number;
  advisor: string;
  expectedGraduation: string;
  cardValidUntil: string;
}

export interface ClassSlot {
  courseId: string;
  /** 1 = Monday … 5 = Friday */
  weekday: 1 | 2 | 3 | 4 | 5;
  start: string;
  end: string;
  room: string;
  type: 'Lecture' | 'Lab' | 'Studio' | 'Seminar';
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  /** Days from today; negative values are already past. */
  dueInDays: number;
  brief: string;
  deliverables: string[];
  points: number;
  grade?: { score: string; feedback: string };
}

export interface TermRecord {
  term: string;
  courses: { code: string; title: string; credits: number; grade: Grade }[];
}

export type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'D' | 'F';

export interface Certificate {
  id: string;
  title: string;
  kind: 'Honor' | 'Course' | 'Achievement';
  issued: string;
  description: string;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  from: string;
  daysAgo: number;
}
