/**
 * Moves correct answers so their positions are evenly spread within one course.
 * The app shows options in the order written, so a favoured position would let a
 * student guess.
 *
 *   node tools/content/balance-answers.ts <course-id>
 *
 * Only one-line options are handled. Lists of numbers keep their order, and
 * "None of these" style options stay last. Every file is re-read after the change
 * to confirm that each question kept its options and its correct answer.
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import type { Question } from '../../src/data/library-types.ts';
import { chapterFiles, splitFrontmatter } from './library.ts';

const fixedLast = /^(none\b|it cannot|all of|neither|nothing can)/i;
const numeric = /^["']?(about |at least )?[\d$]/i;

type Kind = 'quiz' | 'exam';

interface Block {
  question: number;
  options: number[];
  answerLine: number;
}

function blocks(file: string, lines: string[]): Block[] {
  const found: Block[] = [];
  let question = -1;
  for (let i = 0; i < lines.length; i += 1) {
    if (/^\s*- q:/.test(lines[i]!)) question = i;
    if (!/^\s*options:\s*$/.test(lines[i]!)) continue;
    let j = i + 1;
    const options: number[] = [];
    while (j < lines.length && /^\s+- /.test(lines[j]!)) options.push(j++);
    if (!/^\s*answer:\s*\d+\s*$/.test(lines[j]?.trimEnd() ?? '')) throw new Error(`${file}: unexpected shape near line ${i + 1}`);
    found.push({ question, options, answerLine: j });
    i = j;
  }
  return found;
}

function meaning(file: string, text: string, kind: Kind): string {
  const data = (file.endsWith('.md') ? splitFrontmatter(file, text).data : parse(text)) as Record<Kind, Question[]>;
  return JSON.stringify(data[kind].map((q) => [...q.options.map(String).sort(), String(q.options[q.answer])]));
}

const id = process.argv[2];
if (!id) {
  console.error('Name a course, for example: node tools/content/balance-answers.ts ai-agents');
  process.exit(2);
}
const dir = join(fileURLToPath(new URL('../../content/courses', import.meta.url)), id);
const files = [...chapterFiles(dir), join(dir, 'course.yaml')];

const counts: Record<Kind, number[]> = { quiz: [], exam: [] };
const count = (kind: Kind, position: number) => (counts[kind][position] = (counts[kind][position] ?? 0) + 1);
const plan: (Block & { seed: string; file: string; kind: Kind; answer: number; pinned: boolean })[] = [];

for (const file of files) {
  const kind: Kind = file.endsWith('course.yaml') ? 'exam' : 'quiz';
  const lines = readFileSync(file, 'utf8').split(/(?<=\n)/);
  for (const block of blocks(file, lines)) {
    const texts = block.options.map((n) => lines[n]!.replace(/^\s+- /, '').replace(/\n$/, ''));
    const answer = Number(lines[block.answerLine]!.split(':')[1]);
    const pinned = fixedLast.test(texts[texts.length - 1]!.replace(/^["']+|["']+$/g, ''));
    const movable = !texts.every((t) => numeric.test(t)) && !(pinned && answer === texts.length - 1);
    if (movable) {
      const seed = createHash('sha256').update(lines[block.question]!).digest('hex');
      plan.push({ ...block, seed, file, kind, answer, pinned });
    } else {
      count(kind, answer);
    }
  }
}

// Hash order, so the resulting positions follow no pattern a student could learn.
plan.sort((a, b) => a.seed.localeCompare(b.seed) || a.file.localeCompare(b.file));
const edits = new Map<string, { options: number[]; answerLine: number; answer: number; target: number }[]>();
for (const item of plan) {
  const allowed = [...Array(item.pinned ? item.options.length - 1 : item.options.length).keys()];
  const low = Math.min(...allowed.map((p) => counts[item.kind][p] ?? 0));
  const choices = allowed.filter((p) => (counts[item.kind][p] ?? 0) === low);
  const target = choices[parseInt(item.seed.slice(-6), 16) % choices.length]!;
  count(item.kind, target);
  edits.set(item.file, [...(edits.get(item.file) ?? []), { ...item, target }]);
}

for (const [file, changes] of edits) {
  const raw = readFileSync(file, 'utf8');
  const kind: Kind = file.endsWith('course.yaml') ? 'exam' : 'quiz';
  const lines = raw.split(/(?<=\n)/);
  for (const { options, answerLine, answer, target } of changes) {
    const a = options[answer]!;
    const b = options[target]!;
    [lines[a], lines[b]] = [lines[b]!, lines[a]!];
    lines[answerLine] = lines[answerLine]!.replace(/\d+/, String(target));
  }
  const next = lines.join('');
  if (next === raw) continue;
  if (meaning(file, raw, kind) !== meaning(file, next, kind)) throw new Error(`${file}: a question changed meaning; nothing written for it`);
  writeFileSync(file, next);
}

for (const kind of ['quiz', 'exam'] as const) console.log(kind, 'correct answers by position:', counts[kind].join(' / '));
