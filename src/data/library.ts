/**
 * Syllabuses and chapters are fetched when a course is opened, so the first
 * screen only carries the course cards.
 */
import type { Chapter, CourseDetail } from './library-types';

const details = import.meta.glob<CourseDetail>('/content/courses/*/course.yaml', { import: 'default' });
const chapters = import.meta.glob<Chapter>('/content/courses/*/*.md', { import: 'default' });

/** One promise per file, so React can suspend on it without refetching. */
const cache = new Map<string, Promise<unknown>>();

function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  let found = cache.get(key) as Promise<T> | undefined;
  if (!found) {
    found = load();
    cache.set(key, found);
    // A failed download can be tried again.
    found.catch(() => cache.delete(key));
  }
  return found;
}

export function loadCourseDetail(courseId: string): Promise<CourseDetail> {
  const load = details[`/content/courses/${courseId}/course.yaml`];
  return load ? cached(courseId, load) : Promise.reject(new Error(`No syllabus for ${courseId}`));
}

export function loadChapter(courseId: string, chapterId: string): Promise<Chapter> {
  const prefix = `/content/courses/${courseId}/`;
  const path = Object.keys(chapters).find((p) => p.startsWith(prefix) && p.slice(prefix.length).replace(/^\d+-/, '') === `${chapterId}.md`);
  return path ? cached(path, chapters[path]!) : Promise.reject(new Error(`No chapter ${chapterId} in ${courseId}`));
}
