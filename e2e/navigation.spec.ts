import { expect, routes, test } from './fixtures';

test('has exactly three primary tabs and moves between them', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav.getByRole('link')).toHaveText(['Discover', 'My University', 'Profile']);

  await nav.getByRole('link', { name: 'My University' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Amara');
  await expect(nav.getByRole('link', { name: 'My University' })).toHaveAttribute('aria-current', 'page');

  await nav.getByRole('link', { name: 'Profile' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Amara Bello' })).toBeVisible();

  await nav.getByRole('link', { name: 'Discover' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Learn what moves the world');
});

test('keeps the owning tab highlighted on inner screens', async ({ page }) => {
  await page.goto('/events/open-day');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav.getByRole('link', { name: 'Discover' })).toHaveAttribute('aria-current', 'true');
  await page.goto('/my/timetable');
  await expect(nav.getByRole('link', { name: 'My University' })).toHaveAttribute('aria-current', 'true');
});

for (const route of routes) {
  test(`renders ${route} with one heading, no broken pictures and no sideways scroll`, async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    // Load lazy pictures, then check that none failed.
    const broken = await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
        window.scrollTo(0, y);
        await new Promise((r) => requestAnimationFrame(() => r(null)));
      }
      const images = [...document.images];
      images.forEach((i) => (i.loading = 'eager'));
      await Promise.all(images.map((i) => i.decode().catch(() => null)));
      return images.filter((i) => i.naturalWidth === 0).map((i) => i.src);
    });
    expect(broken).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });
}

test('explains an unknown address and offers the way home', async ({ page }) => {
  await page.goto('/programs/astrology');
  await expect(page.getByRole('heading', { name: 'This page wandered off campus' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to Discover' }).click();
  await expect(page).toHaveURL('/');
});

test('returns to the same place in the feed after opening a card', async ({ page }) => {
  await page.goto('/');
  // Note where the page is at the instant of the tap, after any scrolling to reach the card.
  await page.evaluate(() => {
    document.addEventListener('click', () => ((window as { tappedAt?: number }).tappedAt ??= window.scrollY), { capture: true });
  });
  await page.getByRole('link', { name: /Merit Scholarship/ }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'Merit Scholarship' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page).toHaveURL('/');
  const tappedAt = await page.evaluate(() => (window as { tappedAt?: number }).tappedAt!);
  expect(tappedAt).toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(tappedAt, -2);
});
