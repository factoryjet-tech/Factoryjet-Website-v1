import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Internal acquisition research must never return as public Canada copy or FAQ schema.
const root = process.env.CA_SOURCE_ROOT || process.cwd();
for (const route of [
  'src/app/ca/page.tsx', 'src/app/ca/ai-consulting/page.tsx',
  'src/app/ca/CanadaProof.tsx', 'src/app/ca/CanadaServices.tsx',
]) {
  test(`${route} keeps acquisition research private`, () => {
    const source = readFileSync(resolve(root, route), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\s+/g, ' ');
    const leak = /DataForSEO|CITY_DEMAND|TERM_DEMAND|const DEMAND|id="demand"|searches a month|Canadian demand we measured|city-level demand|ask Google about AI consulting|48 per cent of the demand|32 per cent of the demand/i.exec(source);
    assert.equal(leak?.[0], undefined, `Internal research found in ${route}`);
  });
}
