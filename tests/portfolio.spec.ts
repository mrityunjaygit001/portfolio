import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('responsive layouts have no horizontal overflow or runtime errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const width of [1440, 1280, 1024, 768, 480, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.locator('video').evaluate((video: HTMLVideoElement) => video.pause());
    await page.screenshot({ path: `.artifacts/portfolio-${width}.png`, fullPage: true, animations: 'disabled' });
    if (width === 1440 || width === 390) await page.screenshot({ path: `.artifacts/hero-${width}.png`, animations: 'disabled' });
  }
  expect(errors).toEqual([]);
});

test('desktop and mobile meet automated WCAG AA checks', async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(document.getAnimations().filter(animation => animation.effect?.getTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => {})));
    });
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
    await page.locator('.project-details').first().locator('summary').click();
    await page.getByRole('button', { name: 'Take a play break' }).click();
    const expanded = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(expanded.violations).toEqual([]);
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
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('Allow: /');
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  expect((await request.get('/icon.svg')).status()).toBe(200);
  const resources = await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(entry => (entry as PerformanceResourceTiming).initiatorType === 'script')
    .reduce((result, entry) => ({ files: result.files + 1, encodedBytes: result.encodedBytes + (entry as PerformanceResourceTiming).encodedBodySize }), { files: 0, encodedBytes: 0 }));
  console.log('Local production JavaScript resource sample:', resources);
});

test('keyboard navigation, disclosure, menu escape, and section anchors work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const menu = page.getByRole('button', { name: /^(Open|Close) navigation$/ });
  await menu.click();
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.getByRole('navigation').getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  const disclosure = page.locator('.project-details').first().locator('summary');
  await disclosure.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.project-details').first()).toHaveAttribute('open', '');
  await expect(page.locator('.project-details').first().getByText('The problem', { exact: true })).toBeVisible();
  const broken = await page.locator('a[href^="#"]').evaluateAll(anchors => anchors.map(a => a.getAttribute('href')!).filter(href => href === '#' || !document.getElementById(href.slice(1))));
  expect(broken).toEqual([]);
});

test('contact validates fields and handles clipboard success and failure honestly', async ({ page }) => {
  await page.goto('/#contact');
  await page.getByRole('button', { name: 'Create email draft' }).click();
  expect(await page.locator('#name').evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => {} } }));
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async () => { throw new Error('denied'); } } }));
  await page.getByRole('button', { name: 'Copy email address' }).click();
  await expect(page.getByRole('status')).toContainText('Could not copy automatically');
  await page.getByLabel('Your name').fill('Test visitor');
  await page.getByLabel('Email address', { exact: true }).fill('test@example.com');
  await page.getByLabel('What are you working on?').fill('A test inquiry & details.');
  await page.getByRole('button', { name: 'Create email draft' }).click();
  await expect(page.getByRole('status')).toContainText('Review and send the draft there');
});

test('game supports keyboard play, timing, best score, practice and blocked storage', async ({ page }) => {
  await page.clock.install();
  await page.goto('/#game');
  await page.getByRole('button', { name: 'Take a play break' }).click();
  await page.getByRole('button', { name: 'Start game' }).click();
  await expect(page.getByRole('button', { name: 'Catch orb' })).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await expect(page.locator('.game-controls')).toContainText('Score: 2');
  await page.clock.fastForward(31000);
  await expect(page.getByRole('button', { name: 'Play again' })).toBeFocused();
  await expect(page.locator('.game-controls')).toContainText('Best: 2');
  expect(await page.evaluate(() => localStorage.getItem('orb-hunter-best'))).toBe('2');
  await page.getByLabel('Untimed practice').check();
  await page.getByRole('button', { name: 'Play again' }).click();
  await page.clock.fastForward(60000);
  await expect(page.getByRole('button', { name: 'Catch orb' })).toBeVisible();
  await page.getByRole('button', { name: 'End round' }).click();
  await page.evaluate(() => Object.defineProperty(window, 'localStorage', { configurable: true, get: () => { throw new Error('denied'); } }));
  await page.getByLabel('Untimed practice').uncheck();
  await page.getByRole('button', { name: 'Play again' }).click();
  await page.clock.fastForward(31000);
  await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible();
});

test('content remains usable without JavaScript and with reduced motion', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3100');
  await expect(page.getByRole('heading', { name: 'Aurora Wallet', exact: true })).toBeVisible();
  await page.locator('.project-details').first().locator('summary').click();
  await expect(page.locator('.project-details').first()).toHaveAttribute('open', '');
  await expect(page.locator('a[href^="mailto:"]').first()).toHaveAttribute('href', /mailto:/);
  await context.close();
  const reduced = await browser.newContext({ reducedMotion: 'reduce' });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto('http://127.0.0.1:3100');
  expect(await reducedPage.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  expect(await reducedPage.evaluate(() => document.getAnimations().length)).toBe(0);
  await reduced.close();
});

test('UI film autoplays silently, pauses, resumes, and stops offscreen', async ({ page }) => {
  await page.goto('/');
  const video = page.locator('video');
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted && v.loop && v.playsInline)).toBe(true);
  await video.evaluate((v: HTMLVideoElement) => { v.currentTime = 11.7; });
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime), { timeout: 6000 }).toBeLessThan(2);
  await page.getByRole('button', { name: 'Pause UI video' }).click();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.getByRole('button', { name: 'Play UI video' }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
  await page.locator('#resume').scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await page.locator('#home').scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test('reduced-motion visitors get the video poster without autoplay', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const video = page.locator('video');
  await expect(page.getByRole('button', { name: 'Play UI video' })).toBeVisible();
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused && v.currentTime === 0)).toBe(true);
  await page.getByRole('button', { name: 'Play UI video' }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
});

test('resume is discoverable, readable and honest about the pending PDF', async ({ page }) => {
  await page.goto('/#resume');
  await expect(page.locator('#resume')).toBeVisible();
  await expect(page.getByRole('article', { name: 'Résumé overview' })).toContainText('Vovrit IT Services');
  await expect(page.locator('#resume')).toContainText('PDF coming soon');
  await expect(page.locator('a[href="/resume.pdf"]')).toHaveCount(0);
  await expect(page.locator('#skills').getByRole('link', { name: 'Explore my résumé' })).toHaveAttribute('href', '#resume');
  const schema = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(schema!).mainEntity.name).toBe('Mrityunjay Mishra');
  expect(JSON.parse(schema!)['@type']).toBe('ProfilePage');
  await page.locator('#resume').screenshot({ path: '.artifacts/resume-section.png' });
});
