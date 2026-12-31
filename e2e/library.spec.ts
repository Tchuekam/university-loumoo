/** The long-form courses, driven through the real interface. */
import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { expect, test } from './fixtures';

const course = parse(readFileSync('content/courses/ai-agents/course.yaml', 'utf8')) as {
  title: string;
  exam: { q: string; options: string[]; answer: number }[];
};

async function enroll(page: Page, id = 'ai-agents') {
  await page.goto(`/courses/${id}`);
  await page.getByRole('button', { name: 'Enroll in this course' }).click();
  await page.getByRole('button', { name: 'Confirm enrollment' }).click();
  await page.getByRole('link', { name: 'Open course' }).click();
  await expect(page.getByText(/^0 of \d+ chapters complete$/)).toBeVisible();
}

async function sidewaysScroll(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
}

async function violations(page: Page) {
  // Let entrance animations finish so contrast is measured on the final colours.
  await page.waitForTimeout(700);
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`);
}

test('shows the syllabus before enrollment and keeps chapters for students', async ({ page }) => {
  await page.goto('/courses/ai-agents');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(course.title);
  await expect(page.getByRole('heading', { name: 'Syllabus' })).toBeVisible();
  await expect(page.getByText('12 chapters', { exact: true })).toBeVisible();
  await page.goto('/my/courses/ai-agents/chapters/memory');
  await expect(page).toHaveURL('/courses/ai-agents');
});

test('reads a chapter, takes its check and moves to the next', async ({ page }) => {
  await enroll(page);
  await page.getByRole('link', { name: 'Start chapter 1' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByText('Chapter 1 of 12')).toBeVisible();

  const check = page.getByRole('region', { name: 'Knowledge check' });
  for (const question of await check.getByRole('group').all()) await question.getByRole('radio').first().check();
  await check.getByRole('button', { name: 'Check my answers' }).click();
  await expect(check.getByRole('status')).toContainText('correct.');

  await page.getByRole('button', { name: 'Mark chapter complete' }).click();
  await page.getByRole('link', { name: 'Completed. Next chapter' }).click();
  await expect(page.getByText('Chapter 2 of 12')).toBeVisible();
  await page.goto('/my/courses/ai-agents');
  await expect(page.getByText('1 of 12 chapters complete')).toBeVisible();
});

test('marks the final assessment', async ({ page }) => {
  await enroll(page);
  await page.getByRole('link', { name: new RegExp(`${course.exam.length} questions on the whole course`) }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Final assessment' })).toBeVisible();
  const questions = page.getByRole('group');
  await expect(questions).toHaveCount(course.exam.length);
  for (const [i, question] of course.exam.entries()) {
    await questions.nth(i).getByRole('radio').nth(question.answer).check();
  }
  await page.getByRole('button', { name: 'Check my answers' }).click();
  await expect(page.getByText(`${course.exam.length} of ${course.exam.length} correct.`)).toBeVisible();
  await expect(page.getByText('You passed: the pass mark is 70%.')).toBeVisible();
});

for (const theme of ['light', 'dark'] as const) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme });

    test('has accessible course pages that fit the screen', async ({ page }) => {
      // Reading a long chapter takes axe a while.
      test.slow();
      await page.goto('/courses/ai-agents');
      expect(await violations(page)).toEqual([]);
      await enroll(page);
      expect(await violations(page)).toEqual([]);
      expect(await sidewaysScroll(page)).toBeLessThanOrEqual(0);
      // Chapters with the widest tables, diagrams, code and formulas.
      for (const chapter of ['what-is-an-agent', 'retrieval', 'security', 'deploying-and-operating']) {
        await page.goto(`/my/courses/ai-agents/chapters/${chapter}`);
        await expect(page.getByRole('region', { name: 'Knowledge check' })).toBeVisible();
        expect(await violations(page), chapter).toEqual([]);
        expect(await sidewaysScroll(page), chapter).toBeLessThanOrEqual(0);
      }
      await page.goto('/my/courses/ai-agents/assessment');
      await expect(page.getByRole('heading', { level: 1, name: 'Final assessment' })).toBeVisible();
      expect(await violations(page)).toEqual([]);
    });

    test('lays out ledger tables, matrices and formulas on every screen', async ({ page }) => {
      test.slow();
      await enroll(page, 'accounting-fundamentals');
      for (const chapter of ['the-accounting-equation', 'accruals-and-adjustments', 'cash-flows']) {
        await page.goto(`/my/courses/accounting-fundamentals/chapters/${chapter}`);
        await expect(page.getByRole('region', { name: 'Knowledge check' })).toBeVisible();
        expect(await violations(page), chapter).toEqual([]);
        expect(await sidewaysScroll(page), chapter).toBeLessThanOrEqual(0);
        const clipped = await page
          .locator('.chapter .table-wrap, .chapter .math-block')
          .evaluateAll((boxes) => boxes.filter((box) => box.scrollWidth - box.clientWidth > 1).map((box) => box.textContent?.slice(0, 40)));
        expect(clipped, chapter).toEqual([]);
      }
    });
  });
}
