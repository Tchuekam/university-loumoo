import { createBrowserRouter, createHashRouter, type RouteObject } from 'react-router';
import { DiscoverPage } from '../features/discover/DiscoverPage';
import type { Kind } from '../data/types';
import { Mark } from '../components/Logo';
import { AppShell } from './AppShell';
import { NotFound, RouteError } from './ErrorPage';

const detail = (path: string, kind: Kind): RouteObject => ({
  path,
  lazy: async () => {
    const { DetailPage } = await import('../features/detail/DetailPage');
    return { Component: () => <DetailPage kind={kind} /> };
  },
});

const routes: RouteObject[] = [
  {
    element: <AppShell />,
    // Seen only if a direct link to an inner screen is slow to load.
    HydrateFallback: () => (
      <div className="splash" role="status" aria-label="Loading">
        <Mark size={56} />
      </div>
    ),
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, element: <DiscoverPage /> },
          { path: 'search', lazy: async () => ({ Component: (await import('../features/search/SearchPage')).SearchPage }) },
          detail('programs/:id', 'program'),
          detail('courses/:id', 'course'),
          detail('events/:id', 'event'),
          detail('stories/:id', 'story'),
          detail('opportunities/:id', 'opportunity'),
          detail('schools/:id', 'school'),
          { path: 'my', lazy: async () => ({ Component: (await import('../features/my/MyPage')).MyPage }) },
          { path: 'my/timetable', lazy: async () => ({ Component: (await import('../features/my/TimetablePage')).TimetablePage }) },
          { path: 'my/record', lazy: async () => ({ Component: (await import('../features/my/RecordPage')).RecordPage }) },
          { path: 'my/courses/:courseId', lazy: async () => ({ Component: (await import('../features/my/CoursePage')).CoursePage }) },
          { path: 'my/courses/:courseId/lessons/:lessonId', lazy: async () => ({ Component: (await import('../features/my/LessonPage')).LessonPage }) },
          { path: 'my/courses/:courseId/chapters/:chapterId', lazy: async () => ({ Component: (await import('../features/learn/ChapterPage')).ChapterPage }) },
          { path: 'my/courses/:courseId/assessment', lazy: async () => ({ Component: (await import('../features/learn/AssessmentPage')).AssessmentPage }) },
          { path: 'profile', lazy: async () => ({ Component: (await import('../features/profile/ProfilePage')).ProfilePage }) },
          { path: 'profile/saved', lazy: async () => ({ Component: (await import('../features/profile/SavedPage')).SavedPage }) },
          { path: 'profile/certificates/:id', lazy: async () => ({ Component: (await import('../features/profile/CertificatePage')).CertificatePage }) },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
];

/** `VITE_ROUTER=hash` builds a copy that works from any static host or path. */
export const router =
  import.meta.env.VITE_ROUTER === 'hash'
    ? createHashRouter(routes)
    : createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });
