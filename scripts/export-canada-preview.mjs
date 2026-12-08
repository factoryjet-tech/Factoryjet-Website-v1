/** Finish the split review build in a fresh process so export reads the final manifest. */
import traceModule from 'next/dist/trace/index.js';
import exportModule from 'next/dist/export/index.js';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
process.env.NODE_ENV = 'production';
await (exportModule.default ?? exportModule)(process.cwd(), {
  outdir: resolve('out'), numWorkers: 1, enabledDirectories: { app: true, pages: false },
  appDirOnly: true, buildExport: false, silent: true,
}, traceModule.trace('canada-review-export'));
execFileSync(process.execPath, ['scripts/set-html-lang.mjs'], { stdio: 'inherit' });
