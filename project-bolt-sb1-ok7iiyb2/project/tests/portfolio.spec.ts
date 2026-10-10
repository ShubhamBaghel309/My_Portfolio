import { test, expect } from '@playwright/test';

test('portfolio renders without errors, placeholder links, or overflow', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle(/Shubham Baghel/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Making AI');
  await expect(page.locator('.project-card')).toHaveCount(4);
  await expect(page.getByText('₹75,000').first()).toBeVisible();
  await expect(page.getByText('My Most Impactful Projects')).toBeVisible();
  await expect(page.getByText('IndiaMART', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('prognovahealth.com', { exact: false }).first()).toBeVisible();
  expect(await page.locator('a[href="#"]').count()).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  if (testInfo.project.name === 'desktop') await expect(page.getByRole('button', { name: 'Open navigation' })).toBeHidden();
  else await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible();
  const photo = page.locator('.recognition-photo img');
  await photo.scrollIntoViewIfNeeded();
  await expect.poll(() => photo.evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0)).toBe(true);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('#home').screenshot({ path: testInfo.outputPath('hero.png') });
  await page.locator('#recognition').screenshot({ path: testInfo.outputPath('recognition.png') });
  await page.locator('#contact').screenshot({ path: testInfo.outputPath('contact.png') });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.screenshot({ path: testInfo.outputPath('full-page.png'), fullPage: true });
  expect(errors).toEqual([]);
});

test('project details trap focus, close with Escape, and restore focus', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Explore project', exact: true }).first();
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('Slot F1 0.985');
  for (let index = 0; index < 8; index++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  const visual = page.getByRole('button', { name: 'Explore A shopping assistant that understands.' });
  await visual.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(visual).toBeFocused();
});

test('layout fits narrow phones, tablets, and wide screens', async ({ page }) => {
  await page.goto('/');
  for (const width of [320, 390, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('all four projects have loaded images and reachable details', async ({ page }, testInfo) => {
  await page.goto('/');
  const projectImages = page.locator('.project-cover-img');
  await expect(projectImages).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    const img = projectImages.nth(i);
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0)).toBe(true);
  }
  for (const button of await page.getByRole('button', { name: 'Explore project', exact: true }).all()) {
    await button.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    await page.getByRole('button', { name: 'Close project details' }).click();
  }
  await page.getByText('Earlier explorations', { exact: false }).click();
  await expect(page.locator('.archive-grid > a')).toHaveCount(6);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.locator('#projects').screenshot({ path: testInfo.outputPath('projects.png') });
});

test('form validates before Firebase requests and resume is available', async ({ page, request }) => {
  let firestoreRequests = 0;
  await page.route('**/*firestore.googleapis.com/**', route => { firestoreRequests++; return route.abort(); });
  await page.goto('/');
  await page.getByRole('button', { name: 'Send message' }).click();
  expect(await page.locator('#name').evaluate(el => (el as HTMLInputElement).validity.valueMissing)).toBe(true);
  await page.getByLabel('Your name').fill('Portfolio test');
  await page.getByLabel('Email address').fill('invalid');
  await page.getByLabel('Your message').fill('Testing client-side validation only.');
  await page.getByRole('button', { name: 'Send message' }).click();
  expect(await page.locator('#email').evaluate(el => (el as HTMLInputElement).validity.typeMismatch)).toBe(true);
  const resumeLink = page.locator('.resume-link');
  expect(await resumeLink.getAttribute('href')).toContain('drive.google.com');
  const resume = await request.get('/images/projects/resume.pdf');
  expect(resume.ok()).toBe(true);
  expect(resume.headers()['content-type']).toContain('pdf');
});
