import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const origin = process.env.QA_ORIGIN || 'http://127.0.0.1:3000';
const path = '/blog/how-to-show-up-in-google-ai-overviews-small-business';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
const blocked = Promise.withResolvers();
const release = Promise.withResolvers();

try {
  await page.route('**/*.css', async route => {
    blocked.resolve();
    await release.promise;
    await route.continue();
  });
  const response = await page.goto(origin + path, { waitUntil: 'commit' });
  assert.equal(response.status(), 200);
  await Promise.race([blocked.promise, page.waitForLoadState('load').then(() => {
    throw new Error('The guide loaded before the test intercepted a stylesheet');
  })]);

  // Crawlers taking a snapshot here must still see the full guide.
  await page.waitForFunction(() =>
    document.querySelector('main h1')?.textContent.trim() &&
    document.querySelector('main a[href]') &&
    document.getElementById('article-jsonld'), null, { polling: 50, timeout: 5000 });
  const datesAgree = await page.evaluate(() => {
    const article = JSON.parse(document.getElementById('article-jsonld').textContent);
    return ['Published', 'Modified'].every(field => {
      const date = article['date' + field];
      return date && document.querySelector('time[datetime="' + date + '"]')
        && document.querySelector('meta[property="article:' + field.toLowerCase() + '_time"]')?.content === date;
    });
  });
  assert.ok(datesAgree, 'Visible, Article and Open Graph dates must agree before CSS loads');
  release.resolve();
  await page.waitForLoadState('load');
  assert.ok(await page.evaluate(() => Array.isArray(window.dataLayer) && typeof window.gtag === 'function'));
  console.log('Guide content and dates parsed with CSS held; analytics queue available after load');
} finally {
  release.resolve();
  await browser.close();
}
