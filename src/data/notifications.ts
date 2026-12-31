/** Builds the notification list from what is already in the app. Pure, so it can be tested. */
import { events } from './catalog';
import { addDays, formatDayMonthShort, relativeDay, timeAgo } from './dates';
import { dueDate, dueLabel } from './selectors';
import type { State } from './store';
import { announcements, assignments } from './student';
import type { Course } from './types';

export type NotificationKind = 'deadline' | 'grade' | 'event' | 'announcement';

export interface Notification {
  id: string;
  kind: NotificationKind;
  title: string;
  detail: string;
  /** Full text, shown in place for announcements. */
  body?: string;
  to?: string;
  assignmentId?: string;
}

export function buildNotifications(
  state: Pick<State, 'enrolled' | 'submissions' | 'registrations' | 'prefs'>,
  courses: readonly Course[],
  now: Date,
): Notification[] {
  const list: Notification[] = [];
  const courseName = (id: string) => courses.find((c) => c.id === id)?.title ?? '';
  const mine = assignments.filter((a) => state.enrolled.includes(a.courseId));

  if (state.prefs.deadlineAlerts) {
    mine
      .filter((a) => !a.grade && !state.submissions[a.id] && a.dueInDays >= 0 && a.dueInDays <= 7)
      .sort((a, b) => a.dueInDays - b.dueInDays)
      .forEach((a) =>
        list.push({
          id: `due:${a.id}`,
          kind: 'deadline',
          title: a.title,
          detail: `${dueLabel(dueDate(a.dueInDays, now), now)} · ${courseName(a.courseId)}`,
          assignmentId: a.id,
        }),
      );
    mine
      .filter((a) => a.grade)
      .forEach((a) =>
        list.push({
          id: `grade:${a.id}`,
          kind: 'grade',
          title: `${a.title}: ${a.grade!.score}`,
          detail: `Graded · ${courseName(a.courseId)}`,
          assignmentId: a.id,
        }),
      );
  }

  if (state.prefs.eventAlerts) {
    events
      .filter((e) => state.registrations.includes(e.id) || e.inDays <= 10)
      .sort((a, b) => a.inDays - b.inDays)
      .forEach((e) => {
        const date = addDays(now, e.inDays);
        // Within a week say "Today" or "Monday" too; further out the date is enough.
        const day = e.inDays < 7 ? `${relativeDay(date, now)}, ${formatDayMonthShort(date)}` : formatDayMonthShort(date);
        list.push({
          id: `event:${e.id}`,
          kind: 'event',
          title: e.title,
          detail: `${state.registrations.includes(e.id) ? 'Your place is reserved · ' : ''}${day} at ${e.start}`,
          to: `/events/${e.id}`,
        });
      });
  }

  if (state.prefs.announcementAlerts) {
    for (const a of announcements) {
      list.push({
        id: `news:${a.id}`,
        kind: 'announcement',
        title: a.title,
        detail: `${a.from} · ${timeAgo(a.daysAgo)}`,
        body: a.body,
      });
    }
  }

  return list;
}
