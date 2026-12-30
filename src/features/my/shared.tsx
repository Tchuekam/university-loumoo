/** Pieces shared by My University and the course screens. */
import { CheckCircle, FileArrowUp } from '@phosphor-icons/react';
import { useState, type ChangeEvent } from 'react';
import { Link } from 'react-router';
import { Button } from '../../components/Button';
import { Sheet } from '../../components/Sheet';
import { showToast } from '../../components/toast';
import { Field, inputClass } from '../../components/ui';
import { getCourse } from '../../data/catalog';
import { formatFullDate, formatLongDate } from '../../data/dates';
import { dueDate, dueLabel, type Session } from '../../data/selectors';
import { actions, useStore, type Submission } from '../../data/store';
import { assignments } from '../../data/student';
import type { Assignment } from '../../data/types';
import { cx } from '../../lib/cx';
import { formatBytes } from '../../lib/files';
import styles from './shared.module.css';

export function SessionList({ sessions, now }: { sessions: Session[]; now: Date }) {
  return (
    <ul className={styles.sessions}>
      {sessions.map(({ slot, start, end }) => {
        const course = getCourse(slot.courseId);
        return (
          <li key={`${slot.courseId}-${slot.weekday}-${slot.start}`} data-past={end <= now || undefined}>
            <span className={styles.time}>
              <b>{slot.start}</b>
              {slot.end}
            </span>
            <Link to={`/my/courses/${slot.courseId}`} viewTransition className={styles.session}>
              <span className={styles.sessionTitle}>{course?.title}</span>
              <span className="meta">
                {slot.type} · {slot.room}
                {start <= now && now < end ? ' · Now' : ''}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export type Status = 'graded' | 'submitted' | 'open';

export function assignmentStatus(assignment: Assignment, submission: Submission | undefined): Status {
  if (assignment.grade) return 'graded';
  return submission ? 'submitted' : 'open';
}

export function AssignmentRow({ assignment, now, onOpen, showCourse = true }: {
  assignment: Assignment;
  now: Date;
  onOpen: () => void;
  showCourse?: boolean;
}) {
  const submission = useStore((s) => s.submissions)[assignment.id];
  const status = assignmentStatus(assignment, submission);
  const due = dueDate(assignment.dueInDays, now);
  const soon = status === 'open' && assignment.dueInDays <= 2;
  const course = getCourse(assignment.courseId);

  return (
    <li>
      <button type="button" className={styles.assignment} onClick={onOpen}>
        <span className={cx(styles.due, soon && styles.soon)} aria-hidden>
          {status === 'open' ? (
            <>
              <b>{due.getDate()}</b>
              {due.toLocaleString('en-US', { month: 'short' })}
            </>
          ) : (
            <CheckCircle size={26} weight="fill" />
          )}
        </span>
        <span className={styles.assignmentText}>
          <span className={styles.assignmentTitle}>{assignment.title}</span>
          <span className="meta">
            {showCourse && course ? `${course.title} · ` : ''}
            <span className={cx(soon && styles.soonText)}>
              {status === 'graded' ? `Graded ${assignment.grade!.score}` : status === 'submitted' ? 'Submitted' : dueLabel(due, now)}
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}

export function AssignmentSheet({ id, now, onClose }: { id: string | null; now: Date; onClose: () => void }) {
  // Keep showing the last assignment while the sheet slides away.
  const [last, setLast] = useState(id);
  if (id && id !== last) setLast(id);
  const assignment = assignments.find((a) => a.id === (id ?? last));
  return assignment ? <AssignmentPanel key={assignment.id} assignment={assignment} now={now} open={id !== null} onClose={onClose} /> : null;
}

function AssignmentPanel({ assignment, now, open, onClose }: { assignment: Assignment; now: Date; open: boolean; onClose: () => void }) {
  const submission = useStore((s) => s.submissions)[assignment.id];
  const status = assignmentStatus(assignment, submission);
  const [file, setFile] = useState<File | null>(null);
  const [note, setNote] = useState('');
  const course = getCourse(assignment.courseId);
  const due = dueDate(assignment.dueInDays, now);

  const submit = () => {
    if (!file) return;
    actions.submitAssignment(assignment.id, { fileName: file.name, fileSize: file.size, note: note.trim() });
    setFile(null);
    setNote('');
    onClose();
    showToast('Assignment submitted', { label: 'Undo', run: () => actions.withdrawSubmission(assignment.id) });
  };

  const pick = (event: ChangeEvent<HTMLInputElement>) => setFile(event.target.files?.[0] ?? null);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={assignment.title}
      footer={
        status === 'open' ? (
          <Button block disabled={!file} onClick={submit}>
            Submit assignment
          </Button>
        ) : undefined
      }
    >
      <p className="meta">
        {course?.title} · {assignment.points} points · Due {formatLongDate(due)}
        {status === 'open' ? ` (${dueLabel(due, now).toLowerCase()})` : ''}
      </p>

      {status === 'graded' && (
        <div className={styles.grade}>
          <p className={styles.score}>{assignment.grade!.score}</p>
          <p>{assignment.grade!.feedback}</p>
        </div>
      )}

      {status === 'submitted' && submission && (
        <div className={styles.submitted}>
          <CheckCircle size={28} weight="fill" aria-hidden />
          <div>
            <p>
              <b>Submitted {formatFullDate(new Date(submission.submittedAt))}</b>
            </p>
            <p className="secondary">
              {submission.fileName} · {formatBytes(submission.fileSize)}
            </p>
            {submission.note && <p className="secondary">“{submission.note}”</p>}
          </div>
        </div>
      )}

      <p className={styles.brief}>{assignment.brief}</p>
      <h3 className={styles.heading}>What to hand in</h3>
      <ul className={styles.deliverables}>
        {assignment.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      {status === 'open' && (
        <div className={styles.form}>
          <label className={styles.drop}>
            <input type="file" className="visually-hidden" onChange={pick} accept=".pdf,.doc,.docx,.zip,.txt,.md,.png,.jpg,.jpeg" />
            <FileArrowUp size={28} aria-hidden />
            <span>
              <b>{file ? file.name : 'Choose a file'}</b>
              <span className="meta">{file ? `${formatBytes(file.size)} · Tap to change` : 'PDF, DOCX, ZIP or image'}</span>
            </span>
          </label>
          <Field label="Note to your lecturer (optional)" htmlFor="submit-note">
            <textarea id="submit-note" className={inputClass} rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <p className="meta">Preview: the file stays on your device. Only its name is recorded here.</p>
        </div>
      )}

      {status === 'submitted' && (
        <Button
          variant="danger"
          size="sm"
          className={styles.withdraw}
          onClick={() => {
            actions.withdrawSubmission(assignment.id);
            showToast('Submission withdrawn');
          }}
        >
          Withdraw submission
        </Button>
      )}
    </Sheet>
  );
}
