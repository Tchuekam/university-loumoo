import { CalendarPlus } from '@phosphor-icons/react';
import { Navigate } from 'react-router';
import { Button, ButtonLink } from '../../components/Button';
import { showToast } from '../../components/toast';
import { BackButton } from '../../components/ui';
import { getCourse } from '../../data/catalog';
import { daysBetween, formatDayMonth, formatWeekday, startOfDay, addDays } from '../../data/dates';
import { teachingWeek } from '../../data/selectors';
import { useStore } from '../../data/store';
import { classSlots } from '../../data/student';
import { downloadCalendar } from '../../lib/files';
import { blockedInPreview } from '../../components/preview';
import { useDocumentTitle, useNow } from '../../lib/hooks';
import { SessionList } from './shared';
import styles from './TimetablePage.module.css';

/** Weeks of classes added to the calendar: roughly one semester. */
const SEMESTER_WEEKS = 12;

export function TimetablePage() {
  useDocumentTitle('Timetable');
  const now = useNow(60_000);
  const signedIn = useStore((s) => s.signedIn);
  const enrolled = useStore((s) => s.enrolled);
  if (!signedIn) return <Navigate to="/my" replace />;

  const slots = classSlots.filter((s) => enrolled.includes(s.courseId));
  const week = teachingWeek(slots, now);
  const today = startOfDay(now);

  const addToCalendar = () => {
    if (blockedInPreview('Downloading')) return;
    downloadCalendar(
      'loumoo-timetable.ics',
      slots.map((slot) => {
        // The first occurrence on or after today.
        let date = today;
        while (date.getDay() !== slot.weekday) date = addDays(date, 1);
        const [startHour = 0, startMinute = 0] = slot.start.split(':').map(Number);
        const [endHour = 0, endMinute = 0] = slot.end.split(':').map(Number);
        const course = getCourse(slot.courseId);
        return {
          uid: `${slot.courseId}-${slot.weekday}-${slot.start.replace(':', '')}`,
          title: `${course?.title} (${slot.type})`,
          start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), startHour, startMinute),
          end: new Date(date.getFullYear(), date.getMonth(), date.getDate(), endHour, endMinute),
          location: slot.room,
          weeks: SEMESTER_WEEKS,
        };
      }),
    );
    showToast('Calendar file downloaded');
  };

  return (
    <div className={`page narrow ${styles.timetable}`}>
      <div className={styles.top}>
        <BackButton fallback="/my" />
      </div>
      <header className={styles.header}>
        <h1 className="display-l">Timetable</h1>
        <p className="secondary">Week of {formatDayMonth(week[0]!.date)}</p>
      </header>

      {slots.length === 0 ? (
        <div className={styles.empty}>
          <p className="secondary">Enroll in a course to see your class times.</p>
          <ButtonLink to="/?topic=courses">Find a course</ButtonLink>
        </div>
      ) : (
        <>
          {week.map(({ date, sessions }) => {
            const offset = daysBetween(today, date);
            return (
              <section key={date.toISOString()} className={styles.day} data-today={offset === 0 || undefined}>
                <h2 className={styles.dayTitle}>
                  {offset === 0 ? 'Today' : formatWeekday(date)}
                  <span>{formatDayMonth(date)}</span>
                </h2>
                {sessions.length > 0 ? <SessionList sessions={sessions} now={now} /> : <p className="meta">No classes</p>}
              </section>
            );
          })}
          <Button variant="secondary" className={styles.calendar} icon={<CalendarPlus size={20} aria-hidden />} onClick={addToCalendar}>
            Add to my calendar
          </Button>
        </>
      )}
    </div>
  );
}
