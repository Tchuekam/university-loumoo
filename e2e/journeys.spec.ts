import { expect, test } from './fixtures';

test('filters the feed by topic and keeps the choice in the address', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Events', exact: true }).click();
  await expect(page).toHaveURL(/topic=events/);
  const feed = page.getByRole('region', { name: 'Events' });
  await expect(feed.getByRole('article')).toHaveCount(4);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Events', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('searches the university and remembers what was searched', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Search', exact: true }).click();
  await page.getByRole('searchbox').fill('solar');
  await expect(page.getByRole('link', { name: /Solar/ }).first()).toBeVisible();
  await page.getByRole('searchbox').fill('qqqq');
  await expect(page.getByRole('heading', { name: 'Nothing matches “qqqq”' })).toBeVisible();
});

test('saves an item and lists it in the collection', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Save Computer Science' }).first().click();
  await page.goto('/profile/saved');
  await expect(page.getByRole('link', { name: /Computer Science/ })).toBeVisible();
  await page.getByRole('button', { name: 'Remove Computer Science from saved' }).click();
  await expect(page.getByRole('heading', { name: 'Nothing saved yet' })).toBeVisible();
});

test('applies for a program and shows it in Profile', async ({ page }) => {
  await page.goto('/programs/ba-architecture');
  await page.getByRole('button', { name: 'Apply for this program' }).click();
  const sheet = page.getByRole('dialog', { name: 'Apply: Architecture' });

  await sheet.getByRole('button', { name: 'Continue' }).click();
  await expect(sheet.getByText('Choose when you want to start.')).toBeVisible();
  await sheet.getByRole('radio').first().check();
  await sheet.getByRole('button', { name: 'Continue' }).click();

  await sheet.getByLabel('Email').fill('not-an-email');
  await sheet.getByRole('button', { name: 'Continue' }).click();
  await expect(sheet.getByText('Enter an email address like name@example.com.')).toBeVisible();
  await sheet.getByLabel('Email').fill('amara.bello@students.loumoo.example');
  await sheet.getByRole('button', { name: 'Continue' }).click();

  await sheet.getByLabel('Why this program?').fill('I want to design public spaces that stay cool.');
  await sheet.getByRole('button', { name: 'Continue' }).click();
  await sheet.getByRole('button', { name: 'Submit application' }).click();

  await page.getByRole('link', { name: 'View applications' }).click();
  await expect(page.getByRole('heading', { name: 'Applications' })).toBeVisible();
  await page.getByRole('button', { name: 'Withdraw' }).click();
  await page.getByRole('button', { name: 'Withdraw application' }).click();
  await expect(page.getByRole('heading', { name: 'Applications' })).toHaveCount(0);
});

test('enrolls in a course, studies a lesson and leaves again', async ({ page }) => {
  await page.goto('/courses/mooting');
  await page.getByRole('button', { name: 'Enroll in this course' }).click();
  await page.getByRole('button', { name: 'Confirm enrollment' }).click();
  await page.getByRole('link', { name: 'Open course' }).click();

  await expect(page.getByText('0 of 6 lessons complete')).toBeVisible();
  await page.getByRole('link', { name: /^Start:/ }).click();
  await page.getByRole('button', { name: 'Mark as complete' }).click();
  await expect(page.getByRole('link', { name: 'Completed. Next lesson' })).toBeVisible();
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(page.getByText('1 of 6 lessons complete')).toBeVisible();

  await page.getByRole('button', { name: 'Leave this course' }).click();
  await page.getByRole('button', { name: 'Leave course' }).click();
  await expect(page).toHaveURL('/my');
});

test('sends a private course page to its public one', async ({ page }) => {
  await page.goto('/my/courses/mooting');
  await expect(page).toHaveURL('/courses/mooting');
});

test('submits an assignment and can withdraw it', async ({ page }) => {
  await page.goto('/my');
  await page.getByRole('button', { name: /Problem set 4/ }).click();
  const sheet = page.getByRole('dialog', { name: /Problem set 4/ });
  await expect(sheet.getByRole('button', { name: 'Submit assignment' })).toBeDisabled();
  await sheet.locator('input[type=file]').setInputFiles({ name: 'answers.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(2048) });
  await sheet.getByRole('button', { name: 'Submit assignment' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Assignment submitted' })).toBeVisible();

  await page.getByRole('button', { name: /Problem set 4.*Submitted/ }).click();
  await expect(sheet.getByText('answers.pdf · 2 KB')).toBeVisible();
  await sheet.getByRole('button', { name: 'Withdraw submission' }).click();
  await expect(sheet.getByRole('button', { name: 'Submit assignment' })).toBeVisible();
});

test('books advising and cancels it', async ({ page }) => {
  await page.goto('/my');
  await page.getByRole('button', { name: /Academic advising/ }).click();
  const sheet = page.getByRole('dialog', { name: 'Academic advising' });
  await sheet.getByRole('radio').first().check({ force: true });
  await sheet.getByRole('button', { name: 'Confirm session' }).click();
  await expect(page.getByRole('heading', { name: 'Booked' })).toBeVisible();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByRole('heading', { name: 'Booked' })).toHaveCount(0);
});

test('signs out, hides the student record and signs back in', async ({ page }) => {
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Profile' })).toBeVisible();
  await page.goto('/my/record');
  await expect(page).toHaveURL('/my');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Continue as demo student' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Amara');
});

test('remembers the appearance choice', async ({ page }) => {
  await page.goto('/profile');
  await page.getByRole('radio', { name: 'Dark' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('reserves an event place and offers a calendar file', async ({ page }) => {
  await page.goto('/events/open-day');
  await page.getByRole('button', { name: 'Reserve a place' }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Add to calendar' }).click();
  expect((await download).suggestedFilename()).toBe('open-day.ics');
});

test('closes a sheet with Escape and returns focus', async ({ page }) => {
  await page.goto('/my');
  const bell = page.getByRole('button', { name: /^Notifications/ });
  await bell.click();
  await expect(page.getByRole('dialog', { name: 'Notifications' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Notifications' })).toBeHidden();
  await expect(page.getByRole('button', { name: /^Notifications/ })).toBeFocused();
});
