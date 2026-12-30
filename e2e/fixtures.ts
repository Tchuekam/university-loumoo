import { expect, test as base } from '@playwright/test';

/** Every test also fails on console errors, page errors and failed requests. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error' || message.type() === 'warning') problems.push(message.text());
      });
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('response', (response) => {
        if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export const routes = [
  '/',
  '/?topic=programs',
  '/search?q=design',
  '/programs/bsc-computer-science',
  '/courses/human-anatomy',
  '/events/open-day',
  '/stories/late-library',
  '/opportunities/merit-scholarship',
  '/schools/design',
  '/my',
  '/my/timetable',
  '/my/record',
  '/my/courses/algorithms',
  '/my/courses/algorithms/lessons/dynamic',
  '/profile',
  '/profile/saved',
  '/profile/certificates/deans-list',
];
