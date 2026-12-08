# Release-check update, 8 December 2026

The draft-stage record below is historical. Current evidence is in `/Users/bhaveshbarot/FactoryJet/reports/canada-release-qa-2026-12-08/` and its release report.

The existing Cloudflare `npm run build` passed for application commit `a48c70c`, including full TypeScript validation, 713 static pages and postbuild processing. The local Node 1536MiB/2.5GiB process-group cap was retained. Webpack worker and memory optimizations are explicit. No TypeScript or test gate was disabled.

All 166 repository tests pass. Corrections add opt-in visible field labels and required-state semantics, keyboard focus/skip navigation, distinct table-region names and link underlines. A rapid-click FAQ regression failed before the target-state fix and passed afterward. The wider test suite also caught a lost client website link in case-study tile layouts; the link and regression coverage are restored.

The twelve new pages contain nineteen form instances. Each completed a browser submission and thank-you flow against the existing live capture endpoint, with exact identity/document matches read back from ERPNext. Two optional follow-up submissions were attached to their original Leads. Preview has no CRM/email secrets: the test harness forwarded its API requests to the existing production capture function. Production credentials were not copied to preview. Analytics requests were blocked only in the QA browser so these tests did not send advertising conversions. Test records are retained, including one earlier capture whose optional follow-up was interrupted by a test-selector error.

The source-derived UI passed 96 width checks from 320px to 1440px, all twelve no-JavaScript content checks and all twelve initial reduced-motion checks. Preference switching, keyboard controls, form-error focus and horizontal table scrolling were checked. The Event Timing observer was validated with a separate 100ms control; that control is excluded from actual interface measurements. Automated accessibility and Lighthouse evidence files retain their exact tested origin/version. Settled optional-dialog scans pass on phone and desktop.

The final report records the remote performance/accessibility results and publication decision. Preview URLs remain noindex. Field Core Web Vitals require post-publication traffic; pre-release lab results are not field certification. The branch is not merged or published to factoryjet.com.

---

# Canada implementation checks

8 December 2026. Source checkout: `/Users/bhaveshbarot/.codex/worktrees/canada-devora-20261208/website`, branch `codex/canada-devora-20261208`, based on `origin/NextJS` at `1029e13`. No deployment or indexing submission was made.

## Delivered pages and copy

Seven new `/ca` routes and five dedicated `/blog` routes use one shared server renderer. The existing `/ca` and `/ca/ai-consulting` source files remain unchanged. Canadian articles remain in the blog index and sitemap; the generic dynamic article route excludes their IDs because their explicit routes own rendering.

The final source contains 31,520 words and 192 FAQ answers. Every page has 16 FAQ headings and 2,536 to 2,760 words. Counts include headings, tables and answers, excluding metadata and link destinations. `page-metrics.csv` lists each page; `phrase-coverage.csv` distinguishes 49 priority-phrase assignments, 36 supporting-query assignments and their actual literal presence. Saved assistant-panel themes are distinct from editorial FAQs. No private AI prompt volume is claimed.

`measure.py` passes the configured writing and length checks. The earlier red log proves the short drafts failed the new requirements. Negative controls check the wording validator. Independent copy and implementation reviews are recorded in REVIEW.md.

## Built HTML

`scripts/audit-canada-html.py out` compares every source block with prerendered HTML, excluding script/style text so JSON-LD cannot conceal a missing visible answer. All 12 pages pass: every paragraph, list item, table cell and FAQ answer is present; one H1; 16 unique FAQ headings; matching FAQ schema; self canonical; en-CA HTML. The audit also checks emitted JavaScript file references. Its negative control is recorded separately.

The blog listing uses a 4,893-byte catalog rather than importing all page bodies into the browser. No package was added. Existing brand fonts, image assets, header, footer component and form handling are reused. New forms record `ca`; the header CTA leads to the Canadian form; the new footer identifies Canada and links the Canadian service and buying guides.

## Browser checks

All 12 routes were opened at 1440 × 1000 and 390 × 844. Each showed one H1, 16 FAQ controls and loaded principal artwork. Document widths stayed within the viewport. At phone width, comparison tables stayed inside focusable horizontal scroll regions, approximately 348px wide around 510px tables. Desktop sticky panels were at most 426px tall in this check.

On the automation page, the artwork clip changed from a 20% bottom inset to zero. Capability cards started at 0/120/240/360px vertical offsets and reached zero through scrolling. The left section heading stayed at 112px while right-side content advanced. Desktop screenshots and a phone hero screenshot were visually inspected.

FAQ click and Enter-key controls opened and closed answers. Selecting another answer closed the previous one. Empty-form submission displayed the validation message and focused the name field. At 992 × 600, sticky positioning was static. Reduced-motion behavior was independently checked in source, including changes after initial load; it was not emulated in the browser. The inspected browser console reported no errors. A final representative footer check confirmed Canada, its region choices and all four legal links. Clicking the header CTA changed the fragment to #project-brief, leading to the Canadian form.

## Build and resource limits

The normal whole-repository type check exceeded the 1,536 MiB Node heap. The whole-site webpack build also exceeded that heap. A combined targeted compile/type-check run crossed the 2.5 GiB process-group cap and was stopped by the shared guard. These failures are retained in the logs; the full repository gate has not passed locally.

Focused Canada and integration type checks passed. Targeted production compilation, prerendering and static export passed with one worker, using separate processes under the same guard. The final review build contains 17 HTML files, including all twelve new pages and the two existing Canada pages. `build-final.log` records the final run and peak memory. Next 16.2.4's internal review helper passes resolved src/app paths directly because its CLI selective resolver omitted that prefix. Compile/generate plus a fresh app-only export avoids retaining webpack memory during type checking and reads the final prerender manifest. These helpers are review tooling, not a replacement for the normal release build.

To reproduce the review build, run the focused type checks first, then `scripts/build-canada-preview.mjs compile`, `scripts/build-canada-preview.mjs generate` and `scripts/export-canada-preview.mjs`, each through the shared memory guard. Afterward, `python3 scripts/serve-canada-preview.py` serves the compiled output at `http://127.0.0.1:8784`. Stop the preview before rebuilding.

## Performance and release limits

Measured HTML gzip sizes are about 56 to 58 KiB per new page. Initial script references total about 194 KiB gzip, including the existing shared stack. Those are local file-compression measurements, not observed network transfer or a Core Web Vitals pass. Deferred GSAP motion adds further script loading. The proposed 25 KiB page-specific JavaScript budget remains unverified and needs a release bundle/trace review.

No Lighthouse score, throttled lab LCP, field INP/CLS, full WCAG audit, screen-reader test, live inbox/CRM delivery, external conversion routing or search-index inclusion is certified. Live performance and end-to-end form checks remain release gates. No ranking, AI citation or rich-result guarantee follows from the length, FAQ count or markup. Temporary browser tabs and the QA server are closed after verification.
