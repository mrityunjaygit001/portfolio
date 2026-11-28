import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('responsive layouts have no horizontal overflow or runtime errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const width of [1440, 1280, 1024, 768, 480, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    if (width === 1440 || width === 390) await page.screenshot({ path: `.artifacts/hero-${width}.png` });
  }
  expect(errors).toEqual([]);
});

test('desktop and mobile meet automated WCAG AA checks', async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = await new AxeBuilder({ page }).include('#site-menu').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(menu.violations).toEqual([]);
    await page.keyboard.press('Escape');
  }
});

test('production metadata and sharing assets are available', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Mrityunjay Mishra — Flutter Developer & UI/UX Designer');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Flutter developer/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /opengraph-image/);
  const social = await request.get('/opengraph-image');
  expect(social.status()).toBe(200);
  expect(social.headers()['content-type']).toContain('image/png');
  expect(await (await request.get('/robots.txt')).text()).toContain('Allow: /');
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  const schema = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(schema!).mainEntity.name).toBe('Mrityunjay Mishra');
});

test('menu traps focus, closes on Escape and navigates to sections', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  const open = page.getByRole('button', { name: 'Open menu' });
  await open.click();
  await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeHidden();
  await expect(open).toBeFocused();
  await open.click();
  await page.getByRole('dialog').getByRole('link', { name: /Work/ }).click();
  await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeHidden();
  const broken = await page.locator('a[href^="#"]').evaluateAll(anchors => anchors.map(a => a.getAttribute('href')!).filter(href => href === '#' || !document.getElementById(href.slice(1))));
  expect(broken).toEqual([]);
});

test('project showcase changes with buttons, dots, keyboard and the index', async ({ page }) => {
  await page.goto('/#work');
  const title = (name: string) => page.getByRole('heading', { name, exact: true });
  await expect(title('Aurora Wallet')).toBeVisible();
  await page.getByRole('button', { name: 'Next project' }).click();
  await expect(title('Nimbus Health')).toBeVisible();
  await expect(title('Aurora Wallet')).toBeHidden();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Next project' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(title('Orbit Commerce')).toBeVisible();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Show Pulse Fitness' }).click();
  await expect(title('Pulse Fitness')).toBeVisible();
  await page.waitForTimeout(1000);
  await page.getByRole('button', { name: 'Open Aurora Wallet in the showcase' }).click();
  await expect(title('Aurora Wallet')).toBeVisible();
});

test('theme toggle switches and persists', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('contact validates fields and handles clipboard success and failure honestly', async ({ page }) => {
  await page.goto('/#contact');
  await page.getByRole('button', { name: 'Create email draft' }).click();
  expect(await page.locator('#name').evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => {} } }));
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.locator('.ct-status')).toHaveText('Email address copied.');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('denied'); } } }));
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.locator('.ct-status')).toContainText('Could not copy automatically');
});

test('content remains usable without JavaScript and with reduced motion', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3100');
  await expect(page.getByRole('heading', { name: 'Aurora Wallet', exact: true })).toBeVisible();
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute('href', /mailto:/);
  await context.close();
  const reduced = await browser.newContext({ reducedMotion: 'reduce' });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto('http://127.0.0.1:3100');
  expect(await reducedPage.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  expect(await reducedPage.evaluate(() => document.getAnimations().length)).toBe(0);
  expect(await reducedPage.locator('video').evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await reduced.close();
});

test('UI film plays silently in view and can be paused', async ({ page }) => {
  await page.goto('/#craft');
  const video = page.locator('video');
  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted && v.loop && v.playsInline)).toBe(true);
  await page.getByRole('button', { name: 'Pause UI video' }).click();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.getByRole('button', { name: 'Play UI video' }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
});
