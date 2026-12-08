import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

// Run on all Node versions supported by Next, not only Node's newer native TS loader.
const parserSource = readFileSync(new URL('../src/data/case-studies/inline-links.ts', import.meta.url), 'utf8');
const parserModule = ts.transpileModule(parserSource, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { parseInlineLinks } = await import(
  `data:text/javascript;base64,${Buffer.from(parserModule).toString('base64')}`
);

const dataSource = readFileSync(new URL('../src/data/case-studies/index.ts', import.meta.url), 'utf8');
const templateSource = readFileSync(new URL('../src/app/case-studies/[slug]/page.tsx', import.meta.url), 'utf8');

test('body copy without link syntax comes back as one text segment', () => {
  assert.deepEqual(parseInlineLinks('Plain copy, no links.'), ['Plain copy, no links.']);
  assert.deepEqual(parseInlineLinks(''), []);
});

test('an https link splits the copy into text, link, text', () => {
  assert.deepEqual(parseInlineLinks('See the [dock levellers](https://example.com/dock-levelers) page.'), [
    'See the ',
    { text: 'dock levellers', href: 'https://example.com/dock-levelers' },
    ' page.',
  ]);
});

test('only absolute https URLs become links', () => {
  for (const body of [
    '[x](javascript:alert(1))',
    '[x](http://example.com/)',
    '[x](/relative)',
    '[x](https://example.com/a b)',
    '<a href="https://example.com/">x</a>',
  ]) {
    assert.deepEqual(parseInlineLinks(body), [body], body);
  }
});

test('the Yadav case study links the three product pages with single-hop URLs', () => {
  const start = dataSource.indexOf("slug: 'yadav-entrance-automation-website-seo'");
  const entry = dataSource.slice(start, dataSource.indexOf('\n  },', start));
  const hrefs = [...entry.matchAll(/\]\((https:\/\/[^\s()]+)\)/g)].map(match => match[1]);
  assert.deepEqual(hrefs, [
    'https://yadaventranceautomation.com/high-speed-doors',
    'https://yadaventranceautomation.com/motorized-rolling-shutter',
    'https://yadaventranceautomation.com/dock-levelers',
  ]);
  assert.match(entry, /clientUrl: 'https:\/\/yadaventranceautomation\.com\/'/);
});

const labelSource = templateSource.slice(templateSource.indexOf('function clientUrlLabel('), templateSource.indexOf('\n/**', templateSource.indexOf('function clientUrlLabel(')));
const factsSource = templateSource.slice(templateSource.indexOf('function heroFacts('), templateSource.indexOf('\nfunction FactList('));
const factsModule = ts.transpileModule(`const CLIENT_ENGAGEMENTS = [];\n${labelSource}\n${factsSource}\nexport { heroFacts };`, {compilerOptions:{module:ts.ModuleKind.ES2022,target:ts.ScriptTarget.ES2022}}).outputText;
const { heroFacts } = await import(`data:text/javascript;base64,${Buffer.from(factsModule).toString('base64')}`);

test('website facts retain the client URL with and without glance tiles', () => {
  for (const glanceTiles of [undefined, [{label:'PLATFORM',value:'Shopify'}]]) {
    const facts = heroFacts({slug:'test',client:'Example',industry:'Synthetic fixture',clientUrl:'https://www.example.com/',glanceTiles});
    const website = facts.find(f => f.label === 'Website');
    assert.equal(website?.href, 'https://www.example.com/');
    assert.equal(website?.value, 'example.com');
  }
  assert.equal(heroFacts({slug:'test',client:'Private fixture',industry:'Synthetic',glanceTiles:[{label:'PLATFORM',value:'Shopify'}]}).some(f=>f.label==='Website'),false);
});

test('the template renders the client site and body links as plain crawlable anchors', () => {
  assert.match(templateSource, /href=\{f\.href\}/);
  assert.match(templateSource, /href=\{segment\.href\}/);
  assert.match(templateSource, /\{renderInline\(p\)\}/);
  for (const field of ['challenge', 'solution', 'results']) {
    assert.ok(templateSource.includes(`<Paras body={cs.${field}}`), `${field} must use the linked-paragraph renderer`);
  }
  assert.match(templateSource, /renderInline\(s\.body\)/);
  // The file header mentions 'use client' in a comment, so only a real directive line counts.
  assert.doesNotMatch(templateSource, /nofollow|^['"]use client['"]/m);
});
