import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Canada does not reuse the superseded European Garden screenshot', () => {
  const source = ['CanadaServices.tsx', 'CanadaProof.tsx'].map(name => readFileSync(new URL('../src/app/ca/' + name, import.meta.url), 'utf8')).join('\n');
  assert.ok(!source.includes('/clients/screens/european-garden.webp'), 'Canada must use a freshly verified capture, not the superseded shared asset');
});
