import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

function validate(file, source) {
  const root = mkdtempSync(join(tmpdir(), 'fj-proof-policy-'));
  try {
    mkdirSync(join(root, 'public'));
    mkdirSync(join(root, 'src/app/ca'), { recursive: true });
    writeFileSync(join(root, file), source);
    return spawnSync(process.execPath, [fileURLToPath(new URL('../scripts/validate-build.mjs', import.meta.url))], { cwd: root, encoding: 'utf8' });
  } finally { rmSync(root, { recursive: true, force: true }); }
}

test('only the authorized CadenceWorks customer reference is allowed', () => {
  const reference = "{ name: 'CadenceWorks', domain: 'cadenceworks.com', href: 'https://www.cadenceworks.com/' },";
  assert.equal(validate('src/app/ca/CanadaProof.tsx', reference).status, 0);
  const elsewhere = validate('src/app/ca/Other.tsx', reference);
  assert.equal(elsewhere.status, 1);
  assert.match(elsewhere.stderr, /internal email cadenceworks/);
  const email = validate('src/app/ca/CanadaProof.tsx', 'Contact sales@cadenceworks.com');
  assert.equal(email.status, 1);
  assert.match(email.stderr, /internal email cadenceworks/);
});
