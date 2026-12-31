import { Check, List } from '@phosphor-icons/react';
import { Suspense, use, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { NotFound } from '../../app/ErrorPage';
import { Button, ButtonLink } from '../../components/Button';
import { Sheet } from '../../components/Sheet';
import { BackButton, ProgressBar } from '../../components/ui';
import { getCourse, itemPath } from '../../data/catalog';
import { loadChapter, loadCourseDetail } from '../../data/library';
import { courseProgress } from '../../data/selectors';
import { actions, useStore } from '../../data/store';
import type { LibraryCourse } from '../../data/types';
import { useDocumentTitle } from '../../lib/hooks';
import '../../design/chapter.css';
import styles from './ChapterPage.module.css';
import { hoursLabel, rich, SourceList } from './parts';
import { Quiz } from './Quiz';

export function ChapterPage() {
  const { courseId, chapterId } = useParams();
  const course = getCourse(courseId);
  const signedIn = useStore((s) => s.signedIn);
  const enrolled = useStore((s) => s.enrolled);

  if (course?.format !== 'library' || !chapterId || !course.chapterIds.includes(chapterId)) return <NotFound />;
  if (!signedIn || !enrolled.includes(course.id)) return <Navigate to={itemPath(course)} replace />;
  return (
    <Suspense key={chapterId} fallback={<Loading />}>
      <Reader course={course} chapterId={chapterId} />
    </Suspense>
  );
}

function Loading() {
  return (
    <div className={styles.loading} role="status" aria-label="Loading the chapter">
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'reduced';

function jump(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
  target.focus({ preventScroll: true });
}

function Reader({ course, chapterId }: { course: LibraryCourse; chapterId: string }) {
  const chapter = use(loadChapter(course.id, chapterId));
  useDocumentTitle(chapter.title);
  const completed = useStore((s) => s.completed)[course.id];
  const progress = courseProgress(course, completed);
  const index = course.chapterIds.indexOf(chapterId);
  const previous = course.chapterIds[index - 1];
  const following = course.chapterIds[index + 1];
  const isDone = completed?.includes(chapterId) ?? false;
  const path = (id: string) => `/my/courses/${course.id}/chapters/${id}`;
  const [contents, setContents] = useState(false);
  const contentsList = [
    ...chapter.sections.map((s) => ({ id: s.id, label: s.title, number: s.number })),
    { id: 'key-terms', label: 'Key terms', number: undefined },
    { id: 'knowledge-check', label: 'Knowledge check', number: undefined },
  ];

  const items = (onPick: (id: string) => void) => (
    <ol className={styles.tocList}>
      {contentsList.map((s) => (
        <li key={s.id}>
          <button type="button" onClick={() => onPick(s.id)}>
            <span>{s.number ?? ''}</span>
            {rich(s.label)}
          </button>
        </li>
      ))}
    </ol>
  );

  return (
    <article className={styles.reader}>
      <header className={styles.top}>
        <BackButton fallback={`/my/courses/${course.id}`} />
        <div className={styles.where}>
          <p className="meta">
            Chapter {index + 1} of {course.chapterIds.length} · {course.title}
          </p>
          <ProgressBar value={progress.percent} label="Course progress" />
        </div>
        <button type="button" className={styles.contentsButton} onClick={() => setContents(true)} aria-label="Contents of this chapter">
          <List size={22} aria-hidden />
        </button>
      </header>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="In this chapter">
          <p className="overline">In this chapter</p>
          {items(jump)}
        </nav>

        <div className={styles.body}>
          <p className="overline">Chapter {chapter.number}</p>
          <h1 className="display-l">{chapter.title}</h1>
          <p className="meta">
            {hoursLabel(chapter.minutes)} read · {chapter.sections.filter((s) => s.number).length} lessons · {chapter.words.toLocaleString('en-US')} words
          </p>
          <p className={styles.summary}>{rich(chapter.summary)}</p>

          <section className={styles.objectives} aria-labelledby="objectives-title">
            <h2 id="objectives-title" className="title">
              By the end of this chapter you can
            </h2>
            <ul>
              {chapter.objectives.map((o) => (
                <li key={o}>
                  <Check size={17} weight="bold" aria-hidden />
                  <span>{rich(o)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Built from our own Markdown at compile time: see tools/content. */}
          <div className="chapter" dangerouslySetInnerHTML={{ __html: chapter.html }} />

          <section className={styles.terms} aria-labelledby="key-terms">
            <h2 id="key-terms" tabIndex={-1} className={styles.h2}>
              Key terms
            </h2>
            <dl>
              {chapter.terms.map((t) => (
                <div key={t.term}>
                  <dt>{rich(t.term)}</dt>
                  <dd>{rich(t.definition)}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={styles.check} aria-labelledby="knowledge-check">
            <h2 id="knowledge-check" tabIndex={-1} className={styles.h2}>
              Knowledge check
            </h2>
            <Quiz questions={chapter.quiz} storeKey={`${course.id}/${chapter.id}`} />
          </section>

          <section className={styles.sources} aria-labelledby="chapter-sources">
            <h2 id="chapter-sources" className="title">
              Sources for this chapter
            </h2>
            <ChapterSources courseId={course.id} ids={chapter.sources} />
          </section>

          <nav className={styles.pager} aria-label="Chapters">
            {previous ? (
              <Link to={path(previous)} viewTransition>
                <span className="meta">Previous</span>
                {course.topics[index - 1]}
              </Link>
            ) : (
              <span />
            )}
            {following && (
              <Link to={path(following)} viewTransition className={styles.forward}>
                <span className="meta">Next</span>
                {course.topics[index + 1]}
              </Link>
            )}
          </nav>
        </div>
      </div>

      <div className={styles.actionBar}>
        {!isDone ? (
          <Button block icon={<Check size={20} weight="bold" aria-hidden />} onClick={() => actions.completeLesson(course.id, chapterId)}>
            Mark chapter complete
          </Button>
        ) : following ? (
          <ButtonLink to={path(following)} block>
            Completed. Next chapter
          </ButtonLink>
        ) : (
          <ButtonLink to={`/my/courses/${course.id}/assessment`} block>
            Completed. Take the final assessment
          </ButtonLink>
        )}
      </div>

      <Sheet open={contents} onClose={() => setContents(false)} title="In this chapter">
        {items((id) => {
          setContents(false);
          // Scroll once the sheet has closed and handed focus back.
          requestAnimationFrame(() => requestAnimationFrame(() => jump(id)));
        })}
      </Sheet>
    </article>
  );
}

function ChapterSources({ courseId, ids }: { courseId: string; ids: string[] }) {
  return (
    <Suspense fallback={<p className="meta">Loading sources</p>}>
      <Cited courseId={courseId} ids={ids} />
    </Suspense>
  );
}

function Cited({ courseId, ids }: { courseId: string; ids: string[] }) {
  const detail = use(loadCourseDetail(courseId));
  return <SourceList sources={detail.sources.filter((s) => ids.includes(s.id))} />;
}
