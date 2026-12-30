import { Check } from '@phosphor-icons/react';
import { Link, Navigate, useParams } from 'react-router';
import { NotFound } from '../../app/ErrorPage';
import { Button, ButtonLink } from '../../components/Button';
import { BackButton, ProgressBar } from '../../components/ui';
import { getCourse, itemPath } from '../../data/catalog';
import { courseProgress } from '../../data/selectors';
import { actions, useStore } from '../../data/store';
import type { Lesson, StudioCourse } from '../../data/types';
import { useDocumentTitle } from '../../lib/hooks';
import styles from './LessonPage.module.css';

export function LessonPage() {
  const { courseId, lessonId } = useParams();
  const found = getCourse(courseId);
  const course = found?.format === 'library' ? undefined : found;
  const lesson = course?.modules.flatMap((m) => m.lessons).find((l) => l.id === lessonId);
  const signedIn = useStore((s) => s.signedIn);
  const enrolled = useStore((s) => s.enrolled);

  if (!course || !lesson) return <NotFound />;
  if (!signedIn || !enrolled.includes(course.id)) return <Navigate to={itemPath(course)} replace />;
  return <Reader key={lesson.id} course={course} lesson={lesson} />;
}

function Reader({ course, lesson }: { course: StudioCourse; lesson: Lesson }) {
  useDocumentTitle(lesson.title);
  const completed = useStore((s) => s.completed)[course.id];
  const progress = courseProgress(course, completed);
  const all = course.modules.flatMap((m) => m.lessons);
  const index = all.findIndex((l) => l.id === lesson.id);
  const moduleIndex = course.modules.findIndex((m) => m.lessons.some((l) => l.id === lesson.id));
  const previous = all[index - 1];
  const following = all[index + 1];
  const isDone = completed?.includes(lesson.id) ?? false;
  const path = (id: string) => `/my/courses/${course.id}/lessons/${id}`;

  return (
    <article className={styles.reader}>
      <header className={styles.top}>
        <BackButton fallback={`/my/courses/${course.id}`} />
        <div className={styles.where}>
          <p className="meta">
            {course.title} · Lesson {index + 1} of {all.length}
          </p>
          <ProgressBar value={progress.percent} label="Course progress" />
        </div>
      </header>

      <div className={styles.body}>
        <p className="overline">
          Module {moduleIndex + 1} · {course.modules[moduleIndex]!.title}
        </p>
        <h1 className="display-l">{lesson.title}</h1>
        <p className="meta">{lesson.minutes} min lesson</p>

        <p className={styles.idea}>{lesson.idea}</p>

        <h2 className="title">Key points</h2>
        <ol className={styles.points}>
          {lesson.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ol>

        <aside className={styles.practice}>
          <h2 className="title">Try it</h2>
          <p>{lesson.practice}</p>
        </aside>

        <nav className={styles.pager} aria-label="Lessons">
          {previous ? (
            <Link to={path(previous.id)} replace viewTransition>
              <span className="meta">Previous</span>
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {following && (
            <Link to={path(following.id)} replace viewTransition className={styles.forward}>
              <span className="meta">Next</span>
              {following.title}
            </Link>
          )}
        </nav>
      </div>

      <div className={styles.actionBar}>
        {!isDone ? (
          <Button block icon={<Check size={20} weight="bold" aria-hidden />} onClick={() => actions.completeLesson(course.id, lesson.id)}>
            Mark as complete
          </Button>
        ) : following ? (
          <ButtonLink to={path(following.id)} replace block>
            Completed. Next lesson
          </ButtonLink>
        ) : (
          <ButtonLink to={`/my/courses/${course.id}`} replace block>
            Completed. Back to course
          </ButtonLink>
        )}
      </div>
    </article>
  );
}
