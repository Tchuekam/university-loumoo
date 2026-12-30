import { Bell, Books, CalendarBlank, ChatsCircle, Exam, Question } from '@phosphor-icons/react';
import { useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { openSheet } from '../../app/sheets';
import { Button, ButtonLink, IconButton } from '../../components/Button';
import { ItemImage } from '../../components/Art';
import { Photo } from '../../components/Photo';
import { showToast } from '../../components/toast';
import { ProgressBar, Row, RowList, SectionHeader, TextLink } from '../../components/ui';
import { courses, getCourse, getItem } from '../../data/catalog';
import {
  addDays,
  daysBetween,
  formatDayMonth,
  formatMonthShort,
  formatWeekday,
  greeting,
  relativeDay,
  timeAgo,
} from '../../data/dates';
import { buildNotifications } from '../../data/notifications';
import { courseProgress, nextSession, sessionsOn, type Session } from '../../data/selectors';
import { actions, useStore } from '../../data/store';
import { announcements, assignments, classSlots, demoStudent } from '../../data/student';
import type { Course, EventItem, StudioCourse } from '../../data/types';
import { useDocumentTitle, useMediaQuery, useNow } from '../../lib/hooks';
import styles from './MyPage.module.css';
import { AssignmentRow, AssignmentSheet, SessionList } from './shared';
import { MaterialsSheet, NotificationsSheet } from './sheets';

export function MyPage() {
  useDocumentTitle('My University');
  const signedIn = useStore((s) => s.signedIn);
  return signedIn ? <Workspace /> : <Guest />;
}

function Guest() {
  return (
    <div className={`page ${styles.guest}`}>
      <Photo id="library" priority sizes="(min-width: 45rem) 26rem, 92vw" alt="" className={styles.guestPhoto} />
      <div className={styles.guestText}>
        <h1 className="display-l">Your studies, in one calm place.</h1>
        <p className="lead">Classes, assignments, learning materials and records, without the clutter.</p>
        <Button onClick={() => openSheet('sign-in')}>Sign in</Button>
        <ButtonLink to="/?topic=programs" variant="ghost">
          Browse programs
        </ButtonLink>
      </div>
    </div>
  );
}

function Workspace() {
  const now = useNow();
  const wide = useMediaQuery('(min-width: 64rem)');
  const enrolled = useStore((s) => s.enrolled);
  const submissions = useStore((s) => s.submissions);
  const registrations = useStore((s) => s.registrations);
  const appointments = useStore((s) => s.appointments);
  const prefs = useStore((s) => s.prefs);
  const read = useStore((s) => s.readNotifications);

  const [assignmentId, setAssignmentId] = useState<string | null>(null);
  const [materials, setMaterials] = useState(false);
  const [inbox, setInbox] = useState<{ open: boolean; fresh: string[] }>({ open: false, fresh: [] });

  const myCourses = useMemo(() => enrolled.map(getCourse).filter((c): c is Course => Boolean(c)), [enrolled]);
  const slots = useMemo(() => classSlots.filter((s) => enrolled.includes(s.courseId)), [enrolled]);
  const notifications = buildNotifications({ enrolled, submissions, registrations, prefs }, courses, now);
  const unread = notifications.filter((n) => !read.includes(n.id)).map((n) => n.id);

  const next = nextSession(slots, now);
  const laterToday = sessionsOn(slots, now).filter(
    (s) => s.end > now && !(next && s.start.getTime() === next.start.getTime() && s.slot.courseId === next.slot.courseId),
  );
  const due = assignments
    .filter((a) => enrolled.includes(a.courseId) && !a.grade)
    .sort((a, b) => Number(a.id in submissions) - Number(b.id in submissions) || a.dueInDays - b.dueInDays)
    .slice(0, 4);

  const openInbox = () => {
    setInbox({ open: true, fresh: unread });
    actions.markNotificationsRead(unread);
  };

  const header = (
    <header className={styles.header}>
      <div>
        <p className="overline">
          {formatWeekday(now)}, {formatDayMonth(now)}
        </p>
        <h1 className="display-l">
          {greeting(now)}, {demoStudent.firstName}
        </h1>
      </div>
      <IconButton
        label={unread.length ? `Notifications, ${unread.length} new` : 'Notifications'}
        tone="soft"
        className={styles.bell}
        onClick={openInbox}
      >
        <Bell size={22} aria-hidden />
        {unread.length > 0 && <span className={styles.badge} aria-hidden />}
      </IconButton>
    </header>
  );

  const nextUp = <NextUp session={next} now={now} />;

  const today = laterToday.length > 0 && (
    <section aria-labelledby="today-title">
      <SectionHeader id="today-title" title="Also today" action={<TextLink to="/my/timetable">Full timetable</TextLink>} />
      <SessionList sessions={laterToday} now={now} />
    </section>
  );

  const dueSoon = (
    <section aria-labelledby="due-title">
      <SectionHeader id="due-title" title="Due soon" />
      {due.length === 0 ? (
        <p className="secondary">Nothing to hand in. Enjoy the quiet week.</p>
      ) : (
        <ul className={styles.rows}>
          {due.map((a) => (
            <AssignmentRow key={a.id} assignment={a} now={now} onOpen={() => setAssignmentId(a.id)} />
          ))}
        </ul>
      )}
    </section>
  );

  const myCoursesSection = (
    <section aria-labelledby="courses-title">
      <SectionHeader id="courses-title" title="Your courses" action={<TextLink to="/?topic=courses">Add a course</TextLink>} />
      {myCourses.length === 0 ? (
        <div className={styles.none}>
          <p className="secondary">You are not enrolled in any courses yet.</p>
          <ButtonLink to="/?topic=courses" variant="secondary">
            Find a course
          </ButtonLink>
        </div>
      ) : (
        <ul className={styles.courses}>
          {myCourses.map((course, index) => (
            <li key={course.id} className="rise" style={{ '--delay': `${index * 50}ms` } as CSSProperties}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  const booked = <Booked registrations={registrations} appointments={appointments} now={now} />;

  const news = prefs.announcementAlerts && (
    <section aria-labelledby="news-title">
      <SectionHeader id="news-title" title="Announcements" />
      <div className={styles.news}>
        {announcements.map((a) => (
          <details key={a.id}>
            <summary>
              <span className={styles.newsTitle}>{a.title}</span>
              <span className="meta">
                {a.from} · {timeAgo(a.daysAgo)}
              </span>
            </summary>
            <p className="secondary">{a.body}</p>
          </details>
        ))}
      </div>
    </section>
  );

  const services = (
    <section aria-labelledby="services-title">
      <SectionHeader id="services-title" title="Student services" />
      <RowList>
        <Row icon={<CalendarBlank size={22} aria-hidden />} title="Timetable" detail="Your teaching week" to="/my/timetable" />
        <Row icon={<Exam size={22} aria-hidden />} title="Academic record" detail="Results and credits" to="/my/record" />
        <Row icon={<Books size={22} aria-hidden />} title="Learning materials" detail="Notes and reading lists" onClick={() => setMaterials(true)} />
        <Row icon={<ChatsCircle size={22} aria-hidden />} title="Academic advising" detail={`Meet ${demoStudent.advisor}`} onClick={() => openSheet('advising')} />
        <Row icon={<Question size={22} aria-hidden />} title="Student help" detail="Answers and contacts" onClick={() => openSheet('help')} />
      </RowList>
    </section>
  );

  return (
    <div className="page">
      {header}
      {wide ? (
        <div className={styles.columns}>
          <div className={styles.stack}>
            {nextUp}
            {dueSoon}
            {myCoursesSection}
          </div>
          <div className={styles.stack}>
            {today}
            {booked}
            {news}
            {services}
          </div>
        </div>
      ) : (
        <div className={styles.stack}>
          {nextUp}
          {today}
          {dueSoon}
          {myCoursesSection}
          {booked}
          {news}
          {services}
        </div>
      )}

      <AssignmentSheet id={assignmentId} now={now} onClose={() => setAssignmentId(null)} />
      <MaterialsSheet open={materials} onClose={() => setMaterials(false)} courses={myCourses} />
      <NotificationsSheet
        open={inbox.open}
        onClose={() => setInbox((i) => ({ ...i, open: false }))}
        items={notifications}
        fresh={inbox.fresh}
        onAssignment={(id) => {
          setInbox((i) => ({ ...i, open: false }));
          setAssignmentId(id);
        }}
      />
    </div>
  );
}

function whenLabel(session: Session, now: Date): string {
  if (session.start <= now) return 'Happening now';
  const minutes = Math.round((session.start.getTime() - now.getTime()) / 60_000);
  if (minutes < 60) return `Starts in ${minutes} min`;
  return `Next class · ${relativeDay(session.start, now)}`;
}

function NextUp({ session, now }: { session: Session | undefined; now: Date }) {
  const course = session && (getCourse(session.slot.courseId) as StudioCourse | undefined);
  if (!session || !course) return null;
  const { slot } = session;
  return (
    <section className={styles.next} aria-labelledby="next-title">
      <Photo id={course.image} priority sizes="(min-width: 64rem) 46rem, 100vw" alt="" className={styles.nextPhoto} />
      <div className={styles.nextText}>
        <p className={styles.kicker}>{whenLabel(session, now)}</p>
        <h2 id="next-title" className="display-m">
          {course.title}
        </h2>
        <p className={styles.nextMeta}>
          {slot.start} to {slot.end} · {slot.room}
        </p>
        <ButtonLink to={`/my/courses/${course.id}`} variant="inverse" className={styles.nextAction}>
          Open course
        </ButtonLink>
      </div>
    </section>
  );
}

function CourseCard({ course }: { course: Course }) {
  const completed = useStore((s) => s.completed)[course.id];
  const progress = courseProgress(course, completed);
  return (
    <Link to={`/my/courses/${course.id}`} viewTransition className={styles.course}>
      <ItemImage item={course} ratio={4 / 3} sizes="(min-width: 64rem) 16rem, 46vw" className={styles.coursePhoto} />
      <span className={styles.courseTitle}>{course.title}</span>
      <ProgressBar value={progress.percent} label={`${course.title} progress`} />
      <span className="meta">
        {progress.done === progress.total
          ? `All ${course.format === 'library' ? 'chapters' : 'lessons'} done`
          : `${progress.done} of ${progress.total} ${course.format === 'library' ? 'chapters' : 'lessons'}`}
      </span>
    </Link>
  );
}

function Booked({ registrations, appointments, now }: { registrations: string[]; appointments: { id: string; startsAt: string; topic: string }[]; now: Date }) {
  const sessions = appointments
    .map((a) => ({ ...a, date: new Date(a.startsAt) }))
    .filter((a) => a.date.getTime() > now.getTime())
    .sort((a, b) => a.date.getTime() - b.date.getTime());
  const reserved = registrations
    .map(getItem)
    .filter((e): e is EventItem => e?.kind === 'event')
    .sort((a, b) => a.inDays - b.inDays);
  if (sessions.length === 0 && reserved.length === 0) return null;

  return (
    <section aria-labelledby="booked-title">
      <SectionHeader id="booked-title" title="Booked" />
      <ul className={styles.booked}>
        {sessions.map((a) => (
          <li key={a.id}>
            <DateBlock date={a.date} />
            <span className={styles.bookedText}>
              <b>Advising · {a.topic}</b>
              <span className="meta">
                {daysBetween(now, a.date) < 7 ? `${relativeDay(a.date, now)} · ` : ''}
                {a.date.toTimeString().slice(0, 5)}
              </span>
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                actions.cancelAppointment(a.id);
                showToast('Advising session cancelled');
              }}
            >
              Cancel
            </Button>
          </li>
        ))}
        {reserved.map((event) => {
          const date = addDays(now, event.inDays);
          return (
            <li key={event.id}>
              <DateBlock date={date} />
              <Link to={`/events/${event.id}`} viewTransition className={styles.bookedText}>
                <b>{event.title}</b>
                <span className="meta">
                  {event.start} · {event.place}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function DateBlock({ date }: { date: Date }) {
  return (
    <span className={styles.dateBlock}>
      <b>{date.getDate()}</b>
      {formatMonthShort(date)}
    </span>
  );
}
