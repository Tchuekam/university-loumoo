/**
 * Vite plugin: content/ is the source of truth, compiled on import.
 *   virtual:library          → the course cards
 *   content/.../course.yaml  → a course's syllabus, project, exam and sources
 *   content/.../NN-name.md   → one chapter, loaded only when it is opened
 */
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { chapterFiles, compileChapter, compileCourse, compileLibrary, courseDirs } from './library.ts';

const virtual = '\0virtual:library';

const asModule = (value: unknown) => ({ code: `export default ${JSON.stringify(value)};`, moduleType: 'js' as const, map: null });

/** Only published courses reach students; `drafts` shows unfinished ones for review. */
export function loumooContent(contentDir: string, { drafts = false }: { drafts?: boolean } = {}): Plugin {
  const coursesDir = join(contentDir, 'courses') + '/';
  return {
    name: 'loumoo-content',
    resolveId(id) {
      return id === 'virtual:library' ? virtual : undefined;
    },
    load(id) {
      if (id === virtual) {
        this.addWatchFile(join(contentDir, 'curriculum.yaml'));
        for (const dir of courseDirs(contentDir)) {
          this.addWatchFile(join(dir, 'course.yaml'));
          for (const file of chapterFiles(dir)) this.addWatchFile(file);
        }
        return asModule(compileLibrary(contentDir, { drafts }).map((c) => c.card));
      }
      const file = id.split('?')[0]!;
      if (!file.startsWith(coursesDir)) return undefined;
      const [course, name] = file.slice(coursesDir.length).split('/') as [string, string];
      // An unpublished course is not listed, so its text is not shipped either.
      if (!courseDirs(contentDir, { drafts }).includes(join(coursesDir, course))) return asModule(null);
      if (name === 'course.yaml') return asModule(compileCourse(join(coursesDir, course)).detail);
      if (name.endsWith('.md')) {
        const { practiceMinutes: _practice, stats: _stats, ...chapter } = compileChapter(file, course);
        return asModule(chapter);
      }
      return undefined;
    },
  };
}
