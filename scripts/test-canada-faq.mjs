import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`${process.env.QA_ORIGIN || 'http://127.0.0.1:8784'}/ca/ai-automation`);
  await page.waitForFunction(() => document.querySelector('main.cd').dataset.motion === 'on');
  const summary = page.locator('.cd-faq summary').first();
  await summary.click();
  await page.waitForFunction(() => !document.querySelector('.cd-faq details').open);
  await summary.evaluate(element => {
    window.__rapidClicks = 0;
    element.addEventListener('click', () => window.__rapidClicks++);
  });
  const box = await summary.boundingBox();
  for (let i = 0; i < 3; i++) await page.mouse.click(box.x + 25, box.y + 25);
  await page.waitForFunction(() => !document.querySelector('.cd-answer-shell').getAnimations().length);
  const result = await page.evaluate(() => ({
    clicks: window.__rapidClicks,
    open: document.querySelector('.cd-faq details').open,
  }));
  console.log(JSON.stringify(result));
  assert.equal(result.clicks, 3);
  assert.equal(result.open, true, 'Three rapid clicks on a closed FAQ must leave it open');
} finally {
  await browser.close();
}
