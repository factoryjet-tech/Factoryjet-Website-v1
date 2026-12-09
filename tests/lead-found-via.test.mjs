import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import { onRequestPost, FOUND_VIA_OPTIONS as SERVER_OPTIONS, cleanFoundVia, cleanEnrichInput, buildHtml } from '../functions/api/notify-lead.js';
import { fireLeadConversion, rememberLeadContext } from '../src/utils/leadConversion.ts';

// "How did you find us? (optional)" (approved 9 Dec 2026). One optional select,
// last before the submit button, on the lead forms. The answer must reach the
// stored lead, the alert email, the CRM note and the lead_converted dataLayer
// push when it is given, and leave no trace when it is not.
// Nothing here touches the network: fetch is stubbed. Names are invented.

const require = createRequire(import.meta.url);
const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');

function load(file, modules, globals = {}) {
  const code = ts.transpileModule(read(file), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.React, esModuleInterop: true },
  }).outputText;
  const exports = {};
  vm.runInNewContext(code, {
    exports, ...globals,
    require: (name) => { assert.ok(name in modules, `Unexpected dependency ${name}`); return modules[name]; },
  });
  return exports;
}

const shared = load('../src/utils/foundVia.ts', {});
const EXPECTED = ['ChatGPT', 'Claude', 'Perplexity', 'Gemini or Google AI', 'Google search', 'LinkedIn', 'YouTube', 'Reddit', 'Referral or word of mouth', 'Email from FactoryJet', 'Other'];

test('the browser and the server hold the same 11 options and the exact label', () => {
  assert.deepEqual([...shared.FOUND_VIA_OPTIONS], EXPECTED);
  assert.deepEqual(SERVER_OPTIONS, EXPECTED);
  assert.equal(shared.FOUND_VIA_LABEL, 'How did you find us? (optional)');
});

// ── The field itself, rendered to static HTML ────────────────────────────────
test('the select renders with its label, an empty default and every option, and is not required', () => {
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const { default: FoundViaSelect } = load('../src/components/lead/FoundViaSelect.tsx', { react: React, '@/utils/foundVia': shared }, { React });
  const html = renderToStaticMarkup(React.createElement(FoundViaSelect, { id: 'contact_page-found-via', value: '', onChange: () => {}, selectClassName: 'x' }));
  assert.match(html, /<label for="contact_page-found-via"[^>]*>How did you find us\? \(optional\)<\/label>/);
  assert.match(html, /<select id="contact_page-found-via" name="foundVia"/);
  assert.match(html, /<option value="" selected="">Choose one<\/option>/);
  assert.equal((html.match(/<option /g) || []).length, 12, 'the empty option plus 11 answers');
  for (const o of EXPECTED) assert.ok(html.includes(`<option value="${o}">${o}</option>`), o);
  assert.doesNotMatch(html, /required/);

  // Compact forms (exit intent) hide the label visually and keep it for screen readers.
  const compact = renderToStaticMarkup(React.createElement(FoundViaSelect, { id: 'e', value: 'Reddit', onChange: () => {}, selectClassName: 'x', hideLabel: true }));
  assert.match(compact, /<label for="e" class="sr-only">How did you find us\? \(optional\)<\/label>/);
  assert.match(compact, /<option value="">How did you find us\? \(optional\)<\/option>/);
  assert.match(compact, /<option value="Reddit" selected="">/);
});

test('each longer form shows the field once, after its last field and before the submit button', () => {
  for (const file of ['LeadFormInline', 'ContactFormModal', 'ExitIntentLeadForm', 'ScheduleCallModal', 'PlanSelectionModal']) {
    const src = read(`../src/components/${file}.tsx`);
    assert.equal((src.match(/<FoundViaSelect/g) || []).length, 1, `${file} renders the field once`);
    const at = src.indexOf('<FoundViaSelect');
    const submit = src.indexOf('type="submit"', at);
    assert.ok(submit > at, `${file}: the submit button comes after the field`);
    const between = src.slice(at, submit);
    // (The hidden trap input and the invisible bot check may sit in between.)
    for (const field of ['<textarea', 'type="email"', 'type="tel"', 'autoComplete="organization"', '<select']) {
      assert.ok(!between.includes(field), `${file}: no visible field between it and the submit button (${field.trim()})`);
    }
    assert.match(src, /foundVia/);
  }
  // Never part of validation: the two forms with field checks do not mention it there.
  const inline = read('../src/components/LeadFormInline.tsx');
  const problem = inline.slice(inline.indexOf('const firstProblem'), inline.indexOf('const clearInvalid'));
  assert.ok(!problem.includes('foundVia'));
  const modal = read('../src/components/ContactFormModal.tsx');
  const missing = modal.slice(modal.indexOf('const missingMessage'), modal.indexOf('const qualifiers'));
  assert.ok(missing.length > 0 && !missing.includes('foundVia'));
});

test('the two-field hero form does not gain the field; its step-2 modal asks with the shared label and list', () => {
  assert.ok(!read('../src/components/HeroInlineForm.tsx').includes('FoundVia'));
  const step2 = read('../src/components/lead/LeadEnrichModal.tsx');
  assert.match(step2, /\{FOUND_VIA_LABEL\}/);
  assert.match(step2, /FOUND_VIA_OPTIONS\.map\(/);
});

// ── Browser payload ──────────────────────────────────────────────────────────
function loadSubmitLead(payloads, remembered = []) {
  return load('../src/utils/submitLead.ts', {
    '@/utils/leadAttribution': { readLeadAttribution: () => ({}) },
    '@/utils/leadService': { resolveServiceCategory: () => 'Other', serviceFromValue: () => '' },
    '@/utils/leadConversion': { rememberLeadContext: (lid, ctx) => remembered.push(ctx) },
    'firebase/firestore': { setDoc: async () => {}, doc: () => ({}) },
    '@/firebase': { db: null },
  }, {
    AbortController, setTimeout, clearTimeout,
    fetch: async (_url, init) => { payloads.push(JSON.parse(init.body)); return { ok: true, json: async () => ({ ok: true }) }; },
  });
}

test('submitLead sends foundVia when it is set and omits the key when it is empty', async () => {
  const payloads = [], remembered = [];
  const { submitLead } = loadSubmitLead(payloads, remembered);
  const base = { name: 'Jane Doe', email: 'jane@acme.example', source: 'contact_page', page: '/contact' };
  await submitLead({ ...base, foundVia: 'ChatGPT' });
  await submitLead({ ...base, foundVia: '' });
  await submitLead(base);
  assert.equal(payloads[0].foundVia, 'ChatGPT');
  assert.equal('foundVia' in payloads[1], false, 'empty answer: key omitted');
  assert.equal('foundVia' in payloads[2], false, 'form without the field: key omitted');
  assert.equal(remembered[0].foundVia, 'ChatGPT');
  assert.ok(!remembered[1].foundVia && !remembered[2].foundVia);
});

test('the client Firestore mirror carries foundVia through the same helper as the server payload', () => {
  // The mirror loads Firebase with dynamic import(), which this sandbox cannot
  // run, so this reads the source: both writes spread qualifierPayload(input),
  // and that helper adds foundVia only when it is set. The mirror is the existing
  // setDoc(..., { merge: true }) on the lead's own id; no new write was added.
  const src = read('../src/utils/submitLead.ts');
  assert.equal((src.match(/\.\.\.qualifierPayload\(input\)/g) || []).length, 2, 'server payload and Firestore mirror');
  assert.match(src, /\.\.\.\(input\.foundVia \? \{ foundVia: input\.foundVia \} : \{\}\)/);
  assert.equal((src.match(/fs\.setDoc\(/g) || []).length, 1);
});

// ── dataLayer ────────────────────────────────────────────────────────────────
function memoryStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(k, v); } };
}

test('lead_converted (GA4 generate_lead) carries found_via only when the lead answered', () => {
  const pushed = [];
  const storage = memoryStorage();
  rememberLeadContext('L1', { service: 'AI Agent Development', landingPage: '/contact', foundVia: 'Perplexity' }, storage);
  rememberLeadContext('L2', { service: 'AI Agent Development', landingPage: '/contact', foundVia: '' }, storage);
  fireLeadConversion({ lid: 'L1', region: 'us', source: 'contact_page' }, { push: (d) => pushed.push(d), storage });
  fireLeadConversion({ lid: 'L2', region: 'us', source: 'contact_page' }, { push: (d) => pushed.push(d), storage });
  assert.equal(pushed[0].event, 'lead_converted');
  assert.equal(pushed[0].found_via, 'Perplexity');
  assert.equal('found_via' in pushed[1], false);
});

// ── Server ───────────────────────────────────────────────────────────────────
test('cleanFoundVia keeps a listed option and drops everything else', () => {
  for (const o of EXPECTED) assert.equal(cleanFoundVia(o), o);
  for (const bad of ['', undefined, null, 'chatgpt', 'ChatGPT ', '<script>alert(1)</script>', 'My cousin told me', 7, ['ChatGPT'], { a: 1 }]) {
    assert.equal(cleanFoundVia(bad), '', JSON.stringify(bad));
  }
});

const DOC = '2026-12-09_10-00-00_lead_ab12cd';
const ERP = 'https://erp.test';
const ENV = { RESEND_API_KEY: 'r', LEAD_ENRICH_SECRET: 'lead-secret', ERPNEXT_API_KEY: 'k', ERPNEXT_API_SECRET: 's', ERPNEXT_URL: ERP };

async function submit(extra = {}) {
  const calls = [];
  const original = globalThis.fetch;
  globalThis.fetch = async (url, opts = {}) => {
    const call = { url: String(url), method: opts.method || 'GET', body: typeof opts.body === 'string' ? JSON.parse(opts.body) : null };
    calls.push(call);
    const json = call.url.includes('/api/resource/Lead?') ? { data: [] }
      : call.method === 'POST' && call.url === `${ERP}/api/resource/Lead` ? { data: { name: 'CRM-LEAD-1', country: 'United States' } }
      : call.url.endsWith('/api/resource/ToDo') ? { data: { name: 'TODO-1' } } : {};
    return new Response(JSON.stringify(json), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const pending = [];
  try {
    const request = new Request('https://factoryjet.com/api/notify-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: 'https://factoryjet.com' },
      body: JSON.stringify({ docId: DOC, name: 'Dana Whitfield', email: 'dana@example.com', source: 'contact_page', collection: 'contactpage', page: '/contact', landingPage: '/contact', region: 'us', message: 'We need a quote for a 300 SKU Shopify store.', ...extra }),
    });
    const res = await onRequestPost({ env: ENV, request, waitUntil: (p) => pending.push(p) });
    await Promise.all(pending);
    return {
      res, out: await res.json(),
      saved: calls.find((c) => c.url.includes('firestore.googleapis.com')),
      leadPost: calls.find((c) => c.method === 'POST' && c.url === `${ERP}/api/resource/Lead`),
      mail: calls.find((c) => c.url.includes('api.resend.com')),
      notes: JSON.stringify(calls.filter((c) => c.url.startsWith(ERP)).map((c) => c.body)),
    };
  } finally { globalThis.fetch = original; }
}

test('a listed answer reaches Firestore, the alert email and the CRM', async () => {
  const { res, out, saved, mail, notes } = await submit({ foundVia: 'ChatGPT' });
  assert.equal(res.status, 200);
  assert.equal(out.ok, true);
  assert.deepEqual(saved.body.fields.foundVia, { stringValue: 'ChatGPT' });
  assert.equal(saved.method, 'PATCH', 'the same single write as before, no second request to update the lead');
  assert.match(mail.body.html, /Found us via/);
  assert.match(mail.body.html, /ChatGPT/);
  // Next to the existing source line in the email.
  const html = mail.body.html;
  assert.ok(html.indexOf('Came from') < html.indexOf('Found us via') && html.indexOf('Found us via') < html.indexOf('Landing page'));
  assert.match(notes, /Found us via \(their answer\): ChatGPT/);
});

test('no answer: nothing is stored or shown, and the lead is saved as before', async () => {
  for (const extra of [{}, { foundVia: '' }]) {
    const { res, out, saved, mail, notes } = await submit(extra);
    assert.equal(res.status, 200);
    assert.equal(out.ok, true);
    assert.equal('foundVia' in saved.body.fields, false);
    assert.doesNotMatch(mail.body.html, /Found us via/);
    assert.doesNotMatch(notes, /Found us via/);
  }
});

test('a value outside the list is dropped on the server and the lead is still kept', async () => {
  for (const foundVia of ['<img src=x onerror=alert(1)>', 'Billboard', 'chatgpt', ['ChatGPT'], 42]) {
    const { res, out, saved, mail, notes } = await submit({ foundVia });
    assert.equal(res.status, 200, 'never blocks the submit');
    assert.equal(out.ok, true);
    assert.equal('foundVia' in saved.body.fields, false, JSON.stringify(foundVia));
    assert.doesNotMatch(mail.body.html, /Found us via|onerror|Billboard/);
    assert.doesNotMatch(notes, /Found us via|Billboard/);
  }
});

test('the email row shows the answer and is absent without one', () => {
  const base = { name: 'A', email: 'a@b.co', attribution: { landingPage: '/contact' } };
  assert.match(buildHtml({ ...base, attribution: { ...base.attribution, foundVia: 'Gemini or Google AI' } }), /Found us via[\s\S]*Gemini or Google AI/);
  assert.doesNotMatch(buildHtml(base), /Found us via/);
});

test('step 2 accepts the new options, and the three old ones from tabs opened before the change', () => {
  for (const o of EXPECTED) assert.equal(cleanEnrichInput({ foundVia: o }).foundVia, o);
  for (const o of ['ChatGPT or another AI assistant', 'Referral', 'Clutch']) assert.equal(cleanEnrichInput({ foundVia: o }).foundVia, o);
  assert.equal(cleanEnrichInput({ foundVia: 'Billboard' }).foundVia, '');
});
