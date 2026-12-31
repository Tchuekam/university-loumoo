import { Coins, MagnifyingGlass, X } from '@phosphor-icons/react';
import { ItemImage } from '../../components/Art';
import { useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router';
import { metaLine } from '../../components/PinCard';
import { BackButton } from '../../components/ui';
import { catalog, itemPath, openSchools } from '../../data/catalog';
import { searchCatalog } from '../../data/selectors';
import { actions, useStore } from '../../data/store';
import type { CatalogItem, Kind } from '../../data/types';
import { useDocumentTitle, useNow } from '../../lib/hooks';
import styles from './SearchPage.module.css';

const groupNames: Record<Kind, string> = {
  program: 'Programs',
  course: 'Courses',
  event: 'Events',
  opportunity: 'Funding and exchange',
  story: 'Campus stories',
  school: 'Schools',
};

const suggestions = ['Computer science', 'AI agents', 'Design', 'Scholarship', 'Open Day', 'Solar'];

export function SearchPage() {
  useDocumentTitle('Search');
  const now = useNow(60_000);
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const recent = useStore((s) => s.recentSearches);
  const input = useRef<HTMLInputElement>(null);
  const groups = useMemo(() => searchCatalog(catalog, query), [query]);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  const setQuery = (value: string) => setParams(value ? { q: value } : {}, { replace: true });
  const remember = () => actions.addRecentSearch(query);

  return (
    <div className="page narrow">
      <h1 className="visually-hidden">Search</h1>
      <form
        role="search"
        className={styles.bar}
        onSubmit={(event) => {
          event.preventDefault();
          remember();
          input.current?.blur();
        }}
      >
        <BackButton fallback="/" />
        <div className={styles.field}>
          <MagnifyingGlass size={20} aria-hidden />
          <input
            ref={input}
            type="search"
            aria-label="Search the university"
            placeholder="Programs, courses, events"
            enterKeyHint="search"
            autoComplete="off"
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('');
                input.current?.focus();
              }}
            >
              <X size={16} weight="bold" aria-hidden />
            </button>
          )}
        </div>
      </form>

      <p className="visually-hidden" role="status">
        {query ? `${count} ${count === 1 ? 'result' : 'results'}` : ''}
      </p>

      {!query && (
        <div className={styles.start}>
          {recent.length > 0 && (
            <section aria-labelledby="recent-title">
              <div className={styles.heading}>
                <h2 id="recent-title" className="title">
                  Recent
                </h2>
                <button type="button" className={styles.clear} onClick={actions.clearRecentSearches}>
                  Clear
                </button>
              </div>
              <Chips terms={recent} onPick={setQuery} />
            </section>
          )}
          <section aria-labelledby="try-title">
            <h2 id="try-title" className="title">
              Try searching for
            </h2>
            <Chips terms={suggestions} onPick={setQuery} />
          </section>
          <section aria-labelledby="browse-title">
            <h2 id="browse-title" className="title">
              Browse by school
            </h2>
            <ul className={styles.schools}>
              {openSchools.map((school) => (
                <li key={school.id}>
                  <Link to={itemPath(school)} viewTransition>
                    <ItemImage item={school} ratio={4 / 3} sizes="(min-width: 45rem) 14rem, 45vw" />
                    <span>{school.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {query && count === 0 && (
        <div className={styles.none}>
          <h2 className="display-m">Nothing matches “{query}”</h2>
          <p className="secondary">Try a school, a subject or one of these.</p>
          <Chips terms={suggestions} onPick={setQuery} />
        </div>
      )}

      {groups.map((group) => (
        <section key={group.kind} className={styles.group} aria-labelledby={`group-${group.kind}`}>
          <h2 id={`group-${group.kind}`} className="title">
            {groupNames[group.kind]}
          </h2>
          <ul>
            {group.items.map((item) => (
              <li key={item.id}>
                <Result item={item} now={now} onOpen={remember} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Chips({ terms, onPick }: { terms: string[]; onPick: (term: string) => void }) {
  return (
    <div className={styles.chips}>
      {terms.map((term) => (
        <button key={term} type="button" onClick={() => onPick(term)}>
          {term}
        </button>
      ))}
    </div>
  );
}

function Result({ item, now, onOpen }: { item: CatalogItem; now: Date; onOpen: () => void }) {
  return (
    <Link to={itemPath(item)} viewTransition className={styles.result} onClick={onOpen}>
      {item.kind === 'opportunity' ? (
        <span className={styles.icon}>
          <Coins size={26} aria-hidden />
        </span>
      ) : (
        <ItemImage item={item} ratio={1} sizes="4rem" className={styles.thumb} />
      )}
      <span className={styles.text}>
        <span className={styles.name}>{item.title}</span>
        <span className="meta">{metaLine(item, now)}</span>
      </span>
    </Link>
  );
}
