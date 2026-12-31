import { CalendarPlus, Check, Export } from '@phosphor-icons/react';
import { lazy, Suspense, useState, type CSSProperties, type ReactNode } from 'react';
import { useParams } from 'react-router';
import { openSheet } from '../../app/sheets';
import { NotFound } from '../../app/ErrorPage';
import { Button, ButtonLink, IconButton } from '../../components/Button';
import { Art, ItemImage } from '../../components/Art';
import { Masonry } from '../../components/Masonry';
import { Photo } from '../../components/Photo';
import { PinCard, pinWeight } from '../../components/PinCard';
import { SaveButton } from '../../components/SaveButton';
import { Sheet } from '../../components/Sheet';
import { showToast } from '../../components/toast';
import { useSharedName } from '../../components/transition';
import { Avatar, BackButton, Row, RowList, SectionHeader } from '../../components/ui';
import { catalog, courses, getCourse, getItem, getSchool, itemPath, lessonCount, programs } from '../../data/catalog';
import { addDays, atTime, formatFullDate, formatLongDate, upcomingIntakes } from '../../data/dates';
import { actions, useStore, visibleApplications } from '../../data/store';
import { demoStudent } from '../../data/student';
import type { CatalogItem, Course, EventItem, Kind, Opportunity, Program, School, Story, StudioCourse } from '../../data/types';
import { images } from '../../data/images.gen';
import { downloadCalendar } from '../../lib/files';
import { blockedInPreview } from '../../components/preview';
import { useDocumentTitle, useNow } from '../../lib/hooks';
import { ApplySheet } from './ApplySheet';
import styles from './DetailPage.module.css';

const CourseOverview = lazy(() => import('../learn/CourseOverview'));

export function DetailPage({ kind }: { kind: Kind }) {
  const { id } = useParams();
  const item = getItem(id);
  // A new key per item resets sheets and form state when browsing between items.
  return item && item.kind === kind ? <Detail key={item.id} item={item} /> : <NotFound />;
}

const kindName: Record<Kind, string> = {
  program: 'Degree program',
  course: 'Course',
  event: 'Event',
  story: 'Campus story',
  opportunity: 'Funding and exchange',
  school: 'School',
};

function Detail({ item }: { item: CatalogItem }) {
  useDocumentTitle(item.title);
  const now = useNow(60_000);
  const shared = useSharedName(itemPath(item));
  const school = item.kind === 'school' ? undefined : getSchool(item.school);
  const eyebrow = [item.kind === 'opportunity' ? item.type : item.kind === 'story' ? item.category : kindName[item.kind], school?.short]
    .filter((part, i, all) => part && all.indexOf(part) === i)
    .join(' · ');

  const tools = (
    <div className={styles.tools}>
      <SaveButton id={item.id} title={item.title} />
      <ShareButton title={item.title} />
    </div>
  );

  return (
    <article className={styles.detail}>
      <div className={styles.layout}>
        {item.kind === 'opportunity' ? (
          <div className={styles.banner}>
            <BackButton fallback="/" tone="overlay" className={styles.back} />
            {tools}
            <p className={styles.bannerValue}>{item.value}</p>
          </div>
        ) : (
          <div className={styles.media}>
            <div className={styles.frame} style={{ viewTransitionName: shared } as CSSProperties}>
              {item.image ? (
                <Photo id={item.image} priority sizes="(min-width: 64rem) 36rem, 100vw" className={styles.photo} />
              ) : item.kind === 'course' && item.format === 'library' ? (
                <Art school={item.school} motif={item.motif} mark={item.code} className={styles.photo} />
              ) : item.kind === 'school' ? (
                <Art school={item.id} className={styles.photo} />
              ) : null}
            </div>
            <BackButton fallback="/" tone="overlay" className={styles.back} />
            {tools}
          </div>
        )}

        <div className={styles.content}>
          <header className={styles.header}>
            <p className="overline">{eyebrow}</p>
            <h1 className="display-l">{item.title}</h1>
            <p className="lead">{item.summary}</p>
            {item.kind === 'story' && <p className="meta">{item.minutes} min read</p>}
          </header>
          <Body item={item} now={now} />
        </div>
      </div>

      <Related item={item} now={now} />
    </article>
  );
}

function ShareButton({ title }: { title: string }) {
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        showToast('Link copied');
      }
    } catch (error) {
      if ((error as DOMException).name !== 'AbortError') showToast('Could not share this page');
    }
  };
  return (
    <IconButton tone="overlay" label={`Share ${title}`} onClick={share}>
      <Export size={20} aria-hidden />
    </IconButton>
  );
}

function Facts({ facts }: { facts: [string, string][] }) {
  return (
    <dl className={styles.facts}>
      {facts.map(([term, value]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The screen's one primary action: docked above the tab bar on phones. */
function ActionBar({ children }: { children: ReactNode }) {
  return <div className={styles.actionBar}>{children}</div>;
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.block}>
      <h2 className="title">{title}</h2>
      {children}
    </section>
  );
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="prose">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className={styles.checklist}>
      {items.map((text) => (
        <li key={text}>
          <Check size={18} weight="bold" aria-hidden />
          {text}
        </li>
      ))}
    </ul>
  );
}

function Body({ item, now }: { item: CatalogItem; now: Date }) {
  switch (item.kind) {
    case 'program':
      return <ProgramBody program={item} now={now} />;
    case 'course':
      return item.format === 'library' ? (
        <Suspense fallback={<p className={`secondary ${styles.block}`}>Loading the syllabus…</p>}>
          <CourseOverview course={item} />
        </Suspense>
      ) : (
        <CourseBody course={item} />
      );
    case 'event':
      return <EventBody event={item} now={now} />;
    case 'story':
      return <StoryBody story={item} />;
    case 'opportunity':
      return <OpportunityBody opportunity={item} now={now} />;
    case 'school':
      return <SchoolBody school={item} />;
  }
}

function ProgramBody({ program, now }: { program: Program; now: Date }) {
  const signedIn = useStore((s) => s.signedIn);
  const applied = visibleApplications(useStore((s) => s.applications), signedIn).some((a) => a.targetId === program.id);
  const enrolledHere = signedIn && demoStudent.programId === program.id;
  const [applying, setApplying] = useState(false);
  const taught = program.courseIds.map((id) => getCourse(id)).filter((c): c is Course => Boolean(c));

  return (
    <>
      <Facts
        facts={[
          ['Award', program.award],
          ['Duration', `${program.years} years`],
          ['Study', program.mode],
          ['Next intake', upcomingIntakes(now)[0]!],
        ]}
      />
      <ActionBar>
        {enrolledHere ? (
          <ButtonLink to="/my" block>
            You’re enrolled. Open My University
          </ButtonLink>
        ) : applied ? (
          <ButtonLink to="/profile" variant="secondary" block>
            Application saved. View status
          </ButtonLink>
        ) : (
          <Button block onClick={() => setApplying(true)}>
            Apply for this program
          </Button>
        )}
      </ActionBar>
      <Block title="About the program">
        <Prose paragraphs={program.body} />
      </Block>
      <Block title="What you will do">
        <Checklist items={program.highlights} />
      </Block>
      <Block title="Where it can take you">
        <ul className={styles.tags}>
          {program.careers.map((career) => (
            <li key={career}>{career}</li>
          ))}
        </ul>
      </Block>
      <Block title="Courses you will meet">
        <RowList>
          {taught.map((course) => (
            <Row
              key={course.id}
              to={itemPath(course)}
              icon={<ItemImage item={course} ratio={1} sizes="3rem" className={styles.rowThumb} />}
              title={course.title}
              detail={courseLength(course)}
            />
          ))}
        </RowList>
      </Block>
      <ApplySheet target={program} open={applying} onClose={() => setApplying(false)} />
    </>
  );
}

function courseLength(course: Course): string {
  return course.format === 'library' ? `${course.chapterIds.length} chapters · ${course.level}` : `${course.weeks} weeks · ${course.level}`;
}

function CourseBody({ course }: { course: StudioCourse }) {
  const signedIn = useStore((s) => s.signedIn);
  const enrolled = useStore((s) => s.enrolled).includes(course.id);
  const [confirming, setConfirming] = useState(false);

  return (
    <>
      <Facts
        facts={[
          ['Length', `${course.weeks} weeks`],
          ['Level', course.level],
          ['Time', `${course.hoursPerWeek} hours a week`],
          ['Credits', String(course.credits)],
        ]}
      />
      <ActionBar>
        {signedIn && enrolled ? (
          <ButtonLink to={`/my/courses/${course.id}`} block>
            Open course
          </ButtonLink>
        ) : (
          <Button block onClick={() => (signedIn ? setConfirming(true) : openSheet('sign-in'))}>
            Enroll in this course
          </Button>
        )}
      </ActionBar>
      <Block title="What you will learn">
        <Checklist items={course.outcomes} />
      </Block>
      <Block title={`Syllabus, ${lessonCount(course)} lessons`}>
        <ol className={styles.syllabus}>
          {course.modules.map((module, index) => (
            <li key={module.title}>
              <p className="overline">
                Module {index + 1} · {module.title}
              </p>
              <ul>
                {module.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <span>{lesson.title}</span>
                    <span className="meta">{lesson.minutes} min</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Block>
      <Block title="Taught by">
        <Row icon={<Avatar name={course.instructor.replace(/^\S+\.\s*/, '')} photo={null} />} title={course.instructor} detail={getSchool(course.school)?.title} />
      </Block>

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
          {course.title} adds {course.credits} credits and about {course.hoursPerWeek} hours a week. It will appear in My University with its
          class times.
        </p>
      </Sheet>
    </>
  );
}

function EventBody({ event, now }: { event: EventItem; now: Date }) {
  const registered = useStore((s) => s.registrations).includes(event.id);
  const date = addDays(now, event.inDays);

  const addToCalendar = () =>
    blockedInPreview('Downloading') ||
    downloadCalendar(`${event.id}.ics`, [
      {
        uid: event.id,
        title: event.title,
        start: atTime(date, event.start),
        end: atTime(date, event.end),
        location: event.place,
        description: event.summary,
      },
    ]);

  return (
    <>
      <Facts
        facts={[
          ['Date', formatLongDate(date)],
          ['Time', `${event.start} to ${event.end}`],
          ['Place', event.place],
        ]}
      />
      <ActionBar>
        {registered ? (
          <div className={styles.pair}>
            <Button block onClick={addToCalendar} icon={<CalendarPlus size={20} aria-hidden />}>
              Add to calendar
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                actions.toggleRegistration(event.id);
                showToast('Reservation cancelled', { label: 'Undo', run: () => actions.toggleRegistration(event.id) });
              }}
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            block
            onClick={() => {
              actions.toggleRegistration(event.id);
              showToast('Your place is reserved');
            }}
          >
            Reserve a place
          </Button>
        )}
      </ActionBar>
      <Block title="What to expect">
        <Prose paragraphs={event.body} />
      </Block>
    </>
  );
}

function StoryBody({ story }: { story: Story }) {
  return (
    <>
      <div className={styles.story}>
        <Prose paragraphs={story.body} />
      </div>
      <ActionBar>
        <ButtonLink to="/events/open-day" block>
          See it on Open Day
        </ButtonLink>
      </ActionBar>
    </>
  );
}

function OpportunityBody({ opportunity, now }: { opportunity: Opportunity; now: Date }) {
  const signedIn = useStore((s) => s.signedIn);
  const applied = visibleApplications(useStore((s) => s.applications), signedIn).some((a) => a.targetId === opportunity.id);
  const [applying, setApplying] = useState(false);
  const deadline = addDays(now, opportunity.deadlineInDays);

  return (
    <>
      <Facts
        facts={[
          ['Value', opportunity.value],
          ['Apply by', formatFullDate(deadline)],
          ['Who can apply', opportunity.eligibility],
        ]}
      />
      <ActionBar>
        {applied ? (
          <ButtonLink to="/profile" variant="secondary" block>
            Application saved. View status
          </ButtonLink>
        ) : (
          <Button block onClick={() => setApplying(true)}>
            Apply now
          </Button>
        )}
      </ActionBar>
      <Block title="Details">
        <Prose paragraphs={opportunity.body} />
        <Button
          variant="outline"
          size="sm"
          className={styles.inlineButton}
          icon={<CalendarPlus size={18} aria-hidden />}
          onClick={() =>
            blockedInPreview('Downloading') ||
            downloadCalendar(`${opportunity.id}-deadline.ics`, [
              { uid: `${opportunity.id}-deadline`, title: `Deadline: ${opportunity.title}`, start: atTime(deadline, '17:00'), end: atTime(deadline, '18:00') },
            ])
          }
        >
          Add deadline to calendar
        </Button>
      </Block>
      <ApplySheet target={opportunity} open={applying} onClose={() => setApplying(false)} />
    </>
  );
}

function SchoolBody({ school }: { school: School }) {
  const degrees = programs.filter((p) => p.school === school.id);
  const taught = courses.filter((c) => c.school === school.id);
  return (
    <>
      <Block title="How we teach">
        <Prose paragraphs={school.body} />
      </Block>
      <Block title="Degrees and courses">
        <RowList>
          {[...degrees, ...taught].map((entry) => (
            <Row
              key={entry.id}
              to={itemPath(entry)}
              icon={<ItemImage item={entry} ratio={1} sizes="3rem" className={styles.rowThumb} />}
              title={entry.title}
              detail={entry.kind === 'program' ? `${entry.award} · ${entry.years} years` : courseLength(entry)}
            />
          ))}
        </RowList>
      </Block>
      <ActionBar>
        <ButtonLink to="/events/open-day" block>
          Meet the school on Open Day
        </ButtonLink>
      </ActionBar>
    </>
  );
}

function Related({ item, now }: { item: CatalogItem; now: Date }) {
  const school = item.kind === 'school' ? item.id : item.school;
  const sceneOf = (entry: CatalogItem) => (entry.image ? images[entry.image].scene : null);
  const shown = new Set([sceneOf(item)]);
  const related = catalog
    .filter((other) => other.id !== item.id && other.kind !== 'school' && !(item.kind === 'school' && (other.kind === 'program' || other.kind === 'course')))
    .map((other) => ({
      other,
      rank: (other.kind !== 'school' && other.school === school && school ? 2 : 0) + (other.kind === item.kind ? 1 : 0),
    }))
    .sort((a, b) => b.rank - a.rank)
    .map((r) => r.other)
    // Two crops of one photograph side by side read as a mistake.
    .filter((other) => {
      const scene = sceneOf(other);
      if (scene === null) return true;
      if (shown.has(scene)) return false;
      shown.add(scene);
      return true;
    })
    .slice(0, 6);

  return (
    <section className={`page ${styles.related}`} aria-labelledby="related-title">
      <SectionHeader id="related-title" title="More to explore" />
      <Masonry
        entries={related.map((other) => ({ key: other.id, weight: pinWeight(other), node: <PinCard item={other} now={now} showKind /> }))}
      />
    </section>
  );
}
