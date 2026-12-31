import { Check } from '@phosphor-icons/react';
import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { NotFound } from '../../app/ErrorPage';
import { Button, ButtonLink } from '../../components/Button';
import { Photo } from '../../components/Photo';
import { Sheet } from '../../components/Sheet';
import { showToast } from '../../components/toast';
import { BackButton, ProgressBar, Row, RowList, SectionHeader } from '../../components/ui';
import { getCourse, itemPath } from '../../data/catalog';
import { formatWeekday, startOfDay, addDays } from '../../data/dates';
import { courseProgress } from '../../data/selectors';
import { actions, useStore } from '../../data/store';
import { assignments, classSlots } from '../../data/student';
import type { Course, StudioCourse } from '../../data/types';
import { useDocumentTitle, useNow } from '../../lib/hooks';
import { LibraryWorkspace } from '../learn/LibraryWorkspace';
import styles from './CoursePage.module.css';
import { AssignmentRow, AssignmentSheet } from './shared';
import { MaterialList } from './sheets';

export function CoursePage() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  return course ? <Enrolled key={course.id} course={course} /> : <NotFound />;
}

function Enrolled({ course }: { course: Course }) {
  const signedIn = useStore((s) => s.signedIn);
  const enrolled = useStore((s) => s.enrolled).includes(course.id);
  const [left, setLeft] = useState(false);
  if (left) return <Navigate to="/my" replace />;
  // Not a member: show the public course page instead.
  if (!signedIn || !enrolled) return <Navigate to={itemPath(course)} replace />;
  return course.format === 'library' ? (
    <LibraryWorkspace course={course} onLeft={() => setLeft(true)} />
  ) : (
    <Workspace course={course} onLeft={() => setLeft(true)} />
  );
}

/** Any Monday, used only to turn a weekday number into its name. */
const monday = startOfDay(new Date(2024, 0, 1));

function Workspace({ course, onLeft }: { course: StudioCourse; onLeft: () => void }) {
  useDocumentTitle(course.title);
  const now = useNow(60_000);
  const completed = useStore((s) => s.completed)[course.id];
  const progress = courseProgress(course, completed);
  const done = new Set(completed);
  const slots = classSlots.filter((s) => s.courseId === course.id);
  const work = assignments.filter((a) => a.courseId === course.id).sort((a, b) => b.dueInDays - a.dueInDays);
  const [assignmentId, setAssignmentId] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const first = course.modules[0]!.lessons[0]!;
  const lessonPath = (id: string) => `/my/courses/${course.id}/lessons/${id}`;

  return (
    <div className={styles.course}>
      <header className={styles.banner}>
        <Photo id={course.image} priority sizes="(min-width: 64rem) 72rem, 100vw" alt="" className={styles.bannerPhoto} />
        <BackButton fallback="/my" tone="overlay" className={styles.back} />
        <div className={styles.bannerText}>
          <p className={styles.code}>
            {course.code} · {course.instructor}
          </p>
          <h1 className="display-l">{course.title}</h1>
        </div>
      </header>

      <div className={`page ${styles.body}`}>
        <div className={styles.progress}>
          <p>
            <b>{progress.percent}%</b>
            <span className="secondary">
              {progress.done} of {progress.total} lessons complete
            </span>
          </p>
          <ProgressBar value={progress.percent} label="Course progress" />
          <ButtonLink to={lessonPath((progress.next ?? first).id)} block className={styles.continue}>
            {progress.next ? `${progress.done === 0 ? 'Start' : 'Continue'}: ${progress.next.title}` : 'Review the lessons'}
          </ButtonLink>
        </div>

        <section aria-labelledby="lessons-title">
          <SectionHeader id="lessons-title" title="Lessons" />
          {course.modules.map((module, index) => (
            <div key={module.title} className={styles.module}>
              <h3 className="overline">
                Module {index + 1} · {module.title}
              </h3>
              <ul>
                {module.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link to={lessonPath(lesson.id)} viewTransition className={styles.lesson}>
                      <span className={styles.tick} data-done={done.has(lesson.id) || undefined}>
                        {done.has(lesson.id) && <Check size={14} weight="bold" aria-label="Completed" />}
                      </span>
                      <span className={styles.lessonTitle}>{lesson.title}</span>
                      <span className="meta">{lesson.minutes} min</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {work.length > 0 && (
          <section aria-labelledby="work-title">
            <SectionHeader id="work-title" title="Assignments" />
            <ul className={styles.rows}>
              {work.map((a) => (
                <AssignmentRow key={a.id} assignment={a} now={now} onOpen={() => setAssignmentId(a.id)} showCourse={false} />
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="materials-title">
          <SectionHeader id="materials-title" title="Materials" />
          <MaterialList course={course} />
        </section>

        {slots.length > 0 && (
          <section aria-labelledby="times-title">
            <SectionHeader id="times-title" title="Class times" />
            <RowList>
              {slots.map((slot) => (
                <Row
                  key={`${slot.weekday}-${slot.start}`}
                  title={`${formatWeekday(addDays(monday, slot.weekday - 1))}, ${slot.start} to ${slot.end}`}
                  detail={`${slot.type} · ${slot.room}`}
                />
              ))}
            </RowList>
          </section>
        )}

        <Button variant="danger" size="sm" className={styles.leave} onClick={() => setConfirming(true)}>
          Leave this course
        </Button>
      </div>

      <AssignmentSheet id={assignmentId} now={now} onClose={() => setAssignmentId(null)} />
      <Sheet
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Leave this course?"
        footer={
          <>
            <Button
              variant="danger"
              block
              onClick={() => {
                actions.leaveCourse(course.id);
                onLeft();
                showToast(`You left ${course.title}`, { label: 'Undo', run: () => actions.enroll(course.id) });
              }}
            >
              Leave course
            </Button>
            <Button variant="secondary" block onClick={() => setConfirming(false)}>
              Stay enrolled
            </Button>
          </>
        }
      >
        <p className="secondary">
          {course.title} and its class times will be removed from My University. Your completed lessons are kept if you return.
        </p>
      </Sheet>
    </div>
  );
}
