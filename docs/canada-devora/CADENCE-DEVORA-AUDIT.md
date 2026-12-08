# CadenceWorks Devora source audit, 8 December 2026

Read-only source inspection for FactoryJet Canada's page design. No CadenceWorks file was changed. No build, browser, server, paid service or credential was used. Source mechanics below were read from files; this session did not remeasure rendered behavior.

## Canonical implementation and approval

- Current code home: `/Users/bhaveshbarot/Documents/CadenceWorks/site`, its own git repository, `main` at `65dad01` when inspected. Root `AGENTS.md` links to `CLAUDE.md`. No site-specific AGENTS.md was found. `CLAUDE.md` names this directory and `factoryjet-tech/cadenceworks-website` as the canonical repository.
- Strongest approval evidence: `docs/DECISIONS-2026-12-04.md`, section “Batch 3b go-ahead and the website redesign”. Bhavesh said “update CadenceWorks website with these new designs”. The recorded decision says build from approved `mockups/devora-ai-development-2026-12-03/` and approved `site-plan/copy-2026-12/pages/`.
- The requested `/mockups/devora-services-2026-12-03/` is an earlier offline Services review. Its `REQUEST.md` says the homepage is approved but Services approval remains with Bhavesh. It was superseded by the Devora V3 Services composition preserved in `/mockups/devora-ai-development-2026-12-03/services.html` and `services-v3.css`, then ported into `/site/src/pages/services.astro` and `/site/src/styles/services.css`.
- The initial Services mockup uses a centered V1 opening and separate sticky media/FAQ at top 24px, switching off at 850px. Do not mistake those values for the later V3 implementation.
- Current Services source explicitly identifies the approved V3 composition. Git commit `5e74e99` moved all pages to Onest, approved header/footer and Services hub. Older Nov 13 Daylight/Funnel rules and the Dec 2 research suggestion to retain Funnel are superseded by current code: `src/styles/base.css` and `astro.config.mjs` use Onest.
- `site-redesign`, `site-rd-*`, and `site-flow-*` are other worktrees. They are not authoritative just because their directory timestamps are newer. Main's `[slug].astro` currently chooses FieldGuide only when `design: "field-guide"`; the newer flow-template work is visible on other git branches, not the inspected main route.
- Canonical working tree contains unrelated staged article/content changes and an untracked QA report. Audit did not touch them. Approval and git history do not establish that a fresh browser/live check has passed today.

## Exact reusable sources

All paths below are under `/Users/bhaveshbarot/Documents/CadenceWorks/`.

| Purpose | Source |
|---|---|
| Approval, current code home | `CLAUDE.md`, `docs/DECISIONS-2026-12-04.md` |
| Original extraction and limits | `research/template-design-2026-12-02/README.md` |
| Service V1/V2/V3, Home V3 mechanics | `research/template-design-2026-12-02/services/REPORT.md`, `design.json`, `ix2-config.json`, `ix3-config.json`, `inventory.json`, `raw/` |
| Rendered historical evidence | `research/template-design-2026-12-02/runtime/devora-service-v3.json`, `devora-service-v3-*.jpg`, equivalent V1/V2/Home V3 files |
| Other template motion, separate provenance | `research/template-design-2026-12-02/landing-footer/REPORT.md`, `design.json` |
| Later approved offline composition | `mockups/devora-ai-development-2026-12-03/services-v3.css`, `services.html`, `ai-development.css`, `hero.js`, `README.md` |
| Services sticky intro / scrolling cards | `site/src/pages/services.astro`, `site/src/styles/services.css`, `site/src/components/services-practice.astro`, `services-photo.astro`, `services-chooser.astro` |
| Homepage reveal and artwork clip | `site/src/scripts/home.ts`, `site/src/styles/home.css`, `site/src/pages/index.astro` |
| AI service detail | `site/src/scripts/ai-page.ts`, `site/src/styles/ai-page.css`, `site/src/pages/ai-development-services.astro` |
| General scroll reveals, diagrams | `site/src/scripts/scroll.ts`, `diagram.ts`, `ui.ts` |
| Adaptive shorter-side sticky layout | `site/src/layouts/FieldGuide.astro`, `site/src/styles/field-guide.css`, `site/src/scripts/field-guide.ts`, `site/src/lib/markdown-field-guide.mjs` |
| Existing generic landing treatment | `site/src/layouts/Landing.astro`, `site/src/styles/landing.css`, `site/src/scripts/landing.ts` |
| Shared shell | `site/src/layouts/Base.astro`, `site/src/styles/base.css`, `site/src/components/Header.astro`, `Footer.astro` |

## Sticky one side, scroll the other

**Original Devora V3:** `.v3-services-grid` uses `.9fr 1fr`, gap 48px; `.v3-services-wrapper` sticks at 60px. Two columns collapse at 991px. Devora V2 uses a separate sticky stage at 80px. These are separate patterns.

**Current CadenceWorks Services:** `.svc-core-grid` uses `.9fr 1fr`, gap 48px, top alignment. Left `.svc-aside` stretches to the complete card-list height. Its inner `.svc-sticky` sticks at 32px only at `min-width:992px` and only with `html.js`. Opening `.svc-chooser[data-open]` switches that inner panel to static. No-JavaScript content remains static and fully visible. At `max-width:991px`, grid becomes one column. Right `.svc-practices` is a vertical list, gap 24px desktop / 20px phone, with substantial image cards. This is CSS sticky, without scroll hijacking, pinning or a synthetic scroll engine.

Services dimensions: container 1320px with 20px side padding; 15px below 479px. Section padding 120px desktop / 80px below 767px / 60px below 479px. H1 80px desktop, 70px below 1100px, 56px below 767px, 40px below 479px. H2 64 / 54 / 46 / 38px at those ranges. Cards radius 28px desktop / 22px phone. Images 320px desktop, 360px at tablet, 240px phone.

**FieldGuide alternative for mixed content:** `field-guide.ts` measures each `.fg [data-pair]`. At widths >=1081px it selects the shorter of two columns only when height difference >=120px, the shorter fits the available viewport and the longer does not. Hero grid is excluded. Sticky offset = measured header height + section bar height + 16px (fallback 84+56+16 =156px). Rechecks after load, fonts, resize, image load, FAQ toggle and 450ms later. `field-guide.css` also gives photos beside long text their own bounded sticky frame: max-height `min(700px, calc(100vh - var(--fg-sticky,156px) - 24px))`, minimum photo height 240px. Below 1081px, static columns. JS-selected shorter columns are disabled under reduced motion; the CSS photo sticky rule itself has no reduced-motion override, so preserve that distinction.

Section bar on FieldGuide appears after hero bottom passes header+8px, disappears before footer overlaps it, marks current section, scrolls chips into view. Fade/translation is .28s, disabled under reduced motion. This is useful for long pages, but not a requirement of Devora V3.

## Motion, clip and scroll values

| Mechanic | Provenance and exact values |
|---|---|
| Devora load reveal | `[data-blur-reveal]`: opacity 0, blur 6px, y48 to visible, .6s, .3s sibling stagger, `power1.out` |
| Devora section reveal | `[data-scroll-reveal]`: opacity0, blur4px, y24 to visible, .6s, .2s stagger; observer `rootMargin:"0px 0px -8% 0px"`, once; above-viewport content restored immediately |
| Devora image reveal | opacity0, blur6px to visible, .6s, .6s stagger, .2s initial delay |
| Devora Home V3 stage | Scroll `top 5%` through `50% top`, scrub .8; cards 2/3/4 move y120/240/360 to zero; disabled on medium/small/tiny breakpoints |
| Devora character fill | Separate text effect: character mask, blue400 to blue950; `top 90%` to `bottom 20%`, scrub1. Found once on Home V3, absent from service pages |
| CadenceWorks home text | `home.ts`: opacity0, blur6, y48 to visible; .6s; delay i*.3; cubic bezier [.25,.46,.45,.94] |
| CadenceWorks artwork clip | `[data-hero-art]`: opacity0/blur6 to visible, `inset(0% 0% 20% 0%)` to `inset(0% 0% 0% 0%)`; .6s; delay .2+i*.6 |
| CadenceWorks backdrop | scale1.025/translateX(-3px) to scale1/0 over 8s linear, one settling move |
| CadenceWorks home sections | `[data-reveal]`, y24/blur4 to rest, .6s; delay min(i,3)*.1; observer threshold .08, bottom margin -6%, once; no opacity hiding |
| CadenceWorks heading masks | `scroll.ts`: SplitText lines with line masks, yPercent120 to rest, .9s, `expo.out`, stagger .08, trigger `top 86%`, once |
| AI detail hero | `ai-page.ts`: SplitText lines, delay .08s, yPercent120, duration1.05, `expo.out`, stagger .08; supporting content y16/autoAlpha0, .8s, `power3.out`, stagger .06, overlap .8s |
| Diagram draw | `diagram.ts`: desktop >=1081px, wire draws 0 to100% and dot follows path; `top 80%` to `bottom 95%`, scrub .6. <=1080px each node lights at `top 60%`, unlights on reverse |
| FieldGuide chart clip | SVG clip rectangle width expands release by release, `top 92%` to `bottom 95%`, scrub .6. This is a chart, not a photograph wipe |
| Page navigation | `base.css`: native cross-document view transitions; outgoing fade .16s, incoming fade/y10 .32s; header identity held; navigation transition disabled with reduced motion |
| FAQ | Shared `.faq details`: open height+opacity .36s, close .28s; plus uses spring. Native details remain usable when motion is skipped. Services-specific native FAQ is structurally similar but should not be assumed to use this selector |

**Clip evidence limitation:** the Devora extraction explicitly found no large editorial photo clip-path wipe in its service/Home V3 pages. Shared stylesheet clip declaration was a popover reset; runtime clips were small SVG groups. CadenceWorks' inset hero artwork clip is an implemented adaptation. Executra cover entrances and Verdentix sticky media/character transitions are separate research lanes. Do not claim every clip or sticky motion comes from Devora.

## Reduced motion and safe defaults

Devora reveal setup skips `js-reveal` under `prefers-reduced-motion:reduce`. CadenceWorks hero/reveal/AI scripts skip animations, `ui.ts` skips delayed ScrollTrigger imports, inner.css disables HTML smooth scrolling under reduced motion, and Services CSS disables transitions. Services imports base.css directly, whose HTML smooth scrolling has no equivalent reduced-motion override; avoid copying that omission. `Base.astro` adds `js preload` with a 1200ms escape timer; content is readable without JS. `base.css` adds .16em bottom room to SplitText masks to prevent clipped descenders. Preserve these fallbacks. Do not conceal complete text sections until a trigger fires.

Old `ServicesStage.astro`, `ServicesBlueprint.astro`, `services-stage.ts`, `services-blueprint.ts`, and `services-index.ts` remain from November service concepts. Comments record Bhavesh chose the index for that earlier homepage. They must not be treated as evidence of current December Services behavior just because the files remain. Current `services.astro` does not import the old stage.

## Dependencies and assets

`site/package.json`: Astro 7.4.4, GSAP 3.15.0, Motion 14.7.1, `@astrojs/markdown-satteri` 0.4.6. Read-only version evidence, not a recommendation to install these into FactoryJet. Existing scripts use GSAP ScrollTrigger/SplitText/DrawSVGPlugin/MotionPathPlugin and Motion Web Animations. No Lenis, THREE, WebGL or Spline implementation was established in the Devora evidence.

`astro.config.mjs`: local build-served Onest 400-700 and Geist Mono 400/500, Latin. Current base assigns Onest to headings and body. Earlier research's Funnel advice is stale for this approved design.

Current Services photos under `site/public/images/photos/services/`, each `-720.webp` and `-1410.webp`: `hero-process-map`, `practice-ai-workflow`, `practice-cyber-access`, `practice-fde-onsite`, `practice-software-mobile-warehouse`, `practice-data-cloud-desk`, `practice-erp-crm-drawing`. `ServicesPhoto` supplies responsive images; alt text identifies fictional people/illustration. Photo provenance/register: `site-plan/factory/photo-register/redesign-2026-12-release-1.md`. Raw Devora media is research evidence, not CadenceWorks production media. Reuse mechanics for FactoryJet; its brand rules and approved local media still control the final pages.

Checked by reading approval records, source CSS/TS/Astro, research extraction, git log/worktrees/status. Not checked: current live appearance, browser timing, physical device or Safari, performance and form delivery. No new design approval was inferred from passing historical QA counts.
