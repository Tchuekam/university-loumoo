import { ArrowUpRight } from '@phosphor-icons/react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { itemPath } from '../data/catalog';
import { addDays, formatDayMonthShort, formatMonth, formatMonthShort, formatWeekdayShort } from '../data/dates';
import { images } from '../data/images.gen';
import type { CatalogItem, EventItem, Opportunity } from '../data/types';
import { cx } from '../lib/cx';
import { ItemImage } from './Art';
import { SaveButton } from './SaveButton';
import styles from './PinCard.module.css';
import { markShared, useSharedName } from './transition';

export const PIN_SIZES = '(min-width: 64rem) 18rem, (min-width: 45rem) 31vw, 46vw';

/** Keeps tall crops from dominating and wide ones from disappearing. */
export function pinRatio(item: CatalogItem): number {
  // Drawn covers come in a few shapes, so a column of them does not look stamped out.
  if (!item.image) return [0.8, 1, 0.76][item.id.length % 3]!;
  const asset = images[item.image];
  return Math.min(1.34, Math.max(0.74, asset.width / asset.height));
}

export function pinWeight(item: CatalogItem): number {
  return item.kind === 'opportunity' ? 1.25 : 1 / pinRatio(item) + 0.36;
}

export function metaLine(item: CatalogItem, now: Date): string {
  switch (item.kind) {
    case 'program':
      return `${item.award} · ${item.years} years`;
    case 'course':
      return item.format === 'library' ? `${item.chapterIds.length} chapters · ${item.level}` : `${item.weeks} weeks · ${item.level}`;
    case 'story':
      return `${item.category} · ${item.minutes} min read`;
    case 'event': {
      const date = addDays(now, item.inDays);
      return `${formatWeekdayShort(date)} ${formatDayMonthShort(date)} · ${item.start}`;
    }
    case 'opportunity':
      return `Apply by ${formatDayMonthShort(addDays(now, item.deadlineInDays))}`;
    case 'school':
      return 'School';
  }
}

interface PinProps {
  item: CatalogItem;
  now: Date;
  priority?: boolean;
  /** Label like "Programme" shown before the meta line in mixed feeds. */
  showKind?: boolean;
}

const kindLabel: Record<CatalogItem['kind'], string> = {
  program: 'Degree',
  course: 'Course',
  event: 'Event',
  story: 'Story',
  opportunity: 'Funding',
  school: 'School',
};

export function PinCard({ item, now, priority, showKind }: PinProps) {
  if (item.kind === 'opportunity') return <OpportunityCard item={item} now={now} />;
  return <ImagePin item={item} now={now} priority={priority} showKind={showKind} />;
}

function ImagePin({ item, now, priority, showKind }: PinProps) {
  const path = itemPath(item);
  const shared = useSharedName(path);
  const eventDate = item.kind === 'event' ? addDays(now, item.inDays) : null;

  return (
    <article className={styles.pin}>
      <Link to={path} viewTransition className={styles.link} onClick={() => markShared(path)}>
        <span className={styles.media} style={{ viewTransitionName: shared } as CSSProperties}>
          <ItemImage item={item} ratio={pinRatio(item)} sizes={PIN_SIZES} priority={priority} />
          {eventDate && (
            <span className={styles.date} aria-hidden>
              <b>{eventDate.getDate()}</b>
              {formatMonthShort(eventDate)}
            </span>
          )}
        </span>
        <span className={cx(styles.title, item.kind === 'story' && styles.storyTitle)}>{item.title}</span>
        <span className="meta">
          {showKind && item.kind !== 'story' ? `${kindLabel[item.kind]} · ` : ''}
          {metaLine(item, now)}
        </span>
      </Link>
      <SaveButton id={item.id} title={item.title} className={styles.save} />
    </article>
  );
}

function OpportunityCard({ item, now }: { item: Opportunity; now: Date }) {
  const path = itemPath(item);
  return (
    <article className={styles.pin}>
      <Link to={path} viewTransition className={cx(styles.opportunity, styles[item.type])}>
        <span className={styles.opportunityKind}>{item.type}</span>
        <span className={styles.opportunityTitle}>{item.title}</span>
        <span className={styles.opportunityValue}>{item.value}</span>
        <span className={styles.opportunityFoot}>
          {metaLine(item, now)}
          <ArrowUpRight size={18} aria-hidden />
        </span>
      </Link>
      <SaveButton id={item.id} title={item.title} className={styles.save} />
    </article>
  );
}

/** An event set in type, used where one more photograph would repeat a scene already on screen. */
export function PosterPin({ item, now }: { item: EventItem; now: Date }) {
  const path = itemPath(item);
  const date = addDays(now, item.inDays);
  return (
    <article className={styles.pin}>
      <Link to={path} viewTransition className={styles.poster}>
        <span className={styles.posterKind}>Event</span>
        <span className={styles.posterDay}>{date.getDate()}</span>
        <span className={styles.posterMonth}>{formatMonth(date)}</span>
        <span className={styles.posterTitle}>{item.title}</span>
        <span className={styles.posterMeta}>
          {formatWeekdayShort(date)} {item.start} · {item.place}
        </span>
      </Link>
      <SaveButton id={item.id} title={item.title} className={styles.save} />
    </article>
  );
}

/** A short statement set in type, to give the eye a rest between pictures. */
export function NoteCard({ title, body, to, action }: { title: string; body: string; to: string; action: string }) {
  return (
    <Link to={to} viewTransition className={styles.note}>
      <span className={styles.noteTitle}>{title}</span>
      <span className={styles.noteBody}>{body}</span>
      <span className={styles.noteAction}>
        {action}
        <ArrowUpRight size={16} weight="bold" aria-hidden />
      </span>
    </Link>
  );
}
