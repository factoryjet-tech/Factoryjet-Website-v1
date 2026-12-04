import type { CaseStudy } from './index'

// ─── DTF Virginia: custom Shopify theme rebuild that kept search traffic ────
// Added 2026-12-03. Naming, logo and store screenshots approved by Bhavesh
// (29 Oct and 13 Nov 2026). Bhavesh approved on 3 Dec 2026 publishing the
// Search Console figures below and Marlin Lee's quote.
//
// Sources, all first-party:
// - Theme repo ~/Clients/DTF Virginia/rudi-theme-dtf-virginia-factoryjet:
//   README.md, HANDOVER.md (395-URL table, word counts), PROJECT-RULES.md
//   (Marlin's quote, verbatim), git log (first commit 13 Aug 2026; content
//   parity commit 16 Sep 2026; Cardinal rebuild 14 Sep 2026).
// - Traffic report sent to Marlin on 22 Oct 2026:
//   SEO-AI-Search-2026-10/build/out/dtf-virginia-traffic-drop-2026-10-22.html
//   (Search Console, 1 Sep to 20 Oct 2026; live date 3 Oct 2026).
// - Screenshots of dtfvirginia.com taken 3 Dec 2026 in a clean browser
//   (no preview cookie), cookie banner declined, rewards prompt closed.
// "Founder" is the title DTF Virginia uses for Marlin on its own author page.
// No sales, order or revenue figure is published: none was measured for this.
export const dtfVirginiaCaseStudy: CaseStudy = {
  slug: 'dtf-virginia-shopify-theme-rebuild',
  seoTitle: 'DTF Virginia: Shopify Theme Rebuild Without SEO Loss',
  metaDescription:
    'How FactoryJet rebuilt DTF Virginia’s Shopify theme across 395 live URLs, recovered 174,000 words of copy, and kept clicks to its selling pages level.',
  snapshot: {
    who: 'DTF Virginia, a custom print shop in Hampton and Yorktown, Virginia, that sells DTF transfers, patches and printed apparel on Shopify.',
    problem:
      'The owner wanted a new design but would only go ahead if the store kept its search traffic. Most of the store’s copy lived inside the old paid theme, so a plain theme swap would have deleted it.',
    built:
      'A custom Shopify theme on the same store, with every URL, H1, H2 and internal link carried over, all 395 live URLs checked against a saved baseline, and the store’s upload and sizing tool rebuilt inside the new buy box.',
    status:
      'Live on dtfvirginia.com since 3 October 2026. Clicks from Google to product, collection and city pages held level after launch.',
  },
  serviceLinks: [
    { label: 'Website redesign', href: '/services/website-redesign' },
    { label: 'Shopify theme development', href: '/services/shopify-theme-development' },
    { label: 'Shopify development', href: '/services/shopify-development' },
  ],
  client: 'DTF Virginia',
  tagline: 'A new Shopify theme on a store that could not afford to lose its Google traffic.',
  industry: 'Custom Printing (DTF Transfers)',
  services: [
    'Custom Shopify Theme',
    'Website Redesign',
    'SEO-Safe Theme Launch',
    'Content Recovery',
    'Buy Box and Upload Tool Rebuild',
    'Search and AI Search',
  ],
  headline: 'Rebuilding DTF Virginia’s Shopify Theme Without Losing Search Traffic',
  summary:
    'DTF Virginia sells custom DTF transfers, patches and printed apparel from Hampton, Virginia. FactoryJet replaced its paid theme with a custom Shopify theme on the same store, recovered about 174,000 words of copy a theme swap would have deleted, and launched on 3 October 2026 with clicks to its selling pages holding level.',
  category: 'E-Comm',
  clientUrl: 'https://dtfvirginia.com/',
  location: 'Hampton, Virginia, USA',
  heroStats: [
    { value: '395', label: 'Live URLs checked before launch' },
    { value: '174K', label: 'Words of copy recovered' },
    { value: '31.6 → 31.7', label: 'Daily clicks to selling pages, before and after' },
  ],
  glanceTiles: [
    { label: 'INDUSTRY', value: 'Custom Printing' },
    { label: 'PLATFORM', value: 'Shopify (Online Store 2.0)' },
    { label: 'SCOPE', value: 'Theme Rebuild + Launch' },
    { label: 'MARKET', value: 'United States', note: 'Shops in Hampton and Yorktown, VA' },
    { label: 'TIMELINE', value: 'About 7 Weeks', note: 'First commit 13 Aug, live 3 Oct 2026' },
    { label: 'URLS KEPT', value: 'All 395', note: 'No handle edited, no page deleted' },
  ],
  keyMetrics: [
    { label: 'Live URLs', value: '395', note: 'Blogs, collections, products and pages' },
    { label: 'Copy recovered', value: '~174,000 words', note: 'Page and product copy stored in the old theme' },
    { label: 'Selling-page clicks', value: '31.6 → 31.7 a day', note: 'Google Search Console, before and after launch' },
    { label: 'Launch', value: '3 Oct 2026', note: 'Published on dtfvirginia.com' },
  ],
  headlineMetric: {
    label: 'Clicks to Selling Pages',
    value: '31.6 → 31.7 a day',
    note: 'Products, collections and city pages, 17 Sep to 2 Oct versus 8 to 20 Oct 2026, from Google Search Console',
  },
  resultsMetrics: [
    { label: 'Weekday clicks before launch', value: '138 a day', note: '17 Sep to 2 Oct 2026' },
    { label: 'First weekdays on the new theme', value: '134 a day', note: '5 to 7 Oct 2026' },
    { label: 'URLs changed', value: '0 of 395' },
    { label: 'Page copy recovered', value: '91,124 words' },
    { label: 'Product copy recovered', value: '83,083 words' },
    { label: 'H2 headings carried over', value: '~1,485' },
  ],
  challenge:
    'DTF Virginia is a custom print shop with shops in Hampton and Yorktown, Virginia. It sells DTF transfers, UV DTF, patches, woven labels and printed apparel. The store ran on a paid Shopify theme, and the owner, Marlin Lee, wanted a new design.\nWhen he saw our first mockup he liked it, and then named the real condition: his search traffic had to survive the change. His SEO agency asked the same thing in its first message: what stops URLs changing or pages disappearing?\nURLs were the easy half. On Shopify they belong to products, collections, pages and blog posts, not to the theme, so a theme swap keeps them. The copy was the hard half. When we crawled all 395 live URLs, we found that only 59 words of page copy sat in Shopify\'s own page content field. Everything else lived inside the old theme.',
  challengePullQuote:
    'The URLs were safe by design. The copy was not: most of it lived inside the old theme.',
  approach:
    'We treated the launch as a search migration, even though no URL was moving. Marlin agreed that existing copy could be restyled, moved lower on a page or folded into accordions, but not removed, so every check was written to that rule.',
  approachSteps: [
    {
      title: 'Baseline',
      body: 'We saved each of the 395 live URLs: its H1, headings in order, word count, internal links, canonical tag and structured data types.',
    },
    {
      title: 'Recovery',
      body: 'We took the copy that lived in the old theme from that crawl and rebuilt it into the new theme\'s sections and templates.',
    },
    {
      title: 'Parity checks',
      body: 'A script compares every page in the new theme against the baseline and fails if a heading or link is missing anywhere on the page.',
    },
    {
      title: 'Final comparison',
      body: 'Before launch, a sentence-level comparison against a fresh crawl flagged copy on 81 products and 96 pages. We restored all of it.',
    },
    {
      title: 'Review rounds',
      body: 'Every round went to Marlin\'s developer and SEO agency on a preview theme with the comparison report, so nothing reached the live store without the people responsible for it seeing the difference first.',
    },
  ],
  challengeList: {
    heading: 'What a plain theme swap would have deleted',
    items: [
      '91,124 words of page copy stored inside the old theme\'s sections',
      '83,083 words of product copy stored the same way',
      'About 1,485 H2 headings',
      'The artwork upload and sizing tool, which was custom theme code, not an app',
      'App embeds, gang-sheet builder blocks and tracking tags, which are set per theme',
    ],
  },
  techStack: [
    'Shopify Online Store 2.0',
    'Liquid',
    'JavaScript',
    'Python (crawl and parity checks)',
    'Google Search Console',
  ],
  solution:
    'The new theme covers the whole store: home page, collection and product templates, the cart, blog and article pages, the city landing pages and the support pages. Every existing H1, H2, paragraph and keyword link carries over word for word, and the H1 on the home page matches the old one exactly.\nThe hardest single part was the buy box. DTF Virginia\'s upload, size and shape tool, which customers use to send artwork and price a custom print, was custom code inside the old theme rather than an app. We rebuilt it inside the new buy box and kept everything it sends to the print shop identical, so orders reach production the same way as before. Gang-sheet builder blocks, app embeds and tracking tags were carried over before launch.\nSince launch we have run search and AI search work for the store, starting with naming AI crawlers in robots.txt.',
  screenshots: [
    {
      src: '/images/work/dtf-virginia-desktop.webp',
      alt: 'DTF Virginia home page on desktop, on the custom Shopify theme built by FactoryJet',
      caption: 'Home page on the new theme, live on dtfvirginia.com (screenshot taken 3 Dec 2026).',
      device: 'desktop',
    },
    {
      src: '/images/work/dtf-virginia-mobile.webp',
      alt: 'DTF Virginia home page on a mobile phone',
      caption: 'The same page on a phone.',
      device: 'mobile',
    },
  ],
  results:
    'The new theme went live on 3 October 2026. We read the store\'s Google Search Console data day by day from 1 September to 20 October. Before launch, the site averaged 138 clicks a weekday. In the first three weekdays on the new theme it averaged 134. Clicks to the pages that sell, meaning products, collections and city pages, were 31.6 a day before launch and 31.7 a day after.\nTwo things did move, and we report both. From 8 October, weekday clicks across the site fell to 119 a day. That was the day a Google spam update finished, and one blog post about DTF printers lost almost all of its showings for the search "dtf printer". The selling pages did not drop. The new theme also asked for pictures in new sizes, which Google Images treats as new pictures, so image search showings fell from 3,902 to 1,577 a day. Google was already finding them again: showings were back to 2,041 a day by 20 October. We also removed a brand suffix the theme had added to page titles.\nWe are not publishing sales or order figures here because we did not measure them for this project.',
  testimonial: {
    quote: "If we can find a way to ensure that we don't lose our SEO traffic I think we may have a deal.",
    author: 'Marlin Lee',
    title: 'Founder, DTF Virginia, on our first design mockup',
  },
  imageUrl: '/images/case-studies/dtf-virginia-shopify-theme-rebuild-hero.jpg',
  ogImageUrl: '/images/case-studies/dtf-virginia-shopify-theme-rebuild-og.png',
  publishedDate: '2026-12-03',
  modifiedDate: '2026-12-03',
  ctaTeaser: 'Want a new Shopify design but worried about your Google traffic? We can show you what your current theme is holding before you decide.',
  relatedSlugs: ['shopholistico-shopify-store', 'exaco-shopify-quickbooks-enterprise'],
  faqs: [
    {
      q: 'Does changing my Shopify theme change my URLs?',
      a: 'No. On Shopify, product, collection, page and blog URLs belong to those records, not to the theme. A theme swap on the same store keeps every URL. DTF Virginia kept all 395 of its live URLs because no handle was edited and no page was deleted.',
    },
    {
      q: 'Then how can a theme swap hurt SEO?',
      a: 'Through the copy. Many paid themes store page text inside their own sections instead of in Shopify\'s content fields. When you switch themes, that text goes with the old theme. On DTF Virginia\'s store, only 59 words of page copy sat in Shopify\'s page content field. About 174,000 words of page and product copy lived in the old theme.',
    },
    {
      q: 'How do I find out how much of my copy lives in my theme?',
      a: 'Crawl your live store and compare what each page shows with what Shopify stores in the page or product description field. The gap is what a theme swap would drop. We did this for all 395 DTF Virginia URLs before writing any of the new theme.',
    },
    {
      q: 'Can a new design move or shorten old content and still keep rankings?',
      a: 'Moving and restyling is usually fine. Deleting is the risk. Marlin agreed that copy could be moved lower, restyled or folded into accordions, but every heading, paragraph and keyword link had to stay. Our checks ask only whether each heading still exists somewhere on the page, so a heading can move without failing the check.',
    },
    {
      q: 'What happens to custom tools inside the old theme?',
      a: 'They have to be rebuilt. DTF Virginia\'s artwork upload and sizing tool was custom code inside the old theme, not an app, so it would not carry over by itself. We rebuilt it in the new buy box and kept the data it sends to the print shop the same, so orders arrive in the same format.',
    },
    {
      q: 'Will my apps keep working after a theme change?',
      a: 'Only if someone switches them back on. App embeds and app blocks are set per theme, so a new theme starts without them. Before DTF Virginia launched, we listed the apps running on the live site and carried over the gang-sheet builder blocks, app embeds and tracking tags.',
    },
    {
      q: 'Did traffic drop after the launch?',
      a: 'Not on the pages that sell. Clicks to products, collections and city pages were 31.6 a day before launch and 31.7 after. Site-wide weekday clicks fell from 8 October, the day a Google spam update finished, mostly because one blog post about DTF printers lost its place for "dtf printer". Image search showings dipped because of new picture sizes and were recovering by 20 October.',
    },
    {
      q: 'How long does a theme rebuild like this take?',
      a: 'DTF Virginia took about seven weeks from first commit on 13 August 2026 to launch on 3 October 2026. That included the crawl, the content recovery, the buy box rebuild and review rounds with the owner, his developer and his SEO agency. A store with less copy inside its theme would take less time.',
    },
  ],
}
