import { useMemo, type CSSProperties, type ReactNode } from 'react';
import { distribute } from '../data/selectors';
import { useMediaQuery } from '../lib/hooks';
import styles from './Masonry.module.css';

export interface MasonryEntry {
  key: string;
  /** Approximate height relative to column width; used to balance columns. */
  weight: number;
  node: ReactNode;
}

export function useColumnCount(): number {
  const tablet = useMediaQuery('(min-width: 45rem)');
  const desktop = useMediaQuery('(min-width: 64rem)');
  return desktop ? 4 : tablet ? 3 : 2;
}

export function Masonry({ entries, columns }: { entries: MasonryEntry[]; columns?: number }) {
  const auto = useColumnCount();
  const count = columns ?? auto;
  const placed = useMemo(() => distribute(entries, count), [entries, count]);

  return (
    <div className={styles.grid} style={{ '--columns': count } as CSSProperties}>
      {placed.map((column, index) => (
        <div key={index} className={styles.column}>
          {column.map((entry, row) => (
            <div key={entry.key} className="rise" style={{ '--delay': `${Math.min(row, 3) * 60 + index * 30}ms` } as CSSProperties}>
              {entry.node}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
