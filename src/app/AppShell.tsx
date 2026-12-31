import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { Toaster } from '../components/Toaster';
import { useStore } from '../data/store';
import { GlobalSheets } from './GlobalSheets';
import { closeSheet } from './sheets';
import { TabBar } from './TabBar';

/** Tab roots remember their scroll position when you switch between them. */
const tabRoots = ['/', '/my', '/profile'];

function useAppearance() {
  const theme = useStore((s) => s.prefs.theme);
  const reduceMotion = useStore((s) => s.prefs.reduceMotion);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.motion = reduceMotion ? 'reduced' : 'full';
    const paper = getComputedStyle(root).getPropertyValue('--paper').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paper || '#ffffff');
  }, [theme, reduceMotion]);
}

/** Fetches the other screens once the first one has settled, so switching is instant. */
function usePrefetch() {
  useEffect(() => {
    const load = () => {
      void import('../features/my/MyPage');
      void import('../features/profile/ProfilePage');
      void import('../features/detail/DetailPage');
    };
    // Safari has no requestIdleCallback.
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(load, { timeout: 5000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(load, 2500);
    return () => window.clearTimeout(id);
  }, []);
}

export function AppShell() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previous = useRef(pathname);
  useAppearance();
  usePrefetch();

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    closeSheet();
    // Move focus with the screen so keyboard and screen-reader users follow along.
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <TabBar />
      <GlobalSheets />
      <Toaster />
      <ScrollRestoration getKey={(location) => (tabRoots.includes(location.pathname) ? location.pathname : location.key)} />
    </>
  );
}
