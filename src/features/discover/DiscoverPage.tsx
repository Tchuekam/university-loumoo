import { BookmarkSimple, MagnifyingGlass } from '@phosphor-icons/react';
import { useRef, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Button, ButtonLink } from '../../components/Button';
import { Wordmark } from '../../components/Logo';
import { sandboxed } from '../../components/preview';
import { ItemImage } from '../../components/Art';
import { Masonry, type MasonryEntry } from '../../components/Masonry';
import { Photo } from '../../components/Photo';
import { NoteCard, PinCard, PosterPin, pinWeight } from '../../components/PinCard';
import { SectionHeader } from '../../components/ui';
import { courses, events, getItem, itemPath, openSchools, opportunities, programs, stories } from '../../data/catalog';
import { addDays, formatMonthShort, upcomingIntakes } from '../../data/dates';
import { useStore } from '../../data/store';
import type { CatalogItem } from '../../data/types';
import { useDocumentTitle, useNow } from '../../lib/hooks';
import styles from './DiscoverPage.module.css';

const topics = [
  { id: 'all', label: 'For you' },
  { id: 'programs', label: 'Programs' },
  { id: 'courses', label: 'Courses' },
  { id: 'events', label: 'Events' },
  { id: 'campus', label: 'Campus life' },
  { id: 'funding', label: 'Funding' },
] as const;

type Topic = (typeof topics)[number]['id'];

const byTopic: Record<Exclude<Topic, 'all'>, CatalogItem[]> = {
  programs,
  courses,
  events: [...events].sort((a, b) => a.inDays - b.inDays),
  campus: stories,
  funding: opportunities,
};

/** The home feed, curated as three spreads with a section between each. */
const spreads = [
  ['bsc-computer-science', 'late-library', 'merit-scholarship', 'bsc-public-health', 'open-day', 'design-thinking', 'public-lecture', 'llb-law'],
  ['beng-renewable-energy', 'courtyard', 'note:studio', 'ba-architecture', 'machine-learning', 'poster:founders-table', 'academic-writing', 'semester-exchange'],
  ['bba-entrepreneurship', 'model-studio', 'algorithms', 'mooting', 'research-assistant', 'solar-installation', 'human-anatomy', 'entrepreneurial-finance', 'bsc-data-ai', 'rooftop-shift', 'poster:build-night'],
];

const notes: Record<string, { title: string; body: string; to: string; action: string }> = {
  'note:studio': {
    title: 'Studio courses meet every week.',
    body: 'A small group, a practicing mentor and something you made that week.',
    to: '/?topic=courses',
    action: 'Browse courses',
  },
};

function toEntries(ids: string[], now: Date, showKind: boolean, priorityCount = 0): MasonryEntry[] {
  return ids.flatMap((id, index) => {
    const note = notes[id];
    if (note) return [{ key: id, weight: 1.15, node: <NoteCard {...note} /> }];
    const poster = id.startsWith('poster:');
    const item = getItem(poster ? id.slice('poster:'.length) : id);
    if (!item) return [];
    if (poster && item.kind === 'event') return [{ key: id, weight: 1.3, node: <PosterPin item={item} now={now} /> }];
    return [{ key: id, weight: pinWeight(item), node: <PinCard item={item} now={now} showKind={showKind} priority={index < priorityCount} /> }];
  });
}

export function DiscoverPage() {
  useDocumentTitle('Discover');
  const now = useNow(60_000);
  const [params, setParams] = useSearchParams();
  const topic: Topic = topics.find((t) => t.id === params.get('topic'))?.id ?? 'all';
  const feedTop = useRef<HTMLDivElement>(null);

  const choose = (next: Topic, scroll: 'keep-bar' | 'to-feed') => {
    setParams(next === 'all' ? {} : { topic: next }, { replace: true, preventScrollReset: true });
    const bar = feedTop.current;
    if (!bar) return;
    // Show the new set from its first card if we are below the filter bar.
    if (scroll === 'to-feed' || bar.getBoundingClientRect().top < 0) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      bar.scrollIntoView({ behavior: calm || scroll === 'keep-bar' ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="page">
      <Masthead />
      <Hero now={now} onExplore={() => choose('programs', 'to-feed')} />

      <div ref={feedTop} className={styles.anchor} />
      <div className={styles.topics}>
        <div className={styles.topicScroll} role="group" aria-label="Filter the feed">
          {topics.map((t) => (
            <button key={t.id} type="button" className={styles.topic} aria-pressed={topic === t.id} onClick={() => choose(t.id, 'keep-bar')}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <section key={topic} className={styles.feed} aria-label={topics.find((t) => t.id === topic)!.label}>
        {topic === 'all' ? (
          <>
            <Masonry entries={toEntries(spreads[0]!, now, true, 2)} />
            <LibraryRail onAll={() => choose('courses', 'to-feed')} />
            <SchoolsRail />
            <Masonry entries={toEntries(spreads[1]!, now, true)} />
            <ComingUp now={now} />
            <Masonry entries={toEntries(spreads[2]!, now, true)} />
          </>
        ) : (
          <Masonry entries={toEntries(byTopic[topic].map((i) => i.id), now, false, 2)} />
        )}
      </section>

      <div className={styles.end}>
        <p className="display-m">Looking for something specific?</p>
        <ButtonLink to="/search" variant="secondary" icon={<MagnifyingGlass size={18} weight="bold" aria-hidden />}>
          Search the university
        </ButtonLink>
      </div>
    </div>
  );
}

function Masthead() {
  const savedCount = useStore((s) => s.saved.length);
  return (
    <>
      <header className={styles.masthead}>
        <Link to="/" aria-label="LOUMOO University home" className={styles.brand}>
          <Wordmark />
        </Link>
        <div className={styles.tools}>
          <Link to="/search" viewTransition className={styles.tool} aria-label="Search">
            <MagnifyingGlass size={24} aria-hidden />
          </Link>
          <Link to="/profile/saved" viewTransition className={styles.tool} aria-label={savedCount ? `Saved, ${savedCount} items` : 'Saved'}>
            <BookmarkSimple size={24} aria-hidden />
            {savedCount > 0 && <span className={styles.badge} aria-hidden />}
          </Link>
        </div>
      </header>
      {sandboxed && <p className={styles.preview}>Preview with sample content</p>}
    </>
  );
}

function Hero({ now, onExplore }: { now: Date; onExplore: () => void }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroMedia}>
        <Photo id="courtyard" priority sizes="(min-width: 64rem) 38rem, 100vw" alt="" className={styles.heroPhoto} />
      </div>
      <div className={styles.heroText}>
        <p className={styles.kicker}>Applications for {upcomingIntakes(now)[0]} are open</p>
        <h1 id="hero-title" className={styles.headline}>
          Learn what moves the world forward.
        </h1>
        <p className={styles.standfirst}>
          {numberWord(openSchools.length)} schools, studio and self-paced courses, and one advisor from your first week to graduation.
        </p>
        <div className={styles.heroActions}>
          <Button onClick={onExplore} className={styles.heroPrimary}>
            Explore programs
          </Button>
          <ButtonLink to="/events/open-day" variant="ghost" className={styles.heroSecondary}>
            Visit on Open Day
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen'];
const numberWord = (n: number) => words[n] ?? String(n);

/** Long-form courses a student can start today. */
function LibraryRail({ onAll }: { onAll: () => void }) {
  const library = courses.filter((c) => c.format === 'library');
  if (library.length === 0) return null;
  return (
    <section className={styles.section} aria-labelledby="library-title">
      <SectionHeader
        id="library-title"
        title="Study at your own pace"
        action={
          <button type="button" className={styles.all} onClick={onAll}>
            All courses
          </button>
        }
      />
      <ul className={styles.library}>
        {library.map((course, index) => (
          <li key={course.id} className="rise" style={{ '--delay': `${Math.min(index, 6) * 40}ms` } as CSSProperties}>
            <Link to={itemPath(course)} viewTransition className={styles.libraryCourse}>
              <ItemImage item={course} ratio={4 / 5} sizes="10rem" className={styles.cover} />
              <span className={styles.libraryTitle}>{course.title}</span>
              <span className="meta">
                {course.chapterIds.length} chapters · {course.level}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SchoolsRail() {
  return (
    <section className={styles.section} aria-labelledby="schools-title">
      <SectionHeader id="schools-title" title="Find your school" />
      <ul className={styles.schools}>
        {openSchools.map((school, index) => (
          <li key={school.id} className="rise" style={{ '--delay': `${Math.min(index, 8) * 40}ms` } as CSSProperties}>
            <Link to={`/schools/${school.id}`} viewTransition className={styles.school}>
              <ItemImage item={school} ratio={4 / 5} sizes="(min-width: 64rem) 12rem, 8rem" className={styles.arch} />
              <span>{school.short}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ComingUp({ now }: { now: Date }) {
  const upcoming = [...events].sort((a, b) => a.inDays - b.inDays);
  return (
    <section className={styles.section} aria-labelledby="coming-title">
      <SectionHeader id="coming-title" title="Coming up on campus" />
      <ul className={styles.agenda}>
        {upcoming.map((event) => {
          const date = addDays(now, event.inDays);
          return (
            <li key={event.id}>
              <Link to={`/events/${event.id}`} viewTransition className={styles.agendaItem}>
                <span className={styles.agendaDate}>
                  <b>{date.getDate()}</b>
                  {formatMonthShort(date)}
                </span>
                <span className={styles.agendaText}>
                  <span className={styles.agendaTitle}>{event.title}</span>
                  <span className="meta">
                    {event.start} · {event.place}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
