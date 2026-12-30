/** An enrolled long-form course: where you are, what is next, and the final work. */
import { Check, CheckCircle, FileArrowUp } from '@phosphor-icons/react';
import { Suspense, use, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router';
import { Art, paletteFor } from '../../components/Art';
import { Button, ButtonLink } from '../../components/Button';
import { Sheet } from '../../components/Sheet';
import { showToast } from '../../components/toast';
import { BackButton, Field, inputClass, ProgressBar, Row, RowList, SectionHeader } from '../../components/ui';
import { formatFullDate } from '../../data/dates';
import { loadCourseDetail } from '../../data/library';
import type { CourseDetail } from '../../data/library-types';
import { courseProgress } from '../../data/selectors';
import { actions, useStore } from '../../data/store';
import type { LibraryCourse } from '../../data/types';
import { useDocumentTitle } from '../../lib/hooks';
import { formatBytes } from '../../lib/files';
import '../../design/chapter.css';
import shared from '../my/shared.module.css';
import styles from './learn.module.css';
import { hoursLabel, plural, ResourceList, SourceList } from './parts';

export function LibraryWorkspace({ course, onLeft }: { course: LibraryCourse; onLeft: () => void }) {
  useDocumentTitle(course.title);
  const completed = useStore((s) => s.completed)[course.id];
  const progress = courseProgress(course, completed);
  const [confirming, setConfirming] = useState(false);
  const palette = paletteFor(course.school);
  const chapterPath = (id: string) => `/my/courses/${course.id}/chapters/${id}`;
  const continueTo = progress.next?.id ?? course.chapterIds[0]!;

  return (
    <div className={styles.workspace}>
      <header className={styles.banner} style={{ background: palette.ground, color: palette.line }}>
        <Art school={course.school} motif={course.motif} fit="meet" ratio={4 / 5} className={styles.bannerArt} />
        <BackButton fallback="/my" tone="overlay" className={styles.back} />
        <div className={styles.bannerText}>
          <p className={styles.code}>
            {course.code} · {course.discipline}
          </p>
          <h1 className="display-l">{course.title}</h1>
        </div>
      </header>

      <div className={`page ${styles.body}`}>
        <div className={styles.progress}>
          <p>
            <b>{progress.percent}%</b>
            <span className="secondary">
              {progress.done} of {plural(progress.total, 'chapter')} complete
            </span>
          </p>
          <ProgressBar value={progress.percent} label="Course progress" />
          <ButtonLink to={chapterPath(continueTo)} block className={styles.continue}>
            {progress.done === 0 ? 'Start chapter 1' : progress.next ? `Continue: ${progress.next.title}` : 'Review the chapters'}
          </ButtonLink>
        </div>

        <Suspense fallback={<p className="secondary">Loading the syllabus…</p>}>
          <Contents course={course} completed={completed} />
        </Suspense>

        <Button variant="danger" size="sm" className={styles.leave} onClick={() => setConfirming(true)}>
          Leave this course
        </Button>
      </div>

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
        <p className="secondary">{course.title} will be removed from My University. Your completed chapters and results are kept if you return.</p>
      </Sheet>
    </div>
  );
}

function Contents({ course, completed }: { course: LibraryCourse; completed: string[] | undefined }) {
  const detail = use(loadCourseDetail(course.id));
  const quiz = useStore((s) => s.quiz);
  const done = new Set(completed);
  const final = quiz[`${course.id}/final`];

  return (
    <>
      <section aria-labelledby="chapters-title">
        <SectionHeader id="chapters-title" title="Chapters" />
        <ol className={styles.chapters}>
          {detail.chapters.map((chapter) => {
            const result = quiz[`${course.id}/${chapter.id}`];
            return (
              <li key={chapter.id}>
                <Link to={`/my/courses/${course.id}/chapters/${chapter.id}`} viewTransition>
                  <span className={styles.tick} data-done={done.has(chapter.id) || undefined}>
                    {done.has(chapter.id) ? <Check size={14} weight="bold" aria-label="Completed" /> : chapter.number}
                  </span>
                  <span className={styles.chapterText}>
                    <b>{chapter.title}</b>
                    <span className="meta">
                      {hoursLabel(chapter.minutes)}
                      {result ? ` · Check ${result.score}/${result.total}` : ''}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="assessment-title">
        <SectionHeader id="assessment-title" title="Final assessment" />
        <RowList>
          <Row
            to={`/my/courses/${course.id}/assessment`}
            icon={<CheckCircle size={22} aria-hidden />}
            title={`${detail.exam.length} questions on the whole course`}
            detail={final ? `Last result ${final.score} of ${final.total}. You can retake it.` : 'Pass mark 70%. You can retake it.'}
          />
        </RowList>
      </section>

      <FinalProject course={course} detail={detail} />

      <section aria-labelledby="reading-title">
        <SectionHeader id="reading-title" title="Reading and tools" />
        <ResourceList resources={detail.resources} />
      </section>

      <section aria-labelledby="sources-title">
        <SectionHeader id="sources-title" title="Sources" />
        <SourceList sources={detail.sources} />
      </section>
    </>
  );
}

function FinalProject({ course, detail }: { course: LibraryCourse; detail: CourseDetail }) {
  const key = `project:${course.id}`;
  const submission = useStore((s) => s.submissions)[key];
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [note, setNote] = useState('');
  const { project } = detail;

  const submit = () => {
    if (!file) return;
    actions.submitAssignment(key, { fileName: file.name, fileSize: file.size, note: note.trim() });
    setFile(null);
    setNote('');
    setOpen(false);
    showToast('Project submitted', { label: 'Undo', run: () => actions.withdrawSubmission(key) });
  };

  return (
    <section aria-labelledby="project-title" className={styles.project}>
      <SectionHeader id="project-title" title="Final project" />
      <h3 className={styles.projectTitle}>{project.title}</h3>
      <p className="meta">About {project.hours} hours</p>
      <div className="brief" dangerouslySetInnerHTML={{ __html: project.briefHtml }} />
      <h4 className="title">What to hand in</h4>
      <ul className={styles.bullets}>
        {project.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <h4 className="title">How it is judged</h4>
      <dl className={styles.rubric}>
        {project.rubric.map((r) => (
          <div key={r.criterion}>
            <dt>
              {r.criterion} <span>{r.weight}%</span>
            </dt>
            <dd>{r.excellent}</dd>
          </div>
        ))}
      </dl>
      {submission ? (
        <div className={shared.submitted}>
          <CheckCircle size={28} weight="fill" aria-hidden />
          <div>
            <p>
              <b>Submitted {formatFullDate(new Date(submission.submittedAt))}</b>
            </p>
            <p className="secondary">
              {submission.fileName} · {formatBytes(submission.fileSize)}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                actions.withdrawSubmission(key);
                showToast('Submission withdrawn');
              }}
            >
              Withdraw
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Submit your project
        </Button>
      )}

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={project.title}
        footer={
          <Button block disabled={!file} onClick={submit}>
            Submit project
          </Button>
        }
      >
        <div className={shared.form}>
          <label className={shared.drop}>
            <input
              type="file"
              className="visually-hidden"
              onChange={(event: ChangeEvent<HTMLInputElement>) => setFile(event.target.files?.[0] ?? null)}
              accept=".pdf,.doc,.docx,.zip,.txt,.md,.png,.jpg,.jpeg"
            />
            <FileArrowUp size={28} aria-hidden />
            <span>
              <b>{file ? file.name : 'Choose a file'}</b>
              <span className="meta">{file ? `${formatBytes(file.size)} · Tap to change` : 'PDF, DOCX, ZIP or image'}</span>
            </span>
          </label>
          <Field label="Note (optional)" htmlFor="project-note">
            <textarea id="project-note" className={inputClass} rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <p className="meta">Preview: the file stays on your device. Only its name is recorded here.</p>
        </div>
      </Sheet>
    </section>
  );
}
