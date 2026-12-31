import { Compass, GraduationCap, UserCircle } from '@phosphor-icons/react';
import { Link, useLocation } from 'react-router';
import styles from './TabBar.module.css';

const tabs = [
  {
    to: '/',
    label: 'Discover',
    Icon: Compass,
    owns: (path: string) => path === '/' || /^\/(search|programs|courses|events|stories|opportunities|schools)(\/|$)/.test(path),
  },
  { to: '/my', label: 'My University', Icon: GraduationCap, owns: (path: string) => path === '/my' || path.startsWith('/my/') },
  { to: '/profile', label: 'Profile', Icon: UserCircle, owns: (path: string) => path === '/profile' || path.startsWith('/profile/') },
];

export function TabBar() {
  const { pathname } = useLocation();

  return (
    <nav aria-label="Primary" className={styles.bar}>
      <ul className={styles.list}>
        {tabs.map(({ to, label, Icon, owns }) => {
          const active = owns(pathname);
          return (
            <li key={to}>
              <Link
                to={to}
                viewTransition
                className={styles.tab}
                data-active={active || undefined}
                aria-current={active ? (pathname === to ? 'page' : 'true') : undefined}
                onClick={(event) => {
                  // Tapping the current tab again returns to the top, as native apps do.
                  if (pathname !== to) return;
                  event.preventDefault();
                  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
                }}
              >
                <span className={styles.icon}>
                  <Icon size={26} weight={active ? 'fill' : 'regular'} aria-hidden />
                </span>
                <span className={styles.label}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
