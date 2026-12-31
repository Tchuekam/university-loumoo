import { Suspense, use } from 'react';
import { Navigate, useParams } from 'react-router';
import { NotFound } from '../../app/ErrorPage';
import { BackButton } from '../../components/ui';
import { getCourse, itemPath } from '../../data/catalog';
import { loadCourseDetail } from '../../data/library';
import { useStore } from '../../data/store';
import type { LibraryCourse } from '../../data/types';
import { useDocumentTitle } from '../../lib/hooks';
import '../../design/chapter.css';
import styles from './learn.module.css';
import { Quiz } from './Quiz';

export function AssessmentPage() {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  const signedIn = useStore((s) => s.signedIn);
  const enrolled = useStore((s) => s.enrolled);

  if (course?.format !== 'library') return <NotFound />;
  if (!signedIn || !enrolled.includes(course.id)) return <Navigate to={itemPath(course)} replace />;
  return (
    <Suspense fallback={null}>
      <Assessment course={course} />
    </Suspense>
  );
}

function Assessment({ course }: { course: LibraryCourse }) {
  useDocumentTitle(`Final assessment: ${course.title}`);
  const detail = use(loadCourseDetail(course.id));
  return (
    <article className={`page narrow ${styles.assessment}`}>
      <BackButton fallback={`/my/courses/${course.id}`} />
      <header>
        <p className="overline">{course.title}</p>
        <h1 className="display-l">Final assessment</h1>
        <p className="lead">
          {detail.exam.length} questions that draw on the whole course. The pass mark is 70%, and you can take it as often as you like.
        </p>
      </header>
      <Quiz questions={detail.exam} storeKey={`${course.id}/final`} passMark={0.7} />
    </article>
  );
}
