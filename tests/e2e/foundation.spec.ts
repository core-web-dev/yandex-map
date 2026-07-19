import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('renders an accessible, error-free project foundation', async ({ page, request }) => {
  const browserDiagnostics: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      browserDiagnostics.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on('pageerror', (error) => {
    browserDiagnostics.push(`pageerror: ${error.message}`);
  });

  const serverResponse = await request.get('/');
  const serverHtml = await serverResponse.text();

  expect(serverResponse.status()).toBe(200);
  expect(serverHtml).toMatch(/<h1[^>]*\bid="project-title"[^>]*>Yandex Map<\/h1>/u);

  await page.goto('/');

  await expect(page).toHaveTitle('Yandex Map — project foundation');
  await expect(page.getByRole('heading', { level: 1, name: 'Yandex Map' })).toBeVisible();
  await expect(
    page.getByRole('list', { name: 'Project quality gates' }).getByRole('listitem'),
  ).toHaveCount(3);

  const accessibilityResult = await new AxeBuilder({ page }).analyze();

  expect(accessibilityResult.violations).toEqual([]);
  expect(browserDiagnostics).toEqual([]);
});
