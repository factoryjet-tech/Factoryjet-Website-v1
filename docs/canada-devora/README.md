# Canada page implementation

User request: “increase number of words to at least 2500+ and 15+ natural human conversation style FAQs” and use the scraped CadenceWorks Devora design research for the UI, layout and motion.

Twelve new pages use `src/components/canada/CanadaDevoraPage.tsx` and `CanadaMotion.tsx`. Copy is authored in `content/canada/*.md`. Run `python3 scripts/build-canada-content.py` after edits. The generated lightweight catalog supports the blog listing; full copy remains server-rendered.

[Source provenance and adaptations](CADENCE-DEVORA-AUDIT.md). [Checked behavior and release limits](IMPLEMENTATION-QA.md). The combined copy, keyword maps and question register are in `/Users/bhaveshbarot/FactoryJet/reports/canada-copy-pack-2026-12-08/`.

The source-derived layout retains FactoryJet branding. It is a port of the recorded mechanics, with the Canadian content and brand adaptations listed in the report.

Local build lesson: Next 16.2.4 selective CLI paths omitted src/app; the review helper passes resolved app paths directly. Split compile/generate retains a require-cached initial prerender manifest during its automatic export, so a fresh app-only export process is needed to copy final HTML. These helpers use internal Next interfaces and need review when Next changes. The normal whole-site release build remains the production gate.

Verified 8 December 2026: every source block in built HTML, minimum word/FAQ counts, focused types, targeted static build, desktop/phone layouts and shared interactions. Field Core Web Vitals, full WCAG and live inbox/CRM delivery remain release checks. No deployment was performed.

Release checks supersede the draft-stage limits. See the update at the top of IMPLEMENTATION-QA.md and `/Users/bhaveshbarot/FactoryJet/reports/canada-release-qa-2026-12-08/`. The full Cloudflare build and 166 repository tests pass; all 19 form instances have exact CRM matches. Final remote audit evidence is retained in that report directory.
