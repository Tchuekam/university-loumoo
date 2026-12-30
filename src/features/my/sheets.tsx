import { CalendarBlank, DownloadSimple, Megaphone, PencilSimpleLine, SealCheck } from '@phosphor-icons/react';
import { Link } from 'react-router';
import { Sheet } from '../../components/Sheet';
import { showToast } from '../../components/toast';
import type { Notification, NotificationKind } from '../../data/notifications';
import type { Course, StudioCourse } from '../../data/types';
import { blockedInPreview } from '../../components/preview';
import { downloadText } from '../../lib/files';
import styles from './sheets.module.css';

const icons: Record<NotificationKind, typeof Megaphone> = {
  deadline: PencilSimpleLine,
  grade: SealCheck,
  event: CalendarBlank,
  announcement: Megaphone,
};

interface NotificationsProps {
  open: boolean;
  onClose: () => void;
  items: Notification[];
  /** Ids that were unread when the sheet was opened. */
  fresh: string[];
  onAssignment: (id: string) => void;
}

export function NotificationsSheet({ open, onClose, items, fresh, onAssignment }: NotificationsProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Notifications">
      {items.length === 0 ? (
        <p className="secondary">You’re all caught up. Choose what reaches you in your Profile.</p>
      ) : (
        <ul className={styles.list}>
          {items.map((item) => {
            const Icon = icons[item.kind];
            const content = (
              <>
                <span className={styles.icon}>
                  <Icon size={22} aria-hidden />
                </span>
                <span className={styles.text}>
                  <span className={styles.title}>{item.title}</span>
                  <span className="meta">{item.detail}</span>
                </span>
                {fresh.includes(item.id) && <span className={styles.dot} role="img" aria-label="New" />}
              </>
            );
            return (
              <li key={item.id}>
                {item.to ? (
                  <Link to={item.to} viewTransition className={styles.item} onClick={onClose}>
                    {content}
                  </Link>
                ) : item.assignmentId ? (
                  <button type="button" className={styles.item} onClick={() => onAssignment(item.assignmentId!)}>
                    {content}
                  </button>
                ) : (
                  <details className={styles.details}>
                    <summary className={styles.item}>{content}</summary>
                    <p className="secondary">{item.body}</p>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Sheet>
  );
}

export function MaterialsSheet({ open, onClose, courses }: { open: boolean; onClose: () => void; courses: Course[] }) {
  return (
    <Sheet open={open} onClose={onClose} title="Learning materials">
      {courses.length === 0 && <p className="secondary">Materials appear here once you enroll in a course.</p>}
      {courses.some((c) => c.format === 'library') && (
        <p className="secondary">Long-form courses keep their exercises, reading and sources inside each chapter.</p>
      )}
      {courses.filter((c): c is StudioCourse => c.format !== 'library').map((course) => (
        <section key={course.id} className={styles.group}>
          <h3 className={styles.groupTitle}>{course.title}</h3>
          <MaterialList course={course} />
        </section>
      ))}
    </Sheet>
  );
}

export function MaterialList({ course }: { course: StudioCourse }) {
  return (
    <ul className={styles.list}>
      {course.materials.map((material) => (
        <li key={material.id}>
          <button
            type="button"
            className={styles.item}
            onClick={() => {
              if (blockedInPreview('Downloading')) return;
              downloadText(`${course.code.replace(' ', '-')} ${material.title}.txt`, material.content);
              showToast('Downloading');
            }}
          >
            <span className={styles.text}>
              <span className={styles.title}>{material.title}</span>
              <span className="meta">{material.title === material.kind ? 'Text file' : `${material.kind} · Text file`}</span>
            </span>
            <DownloadSimple size={20} aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
}
