/** Pieces shared by the course page, workspace, reader and assessment. */
import { ArrowUpRight, CaretDown } from '@phosphor-icons/react';
import { Fragment, type ReactNode } from 'react';
import type { ChapterMeta, Resource, Source } from '../../data/library-types';
import styles from './learn.module.css';

/** Text from course files may mark `code`; nothing else is interpreted. */
export function rich(text: string): ReactNode {
  return text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>));
}

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function hoursLabel(minutes: number): string {
  return minutes < 90 ? `${minutes} min` : `${Math.round(minutes / 60)} h`;
}

export function Syllabus({ chapters }: { chapters: ChapterMeta[] }) {
  return (
    <ol className={styles.syllabus}>
      {chapters.map((chapter) => (
        <li key={chapter.id}>
          <details>
            <summary>
              <span className={styles.number}>{String(chapter.number).padStart(2, '0')}</span>
              <span className={styles.syllabusText}>
                <b>{chapter.title}</b>
                <span className="meta">
                  {plural(chapter.lessons.length, 'lesson')} · {hoursLabel(chapter.minutes)}
                </span>
              </span>
              <CaretDown size={16} weight="bold" aria-hidden className={styles.caret} />
            </summary>
            <div className={styles.syllabusBody}>
              <p className="secondary">{rich(chapter.summary)}</p>
              <ul>
                {chapter.lessons.map((lesson, i) => (
                  <li key={lesson}>
                    <span className="meta">
                      {chapter.number}.{i + 1}
                    </span>
                    {rich(lesson)}
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}

export function ResourceList({ resources }: { resources: Resource[] }) {
  return (
    <ul className={styles.links}>
      {resources.map((r) => (
        <li key={r.url}>
          <a href={r.url} target="_blank" rel="noopener noreferrer">
            <span className="overline">
              {r.kind} · {r.by}
            </span>
            <b>
              {r.title}
              <ArrowUpRight size={15} weight="bold" aria-hidden />
            </b>
            <span className="secondary">{r.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <ul className={styles.sources}>
      {sources.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            {s.title}
          </a>
          <span className="meta">
            {s.by} · {s.use === 'adapted' ? 'Adapted under ' : 'Consulted · '}
            {s.licence}
          </span>
        </li>
      ))}
    </ul>
  );
}
