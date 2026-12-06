import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost, leadTypeOf } from '../functions/api/notify-lead.js';

// On 6 Dec 2026 a scanner posted 33 leads straight to /api/notify-lead between
// 04:06 and 06:05 UTC ({{7*7}}, $(id), an oast.site callback, ten posts in two
// minutes). None sent a bot-check token or a page. Every real lead since 1 Nov
// that arrived without a token (47 of 80) still had a page, because submitLead
// always sends window.location.pathname. So "no token and no page" is saved for
// the record but sends no email and creates no CRM lead.
// Nothing here touches the network: fetch is stubbed throughout.

const DOC = '2026-12-06_10-00-00_lead_ab12cd';
const ENV = {
  RESEND_API_KEY: 'r', LEAD_ENRICH_SECRET: 'lead-secret', TURNSTILE_SECRET_KEY: 'ts',
  ERPNEXT_API_KEY: 'k', ERPNEXT_API_SECRET: 's',
};

async function post(extra, env = ENV) {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, opts = {}) => {
    let body = null;
    try { body = opts.body && typeof opts.body === 'string' ? JSON.parse(opts.body) : null; } catch { /* form data */ }
    calls.push({ url: String(url), body });
    return new Response('{"data":[]}', { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const pending = [];
  try {
    const res = await onRequestPost({
      env,
      waitUntil: (p) => pending.push(p),
      request: new Request('https://factoryjet.com/api/notify-lead', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docId: DOC, name: 'QA probe 1', email: 'qa@example.invalid', collection: 'contactus', ...extra }),
      }),
    });
    await Promise.all(pending);
    return {
      res, out: await res.json(),
      saved: calls.find((c) => c.url.includes('firestore.googleapis.com')),
      mail: calls.find((c) => c.url.includes('api.resend.com')),
      erp: calls.find((c) => c.url.includes('erp.factoryjet.com')),
    };
  } finally { globalThis.fetch = original; }
}

test('a direct post with no token and no page is saved as likely spam, with no email, no CRM lead and no step-2 token', async () => {
  const { res, out, saved, mail, erp } = await post({});
  assert.equal(res.status, 200, 'answer like any other lead, so the scanner learns nothing');
  assert.equal(out.ok, true);
  assert.equal(out.emailed, false);
  assert.equal(out.enrichToken, null, 'no token, so it cannot send a "Details added" email either');
  assert.equal(saved.body.fields.leadType.stringValue, 'Likely spam');
  assert.equal(mail, undefined);
  assert.equal(erp, undefined);
});

test('a real lead with no token but a page still emails and reaches the CRM', async () => {
  const { saved, mail, erp } = await post({ name: 'Jane', email: 'jane@acme.com', page: '/contact' });
  assert.equal(saved.body.fields.leadType.stringValue, 'Buyer');
  assert.match(mail.body.subject, /^🔥 New lead: Jane/);
  assert.ok(erp, 'CRM sync still runs');
});

test('a landing page alone is enough to count as a site visit', async () => {
  const { mail } = await post({ name: 'Jane', email: 'jane@acme.com', landingPage: '/blog/x' });
  assert.match(mail.body.subject, /^🔥 New lead: Jane/);
});

test('when the bot-check secret is missing nothing is flagged, so a config slip cannot hide leads', async () => {
  const { TURNSTILE_SECRET_KEY, ...noSecret } = ENV;
  const { saved, mail } = await post({ name: 'Jane', email: 'jane@acme.com' }, noSecret);
  assert.equal(saved.body.fields.leadType.stringValue, 'Buyer');
  assert.ok(mail);
});

test('our own test leads keep the Test label', () => {
  assert.equal(leadTypeOf({ name: 'FactoryJet Test Lead', turnstileVerdict: 'absent', noVisit: true }), 'Test');
});
