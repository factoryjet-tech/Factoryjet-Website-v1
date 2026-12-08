/** Target only changed routes within the standing memory cap.
 * Next 16.2.4's CLI debug path resolver omits src/app paths. Pass its resolved
 * relative app paths directly to the same build entrypoint instead. This is
 * a review build, not a deployment command or a replacement for the full gate.
 */
import buildModule from 'next/dist/build/index.js';
import bundlerModule from 'next/dist/lib/bundler.js';
import { readdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const catalog = JSON.parse(readFileSync('src/data/canada/catalog.json', 'utf8'));
const appPaths = ['/blog/page.tsx', '/sitemap-ca/sitemap.ts', '/sitemap-blog/sitemap.ts', ...catalog.filter(page => page.article).map(page => `${page.slug}/page.tsx`)];
function collect(directory) {
  for (const entry of readdirSync(`src/app${directory}`, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) collect(path);
    else if (entry.name === 'page.tsx') appPaths.push(path);
  }
}
collect('/ca');
process.env.NODE_ENV = 'production';
const mode = process.argv[2];
if (!['compile', 'generate'].includes(mode)) throw new Error('Use compile, then generate in separate Node processes.');
console.log('Targeted app paths:', appPaths);
await (buildModule.default ?? buildModule)(process.cwd(), false, false, false, false, false, false, bundlerModule.Bundler.Webpack, mode, undefined, { app: appPaths, pages: [] });
if (mode === 'generate') execFileSync(process.execPath, ['scripts/set-html-lang.mjs'], { stdio: 'inherit' });
// The comparison-page CSS postprocessor requires routes outside this review build.
