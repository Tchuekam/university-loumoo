/**
 * Reports on written courses against the publishing bar in tests/content.test.ts,
 * and on weak spots the tests do not catch (repeated sentences, explanations that
 * point at an option by position).
 *
 *   npm run content:check -- <course-id> [<course-id> ...]
 *
 * Exits with 1 when a course falls short of the bar.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Question } from '../../src/data/library-types.ts';
import { chapterFiles, compileCourse, splitFrontmatter, type CompiledChapter } from './library.ts';

const content = fileURLToPath(new URL('../../content', import.meta.url));
const placeholder = /\b(TODO|TBD|FIXME|lorem ipsum|coming soon|to be written|as an AI(?: language)? model|I am an AI)\b/i;
const positional = /\b(first|second|third|fourth|last) (option|answer|choice)s?\b|\b(option|answer) [A-D1-4]\b/i;
/** Word sequences of this length that turn up in more than one sentence are reported. */
const phraseLength = 8;

const repeated = (values: string[]) => [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];

function chapterShortfalls(chapter: CompiledChapter): string[] {
  const headings = new Set(chapter.sections.map((s) => s.title));
  const lessons = chapter.sections.filter((s) => s.number).length;
  return [
    chapter.words < 2000 && 'fewer than 2000 words',
    chapter.objectives.length < 3 && 'fewer than 3 objectives',
    lessons < 4 && 'fewer than 4 lessons',
    chapter.stats.diagrams + chapter.stats.tables < 2 && 'fewer than 2 diagrams and tables',
    chapter.stats.cases < 1 && 'no case study',
    chapter.terms.length < 6 && 'fewer than 6 key terms',
    chapter.quiz.length < 5 && 'fewer than 5 questions',
    !headings.has('Exercises') && 'no Exercises',
    !headings.has('Summary') && 'no Summary',
  ].filter((s): s is string => Boolean(s));
}

/** Sentences and longer phrases used more than once, which usually means filler. */
function repeats(files: string[]): string[] {
  const sentences = new Map<string, string[]>();
  const phrases = new Map<string, Set<string>>();
  for (const file of files) {
    const { body } = splitFrontmatter(file, readFileSync(file, 'utf8'));
    const name = file.split('/').pop()!.slice(0, 2);
    for (const sentence of body.replace(/```[\s\S]*?```/g, ' ').split(/(?<=[.?!])\s+|\n+/)) {
      const words = sentence.toLowerCase().match(/[a-z']+/g) ?? [];
      if (words.length >= phraseLength) {
        const whole = words.join(' ');
        sentences.set(whole, [...(sentences.get(whole) ?? []), name]);
      }
      for (let i = 0; i + phraseLength <= words.length; i += 1) {
        const phrase = words.slice(i, i + phraseLength).join(' ');
        phrases.set(phrase, (phrases.get(phrase) ?? new Set()).add(`${name}:${sentence.trim().slice(0, 40)}`));
      }
    }
  }
  const found = [...sentences]
    .filter(([, where]) => where.length > 1)
    .map(([sentence, where]) => `sentence repeated in ${where.join(', ')}: ${sentence.slice(0, 90)}`);
  const reported: string[] = [];
  for (const [phrase, where] of [...phrases].sort(([a], [b]) => a.localeCompare(b))) {
    const tail = phrase.split(' ').slice(1).join(' ');
    if (where.size < 2 || reported.some((other) => other.split(' ').slice(0, -1).join(' ') === tail)) continue;
    reported.push(phrase);
    found.push(`phrase in ${[...where].map((w) => w.slice(0, 2)).sort().join(', ')}: ${phrase}`);
  }
  return found;
}

const ids = process.argv.slice(2);
if (!ids.length) {
  console.error('Name at least one course, for example: npm run content:check -- ai-agents');
  process.exit(2);
}

let failures = 0;
for (const id of ids) {
  const dir = join(content, 'courses', id);
  const { detail, chapters } = compileCourse(dir);
  const short: string[] = [];
  console.log(`\n${id}`);
  for (const c of chapters) {
    const gaps = chapterShortfalls(c);
    short.push(...gaps.map((g) => `chapter ${c.number}: ${g}`));
    const lessons = c.sections.filter((s) => s.number).length;
    console.log(
      `  ${String(c.number).padStart(2)} ${c.id.padEnd(40)} ${String(c.words).padStart(5)} words, ${lessons} lessons, ` +
        `${c.stats.diagrams} diagrams, ${c.stats.tables} tables, ${c.terms.length} terms, ${c.quiz.length} questions`,
    );
  }
  console.log(`  ${chapters.length} chapters, ${chapters.reduce((n, c) => n + c.words, 0)} words, ${detail.sources.length} sources`);

  if (chapters.length < 10) short.push('fewer than 10 chapters');
  if (detail.outcomes.length < 5) short.push('fewer than 5 outcomes');
  if (detail.exam.length < 15) short.push('fewer than 15 exam questions');
  if (detail.resources.length < 4) short.push('fewer than 4 resources');
  if (!detail.resources.some((r) => r.kind === 'Video')) short.push('no video among the resources');
  if (detail.sources.length < 3) short.push('fewer than 3 sources');

  const cited = new Set(chapters.flatMap((c) => c.sources));
  const uncited = detail.sources.filter((s) => !cited.has(s.id)).map((s) => s.id);
  if (uncited.length) short.push(`sources no chapter cites: ${uncited.join(', ')}`);
  const doubled = repeated(detail.sources.map((s) => s.id));
  if (doubled.length) short.push(`source ids listed twice: ${doubled.join(', ')}`);

  const quizzes = chapters.flatMap((c) => c.quiz);
  const questionSets: [string, Question[]][] = [
    ['chapter quizzes', quizzes],
    ['final exam', detail.exam],
  ];
  for (const [label, questions] of questionSets) {
    const counts = [0, 1, 2, 3].map((position) => questions.filter((q) => q.answer === position).length);
    console.log(`  ${label}: correct answers by position ${counts.join(' / ')}`);
    if (Math.max(...counts) / questions.length > 0.4) short.push(`${label}: correct answers favour one position`);
  }
  const asked = repeated([...quizzes, ...detail.exam].map((q) => q.q));
  if (asked.length) short.push(`questions asked twice: ${asked.join(' | ')}`);

  for (const file of [join(dir, 'course.yaml'), ...chapterFiles(dir)]) {
    const found = placeholder.exec(readFileSync(file, 'utf8'));
    if (found) short.push(`placeholder text "${found[0]}" in ${file.split('/').pop()}`);
  }

  const warnings = [
    ...[...quizzes, ...detail.exam].filter((q) => positional.test(q.why)).map((q) => `explanation names an option by position: ${q.q}`),
    ...repeats(chapterFiles(dir)),
  ];
  for (const warning of warnings) console.log(`  look: ${warning}`);
  for (const gap of short) console.log(`  SHORT: ${gap}`);
  console.log(short.length ? `  not ready to publish (${short.length})` : '  meets the bar');
  failures += short.length;
}
process.exit(failures ? 1 : 0);
