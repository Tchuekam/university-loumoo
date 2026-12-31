import { ButtonLink } from '../../components/Button';
import { Masonry } from '../../components/Masonry';
import { Photo } from '../../components/Photo';
import { PinCard, pinWeight } from '../../components/PinCard';
import { BackButton, EmptyState } from '../../components/ui';
import { getItem } from '../../data/catalog';
import { useStore } from '../../data/store';
import type { CatalogItem } from '../../data/types';
import { useDocumentTitle, useNow } from '../../lib/hooks';
import styles from './SavedPage.module.css';

export function SavedPage() {
  useDocumentTitle('Saved');
  const saved = useStore((s) => s.saved);
  const now = useNow(60_000);
  // Newest first, ignoring anything no longer in the catalogue.
  const items = [...saved].reverse().map(getItem).filter((i): i is CatalogItem => Boolean(i));

  return (
    <div className="page">
      <header className={styles.header}>
        <BackButton fallback="/profile" />
        <h1 className="display-l">Saved</h1>
      </header>
      {items.length === 0 ? (
        <EmptyState
          art={<Photo id="lamp" ratio={1} sizes="14rem" alt="" className={styles.art} />}
          title="Nothing saved yet"
          body="Tap the bookmark on a program, event or story and it will wait for you here."
          action={<ButtonLink to="/">Explore Discover</ButtonLink>}
        />
      ) : (
        <Masonry entries={items.map((item) => ({ key: item.id, weight: pinWeight(item), node: <PinCard item={item} now={now} showKind /> }))} />
      )}
    </div>
  );
}
