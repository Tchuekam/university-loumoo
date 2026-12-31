/** The public page of a long-form course: what it teaches and what it asks. */
import { Check } from '@phosphor-icons/react';
import { use, useState } from 'react';
import { openSheet } from '../../app/sheets';
import { Button, ButtonLink } from '../../components/Button';
import { Sheet } from '../../components/Sheet';
import { showToast } from '../../components/toast';
import { loadCourseDetail } from '../../data/library';
import { actions, useStore } from '../../data/store';
import type { LibraryCourse } from '../../data/types';
import styles from './learn.module.css';
import { plural, ResourceList, rich, SourceList, Syllabus } from './parts';
import detail from '../detail/DetailPage.module.css';

export default function CourseOverview({ course }: { course: LibraryCourse }) {
  const signedIn = useStore((s) => s.signedIn);
  const enrolled = useStore((s) => s.enrolled).includes(course.id);
  const [confirming, setConfirming] = useState(false);
  const syllabus = use(loadCourseDetail(course.id));

  return (
    <>
      <dl className={detail.facts}>
        {[
          ['Length', plural(course.chapterIds.length, 'chapter')],
          ['Level', course.level],
          ['Study time', `About ${course.hours} hours`],
          ['At 6 hours a week', `${course.weeks} weeks`],
        ].map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={detail.actionBar}>
        {signedIn && enrolled ? (
          <ButtonLink to={`/my/courses/${course.id}`} block>
            Open course
          </ButtonLink>
        ) : (
          <Button block onClick={() => (signedIn ? setConfirming(true) : openSheet('sign-in'))}>
            Enroll in this course
          </Button>
        )}
      </div>

      <section className={detail.block}>
        <h2 className="title">About this course</h2>
        <div className="prose">
          {syllabus.description.map((p) => (
            <p key={p}>{rich(p)}</p>
          ))}
        </div>
      </section>
      <section className={detail.block}>
        <h2 className="title">What you will learn</h2>
        <ul className={detail.checklist}>
          {syllabus.outcomes.map((text) => (
            <li key={text}>
              <Check size={18} weight="bold" aria-hidden />
              <span>{rich(text)}</span>
            </li>
          ))}
        </ul>
      </section>
      {syllabus.prerequisites.length > 0 && (
        <section className={detail.block}>
          <h2 className="title">Before you start</h2>
          <ul className={styles.bullets}>
            {syllabus.prerequisites.map((text) => (
              <li key={text}>{rich(text)}</li>
            ))}
          </ul>
        </section>
      )}
      <section className={detail.block}>
        <h2 className="title">Syllabus</h2>
        <Syllabus chapters={syllabus.chapters} />
      </section>
      <section className={detail.block}>
        <h2 className="title">How you are assessed</h2>
        <p className="secondary">
          Every chapter ends with exercises and a knowledge check. A final assessment of {syllabus.exam.length} questions covers the whole course,
          and the final project, <b>{syllabus.project.title}</b>, asks you to put it to work.
        </p>
      </section>
      <section className={detail.block}>
        <h2 className="title">Recommended reading and tools</h2>
        <ResourceList resources={syllabus.resources} />
      </section>
      <section className={detail.block}>
        <h2 className="title">Sources</h2>
        <p className="secondary">The chapters were written for this course. Use these sources to check a point or to read further.</p>
        <SourceList sources={syllabus.sources} />
      </section>

      <Sheet
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Enroll in this course?"
        footer={
          <Button
            block
            onClick={() => {
              actions.enroll(course.id);
              setConfirming(false);
              showToast(`You’re enrolled in ${course.title}`);
            }}
          >
            Confirm enrollment
          </Button>
        }
      >
        <p className="secondary">
          {course.title} is self-paced: about {course.hours} hours of reading, practice and project work. It will appear in My University, and your
          progress is saved as you go.
        </p>
      </Sheet>
    </>
  );
}
