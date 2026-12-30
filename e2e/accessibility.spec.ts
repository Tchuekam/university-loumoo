import AxeBuilder from '@axe-core/playwright';
import { expect, routes, test } from './fixtures';

async function violations(page: import('@playwright/test').Page) {
  // Let entrance animations finish so contrast is measured on the final colours.
  await page.waitForTimeout(700);
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`);
}

for (const theme of ['light', 'dark'] as const) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme });

    for (const route of routes) {
      test(`has no detectable accessibility violations on ${route}`, async ({ page }) => {
        await page.goto(route);
        expect(await violations(page)).toEqual([]);
      });
    }
  });
}

test('keeps open sheets accessible', async ({ page }) => {
  await page.goto('/programs/ba-architecture');
  await page.getByRole('button', { name: 'Apply for this program' }).click();
  expect(await violations(page)).toEqual([]);
  await page.goto('/my');
  await page.getByRole('button', { name: /^Notifications/ }).click();
  expect(await violations(page)).toEqual([]);
  await page.goto('/my');
  await page.getByRole('button', { name: /Problem set 4/ }).click();
  expect(await violations(page)).toEqual([]);
});

test('can be used from the keyboard', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Keyboard order is checked on desktop.');
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});
