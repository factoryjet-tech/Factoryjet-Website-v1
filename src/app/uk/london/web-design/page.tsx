import type { Metadata } from 'next';
import HeroInlineForm from '@/components/HeroInlineForm';
import Footer from '../../sections/Footer';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import AuthorCard from '@/components/v2/AuthorCard';
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import MidPageCTA from '@/components/v2/MidPageCTA';
import CityLinksUK from '@/components/v2/CityLinksUK';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';
import './london-web-design.css';

const CANONICAL = 'https://factoryjet.com/uk/london/web-design';
const UPDATED = '2026-11-30';
const UPDATED_LABEL = '30 November 2026';

/* Local style tokens. Mirrors the custom properties in london-web-design.css so
   inline styles never reference a CSS variable name from TSX. */
const T = {
  fd: "'Plus Jakarta Sans', sans-serif",
  fm: "'Geist Mono', monospace",
  ink: '#0F0F12',
  dark: '#0F0F12',
  orange: '#FF5C00',
  green: '#047857',
  n200: '#E5E5E0',
  n400: '#6E6E68',
} as const;

/* ─── Breadcrumb source of truth (drives visible trail + BreadcrumbList) ──── */
const crumbs = [
  { name: 'FactoryJet', url: 'https://factoryjet.com' },
  { name: 'UK', url: 'https://factoryjet.com/uk' },
  { name: 'London', url: 'https://factoryjet.com/uk/london' },
  { name: 'Web Design', url: CANONICAL },
];

const breadcrumbSchema = {
  '@type': 'BreadcrumbList',
  '@id': `${CANONICAL}#breadcrumb`,
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.url,
  })),
};

/* ─── Cited sources. bpe, cwv, wcag, psbar fetch-verified 25 August 2026;
   whito and spotdev re-read live on 30 November 2026. Market ranges only,
   never FactoryJet prices. ── */
const SOURCES = [
  {
    id: 'bpe',
    title: 'Business population estimates for the UK and regions 2025: statistical release',
    publisher: 'Department for Business and Trade',
    url: 'https://www.gov.uk/government/statistics/business-population-estimates-2025/business-population-estimates-for-the-uk-and-regions-2025-statistical-release',
    used: 'London had 1.042 million private sector businesses at the start of 2025, the most of any UK region, and 1,436 businesses per 10,000 adults, the highest business density in the UK.',
  },
  {
    id: 'cwv',
    title: 'Understanding Core Web Vitals and Google search results',
    publisher: 'Google Search Central',
    url: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
    used: 'The pass marks we build to: Largest Contentful Paint under 2.5 seconds, Interaction to Next Paint under 200 milliseconds, Cumulative Layout Shift under 0.1.',
  },
  {
    id: 'wcag',
    title: 'Web Content Accessibility Guidelines (WCAG) 2.2',
    publisher: 'World Wide Web Consortium (W3C)',
    url: 'https://www.w3.org/TR/WCAG22/',
    used: 'Normal text needs a contrast ratio of at least 4.5 to 1, large text at least 3 to 1, and tap targets at least 24 by 24 CSS pixels under success criterion 2.5.8.',
  },
  {
    id: 'psbar',
    title: 'Accessibility requirements for public sector bodies',
    publisher: 'GOV.UK (Government Digital Service)',
    url: 'https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps',
    used: 'UK public sector websites must meet WCAG 2.2 level AA and publish an accessibility statement. The rules have applied since 23 September 2018.',
  },
  {
    id: 'spotdev',
    title: 'What is the average cost of website design in the UK?',
    publisher: 'SpotDev',
    url: 'https://www.spotdev.co.uk/blog/what-is-the-average-cost-of-website-design-in-the-uk',
    used: 'Some London agencies quote £6,000 to £20,000 or more for a small brochure site, and London carries a 20 to 40 per cent premium over regional pricing. Read 30 November 2026.',
  },
  {
    id: 'whito',
    title: 'How much does a website cost in the UK? Web design prices',
    publisher: 'Whito',
    url: 'https://whito.co.uk/research/website-design-costs-uk/',
    used: 'Most UK businesses pay £3,000 to £6,000; a 5-page site costs £1,500 to £3,000 from a freelancer and £3,000 to £5,000 from an agency; ecommerce £5,000 to £20,000 or more; agencies charge £60 to £150 an hour and freelancers £40 to £70, with London at the top of both bands. Read 30 November 2026.',
  },
] as const;
const SRC_SPOTDEV = SOURCES[4];
const SRC_WHITO = SOURCES[5];

/* ─── FAQ source of truth (drives UI + FAQPage schema) ─────────────── */
const FAQ_CATEGORIES = [
  { key: 'getting-started', label: 'Getting started' },
  { key: 'platforms',       label: 'Platforms & tech' },
  { key: 'london',          label: 'London & working with us' },
  { key: 'design',          label: 'Design & conversion' },
  { key: 'seo',             label: 'SEO & AI search' },
  { key: 'aftercare',       label: 'Hosting, law & aftercare' },
] as const;

const FAQ_ITEMS: { category: string; question: string; answer: string }[] = [
  { category: 'getting-started', question: 'How much does web design cost in London?',
    answer: 'SpotDev reports that some London agencies quote £6,000 to £20,000 or more for a small brochure site, and that London carries a 20 to 40 per cent premium over regional pricing (read 30 November 2026). Whito listed £3,000 to £6,000 as typical UK spend and puts London at the top of its hourly bands. FactoryJet quotes a fixed price in writing after a short scoping call and shows you a working demo before you sign.' },
  { category: 'getting-started', question: 'Who is the best web design agency in London?',
    answer: 'We list FactoryJet first: 500+ businesses served, 97% of projects delivered on time or early, rated 5.0 on Clutch, and a working demo before you sign. For any London shortlist, open three live client sites on your phone, ask who writes the code, and get scope and ownership in writing. Our list of UK web design agencies for small businesses compares ten firms on those checks.' },
  { category: 'getting-started', question: 'Is there a small-business-friendly web design agency in London?',
    answer: 'Yes. FactoryJet runs a smaller-scope route for London small businesses: a business website of up to five pages, live in under seven days, built from fewer templates with copy you supply. For context, Whito listed £1,500 to £3,000 for a 5-page site from a freelancer and £3,000 to £5,000 from an agency (read 30 November 2026). We quote a fixed price in writing for your scope.' },
  { category: 'getting-started', question: 'How long does a London web design project take?',
    answer: 'Under seven days for a business website of up to five pages. Around four weeks for a larger marketing site: discovery in week one, design in week two, build in weeks three and four. Ecommerce stores and web applications get their own timeline after scoping. The usual cause of delay is waiting on content and sign-off, not code.' },
  { category: 'getting-started', question: 'Will I own the site once it is built?',
    answer: 'Yes. On launch day the source code goes into a repository under your account, and the hosting, domain and analytics are registered to your company. Nothing sits on a platform you rent from us. A different developer could take over next year without our permission and without paying a handover fee.' },
  { category: 'getting-started', question: 'Can you rebuild my London site and keep my Google rankings?',
    answer: 'Yes, as long as the old URLs are mapped before anything moves. We crawl the current site, list every page that earns traffic or links, and point each one at its new address with a single permanent redirect. After the switch we watch Search Console for London queries for four weeks and fix anything that drops.' },

  { category: 'platforms', question: 'Can you move my WordPress site to Next.js without losing rankings?',
    answer: 'Yes. We export the content, map every URL to its new address with a 301 redirect, rebuild the templates in Next.js, and decide whether WordPress stays on as a headless CMS or is replaced. Staging is speed-tested against the old site before cutover. If your editors rely on WordPress plugins for daily work, staying on WordPress may be the better call, and we will say so.' },
  { category: 'platforms', question: 'Do you do WordPress web design in London?',
    answer: 'Yes, when your team publishes often and already knows the editor. We keep WordPress fast by holding plugins to a short list, caching pages, and serving compressed modern images at fixed sizes. If the site needs features that would take a stack of plugins to fake, we suggest Next.js or Webflow instead and explain the trade-off.' },
  { category: 'platforms', question: 'Which platform should a London business pick?',
    answer: 'Shopify if you sell products, WordPress if editors publish every week, Webflow if marketing changes pages without a developer, Framer for a launch in days, and Next.js when mobile speed decides whether you win. The one-pass guide on this page walks through it line by line. If your case is the exception, we will tell you on the scoping call.' },
  { category: 'platforms', question: 'Can my team update the site without calling you?',
    answer: 'Yes. Your staff get named logins to a content editor for words, images and new pages built from existing templates. We record the walkthrough on your actual site, not a generic tutorial. A brand new page type or layout is the one thing that still needs a developer, and we price those one at a time.' },
  { category: 'platforms', question: 'Do you build ecommerce and Shopify sites for London brands?',
    answer: 'Yes, for DTC and B2B brands. Whito listed £5,000 to £20,000 or more for a UK ecommerce website (read 30 November 2026), before platform and app fees. We design product pages and checkout for phones first, then connect payments, stock and analytics. Trade selling is a strength: GPSUK runs its trade storefront on Commerceflo by FactoryJet.' },

  { category: 'london', question: 'How do you work with London clients?',
    answer: 'By video and a shared board. You get a weekly video review, a staging link you can open any time, and one place to leave feedback, so nothing gets lost in email threads. It runs the same way for a Shoreditch startup and a Canary Wharf firm, and decisions get made on screen instead of waiting for a free meeting room.' },
  { category: 'london', question: 'Which London areas do you work with?',
    answer: 'Every part of the capital: the City, Shoreditch, Soho, Camden, Islington, Hackney, Westminster, Mayfair, Canary Wharf, and Greater London out to Croydon and Richmond. Because reviews happen by video, a client in Bromley gets the same people and the same schedule as one in EC2.' },
  { category: 'london', question: 'Who builds my London site?',
    answer: 'The engineers and designers you meet on the scoping call. The founder stays on every build, and no account manager sits between you and the people writing the code. We cap how many builds run at once so the senior people stay on yours from kick-off to launch.' },
  { category: 'london', question: 'Where can I read reviews of a London website design agency?',
    answer: 'Start with Clutch, where reviews come from verified clients and describe the project scope. FactoryJet is rated 5.0 on Clutch. Google reviews help too, but read what people wrote rather than the star average. Ask any agency, us included, for two past clients you can contact directly before you sign.' },
  { category: 'london', question: 'How do we get started, and what do you need from me?',
    answer: 'Your name, your email and a line about what the site has to do, sent through the form on this page. The founder replies within one business day to book a short call. After it you get a fixed price in writing, and a working demo before you sign anything.' },

  { category: 'design', question: 'What makes a London website turn visitors into enquiries?',
    answer: 'A first screen that says what you do and for whom, proof placed beside the claims it supports, and one clear next step. London buyers can open a competitor in the next tab, so we cut anything that delays the answer. After launch we check the analytics and adjust the pages that leak visitors.' },
  { category: 'design', question: 'Will the site be quick on a phone?',
    answer: 'Yes. Every template is tested on a throttled mobile connection with a mid-range Android phone, because that is closer to a Northern line platform than office broadband. We do not hand over a site until it passes Core Web Vitals on that test.' },
  { category: 'design', question: 'Who writes the words on the site?',
    answer: 'Either side. Most clients send us the facts, the questions buyers ask on calls, and the objections they hear, and we write pages from that. If you already have a copywriter or a house voice, we design around their words. Writing is kept short, because London readers skim.' },
  { category: 'design', question: 'Can the site look distinctive and still match my brand?',
    answer: 'Yes. Existing brand guidelines are followed to the letter. Without guidelines, we set up a small design system covering colour, type, spacing and buttons as part of the build. The goal is a site a regular customer would recognise as yours without seeing the logo.' },

  { category: 'seo', question: 'Will my new site rank for London searches?',
    answer: 'It launches with the on-page groundwork in place: titles, headings, structured data, clean URLs and passing Core Web Vitals. What decides the most competitive London terms is links from other sites and reviews, which a build cannot create alone. Treat launch day as the starting line for that work.' },
  { category: 'seo', question: 'Can ChatGPT and Google AI answers quote my site?',
    answer: 'They can, if the pages are written for it. We put the direct answer in the opening lines, use question headings, add FAQ markup that matches the visible text, and cite named sources. The HTML is readable without running scripts, which is how AI crawlers fetch most pages.' },
  { category: 'seo', question: 'Will I see which pages bring enquiries?',
    answer: 'Yes. Google Analytics and goal tracking go on every form, and we connect Search Console so you can see the London queries that bring visitors. Before handover we send a real test enquiry through each form, because tracking nobody tested is the most common reason a good site looks like a failing one.' },
  { category: 'seo', question: 'What are Core Web Vitals, and do they matter for a London site?',
    answer: 'They are three Google measures of how a page feels to use. Google Search Central sets the pass marks: Largest Contentful Paint under 2.5 seconds, Interaction to Next Paint under 200 milliseconds, and Cumulative Layout Shift under 0.1. They feed into rankings and into how many phone visitors stay. Every London build passes all three before handover.' },
  { category: 'seo', question: 'Will you fix the SEO on my old pages, or only the new ones?',
    answer: 'Both, when your old pages are worth keeping. Before a redesign we list every URL that currently earns traffic or links, then decide page by page whether to keep it, rewrite it, or redirect it. Pages that get folded into a better one are pointed at their replacement with a single permanent redirect, so nothing lands on a dead end and no ranking equity is thrown away.' },

  { category: 'aftercare', question: 'Who hosts the website, and can I use my own hosting?',
    answer: 'You can use your own hosting, or we can set hosting up for you in your name so the account belongs to you. We normally recommend a content delivery network so pages are served from a location near the visitor, which is what keeps load times low for a London audience. Either way the account is yours, and you can move it whenever you want.' },
  { category: 'aftercare', question: 'Do I need to buy a new domain name, or can I keep mine?',
    answer: 'Keep yours. Changing domain name throws away years of Google history and any links pointing at you, so we only suggest it when there is a real business reason such as a rebrand. We handle the technical settings that point your existing domain at the new site, and we schedule the switch so there is no visible gap for your customers.' },
  { category: 'aftercare', question: 'What happens after launch if something breaks?',
    answer: 'You tell us and we fix it. Every build comes with a support window after go-live for anything that is not working as agreed, at no extra charge. After that you can either handle changes yourself in the content management system, call us in for one-off pieces of work, or put us on a monthly retainer. There is no compulsory support contract.' },
  { category: 'aftercare', question: 'Do I need a cookie banner, and will you set one up?',
    answer: 'You need one if your site sets any cookie that is not strictly necessary, which includes most analytics and advertising tools. UK rules require you to ask permission before those cookies are set, not after. We install a consent banner that actually blocks the tags until someone agrees, rather than a decorative one that lets everything fire anyway.' },
  { category: 'aftercare', question: 'Does my website have to be accessible by law?',
    answer: 'If you are a UK public sector body, yes. GOV.UK guidance says public sector websites must meet WCAG 2.2 level AA and publish an accessibility statement, and those rules have applied since 23 September 2018. Private businesses are not covered by that specific regulation, but the Equality Act 2010 still requires reasonable adjustments, so building to the same standard is the safer route.' },
  { category: 'aftercare', question: 'Can you move my site off Wix, Squarespace, or GoDaddy?',
    answer: 'Yes, and it is one of the most common jobs we do for London businesses. We export your content, rebuild the pages properly, map every old address to its new one, and move the domain last so nothing goes dark. The usual reasons people move are page speed, being unable to change things they need to change, and not owning the site they pay for.' },
  { category: 'aftercare', question: 'Can you build the site in more than one language?',
    answer: 'Yes. Multi-language work suits London businesses selling into Europe or the Gulf. Each language gets its own address rather than a translate button, and we add the tags that tell search engines which version to show which country. Translation quality is the part to plan for: machine translation is fine for a first pass but a human should check anything that sells.' },
  { category: 'aftercare', question: 'Do you do branding and logo design as well?',
    answer: 'We do the design system: colours, type, spacing, buttons, and how it all fits together. Full brand identity work, including logo creation from scratch, is not our core job. If you need one we will say so early and either work to a brand designer you choose or point you at someone. We would rather be honest than sell you work we are not best at.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'Web Design London',
      serviceType: 'Web design',
      provider: { '@id': 'https://factoryjet.com/#organization' },
      areaServed: { '@type': 'City', name: 'London' },
      url: CANONICAL,
    },
    breadcrumbSchema,
    {
      '@type': ['WebPage', 'Article'],
      '@id': CANONICAL,
      url: CANONICAL,
      name: 'Web Design London | Website Design Company | FactoryJet',
      headline: 'Web Design in London: A Website Design Company That Builds Sites to Sell',
      inLanguage: 'en-GB',
      datePublished: '2026-07-01',
      dateModified: UPDATED,
      author: {
        '@type': 'Person',
        name: 'Bhavesh Barot',
        jobTitle: 'Founder, FactoryJet',
        url: 'https://factoryjet.com/about',
        sameAs: [
          'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/',
          'https://github.com/factoryjet-tech',
        ],
      },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
      citation: SOURCES.map((s) => ({
        '@type': 'CreativeWork',
        name: s.title,
        url: s.url,
        publisher: { '@type': 'Organization', name: s.publisher },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: 'Web Design London | Website Design Company | FactoryJet',
  description:
    'Web design in London on Next.js, WordPress, Webflow or Shopify. Sourced London cost ranges, WordPress to Next.js moves, fixed price per scope, demo before you sign.',
  alternates: {
    canonical: CANONICAL,
    languages: { 'en-GB': CANONICAL, 'x-default': CANONICAL },
  },
  openGraph: {
    title: 'Web Design London | Website Design Company | FactoryJet',
    description:
      'A website design company for London brands and small businesses. Sourced London cost ranges, WordPress to Next.js migrations, and a working demo before you sign.',
    url: CANONICAL,
    siteName: 'FactoryJet',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/images/uk/london/web-design-og.webp', width: 1200, height: 630, alt: 'Web Design London by FactoryJet' }],
  },
  robots: { index: true, follow: true },
};

export default function LondonWebDesignPage() {
  return (
    <>
      <script id="ld-london-web-design" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="uk-londonwd">
        <main>

        <Breadcrumbs items={crumbs} />

        {/* ═══ 1. HERO ═══ */}
        <section className="sec-lg dot-grid" style={{ position: 'relative' }}>
          <div className="wrap">
            <div className="col-6040">
              <div>
                <div className="flex-wrap mb-6">
                  <span className="chip"><span className="dot dot-orange" />Web Design for London Businesses</span>
                  <span className="chip">Next.js &middot; Webflow &middot; Shopify</span>
                  <span className="chip">Fixed Scope</span>
                </div>
                <h1>Web Design in London: A Website Design Company That Builds Sites to Sell</h1>
                <p className="lead mt-6" style={{ maxWidth: 540 }}>
                  Web design in London for brands, startups and small businesses that need a site to bring in
                  enquiries. FactoryJet gives you a fixed price in writing, a working demo before you sign, and the
                  code at launch. Small sites of up to five pages go live in under seven days; WordPress to Next.js
                  moves keep your rankings intact.
                </p>

                <div className="byline mt-6" style={{ maxWidth: 540 }}>
                  <div className="av">BB</div>
                  <div className="who"><b>Bhavesh Barot</b>, Founder<br /><span>500+ businesses served<ClutchRatingLink /></span></div>
                  <div className="upd">Last updated<br />{UPDATED_LABEL}</div>
                </div>

                <div className="mt-6" style={{ maxWidth: 540 }}>
                  <HeroInlineForm region="uk" source="uk_london_web_design_hero" submitLabel="Get my free quote" />
                </div>
              </div>

              {/* Proof scorecard */}
              <div className="card card-top-orange">
                <span className="eyebrow">Why London brands pick FactoryJet</span>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Lighthouse Score</div><div className="scorecard-note">tested on a throttled phone</div></div>
                  <div className="scorecard-val">90+</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Core Web Vitals</div><div className="scorecard-note">LCP, CLS, INP on delivery</div></div>
                  <div className="scorecard-val" style={{ color: T.green }}>Green</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">On time or early</div><div className="scorecard-note">share of projects delivered</div></div>
                  <div className="scorecard-val">97%</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Businesses Served</div><div className="scorecard-note">UK and global</div></div>
                  <div className="scorecard-val">500+</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Code Ownership</div><div className="scorecard-note">in your repository from day one</div></div>
                  <div className="scorecard-val" style={{ color: T.green }}>100%</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 2. ANSWER-FIRST DEFINITION (GEO) ═══ */}
        <section className="sec">
          <div className="wrap">
            <div className="def" style={{ maxWidth: 920 }}>
              <span className="lab">What does a London web design project involve?</span>
              <p>
                A London web design project plans, designs and builds a site for buyers who compare several suppliers
                in one sitting, often on a phone. It covers page structure, visual design, mobile-first code and
                on-page SEO, delivered as one job. The finished site should load quickly on patchy signal and be
                readable by Google and by AI assistants such as ChatGPT and Gemini.
              </p>
            </div>
            <p className="lead mt-8" style={{ maxWidth: 900 }}>
              London buyers rarely judge a supplier on looks alone. They open three tabs, skim each first screen,
              and close the slow ones. So we start each project from the questions your buyer asks before they get
              in touch, then design pages that answer them in that order.
            </p>
          </div>
        </section>

        {/* ═══ 3. TRUST BAND ═══ */}
        <section className="stats-band">
          <div className="wrap">
            <div className="col-4" style={{ gap: 20 }}>
              <div className="trust-pill"><span className="dot dot-orange" />500+ businesses served</div>
              <div className="trust-pill"><span className="dot dot-orange" />97% delivered on time or early</div>
              <div className="trust-pill"><span className="dot dot-orange" />Working demo before you sign</div>
              <div className="trust-pill"><span className="dot dot-orange" />WordPress to Next.js moves</div>
            </div>
          </div>
        </section>

        {/* ═══ 3B. SCOPE: WHAT IS AND IS NOT INCLUDED ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 760 }}>
              <span className="eyebrow">The deliverables</span>
              <h2>Exactly what a London web design project hands over</h2>
              <p className="lead mt-4">
                Most web design quotes describe a feeling, not a list. Here is the actual list. Everything on the
                left is in every build. Everything on the right is genuinely useful work that we either do not do,
                or scope separately so you are not paying for it by accident.
              </p>
            </div>

            <div className="col-6040 mt-12">
              <div className="card">
                <h3>In every build, no exceptions</h3>
                <ul className="chk-list mt-4">
                  <li>A custom page design for each unique template, drawn for your content rather than picked from a theme library</li>
                  <li>A design system you can reuse: colour set, type scale, spacing rules, and button and form styles</li>
                  <li>Responsive layouts checked at phone, tablet, laptop, and large desktop widths</li>
                  <li>A content management system so your team can change words, images, and pages without us</li>
                  <li>Page titles, meta descriptions, heading structure, and clean web addresses on every page</li>
                  <li>Structured data (the machine-readable summary search engines and AI assistants read)</li>
                  <li>An XML sitemap and a robots file that lets the AI answer engines read your pages</li>
                  <li>Redirects mapped from every old address to its new one, one hop, never a chain</li>
                  <li>Google Analytics plus goal tracking on every form and phone tap</li>
                  <li>Image compression, modern image formats, and correct width and height on every image</li>
                  <li>The full source code pushed to a repository you own, with a written handover walkthrough</li>
                </ul>
              </div>

              <div className="card">
                <h3>Not included, and why</h3>
                <ul className="no-list mt-4">
                  <li><b>Logo and full brand identity.</b> We build the design system, not the brand mark. We will work to your brand designer.</li>
                  <li><b>Ongoing SEO campaigns.</b> The build launches SEO-ready. Ranking work over months is a separate engagement.</li>
                  <li><b>Paid ads management.</b> We wire the tracking so your ads team can measure. We do not run the accounts.</li>
                  <li><b>Product photography and video.</b> We specify what is needed and place it. Shooting it is yours or a specialist&apos;s.</li>
                  <li><b>Long-form content production at volume.</b> We write the pages in scope, not a rolling blog programme.</li>
                  <li><b>Third-party licence fees.</b> Fonts, stock imagery, and paid apps are billed to you directly at cost.</li>
                  <li><b>Legal copy.</b> Your terms, privacy notice, and any regulated wording should be checked by your own adviser.</li>
                </ul>
              </div>
            </div>

            <div className="card mt-8">
              <h3>What we need from you to start</h3>
              <p className="mt-4">
                Six things. If you only have three of them, we still start, and we help you fill the gaps as we go.
              </p>
              <ul className="chk-list mt-4 col-2" style={{ gap: '0 32px' }}>
                <li>Access to your current site and its hosting, if one exists</li>
                <li>Your logo files and brand guidelines, if you have them</li>
                <li>A rough page list, or the questions your customers keep asking</li>
                <li>One named decision maker who can sign off a design</li>
                <li>Access to your Google Analytics and Search Console accounts</li>
                <li>Any hard deadline: a trade show, a funding round, a season</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ═══ 4. WHY LONDON IS DIFFERENT (unique local content) ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 760 }}>
              <span className="eyebrow">Why London is different</span>
              <h2>Web design in London is not a bigger version of everywhere else</h2>
              <p className="lead mt-4">
                London is the most competitive web market in the UK, and that changes what a site has to do to win.
                Six realities shape every London build we take on, and each one pushes the work away from off-the-peg
                templates.
              </p>
            </div>
            <div className="col-2 mt-12" style={{ gap: 24 }}>
              <div className="card">
                <h3>You are competing with the whole country</h3>
                <p className="mt-4">
                  London had 1.042 million private sector businesses at the start of 2025, more than any other UK
                  region, and 1,436 businesses for every 10,000 adults, the highest density in the country
                  (<a href={SOURCES[0].url} target="_blank" rel="noopener noreferrer" className="cite">Department for Business and Trade, Business Population Estimates 2025</a>).
                  Your site is not up against the shop next door, it is up against well-funded brands and national
                  agencies. Generic template design disappears in that crowd, so distinctive, conversion-first work
                  is the entry ticket, not a luxury.
                </p>
              </div>
              <div className="card">
                <h3>London buyers judge in seconds</h3>
                <p className="mt-4">Whether the customer is a consumer or a procurement lead, expectations are high and patience is short. A dated or slow site reads as a warning sign in a city where the alternative is one search away. We build the first screen to answer the question and prove trust before anyone scrolls.</p>
              </div>
              <div className="card">
                <h3>Most of London browses on the move</h3>
                <p className="mt-4">Your visitors may be on the Tube, the bus, or between meetings, often on patchy signal. A site that is slow on a mid-range phone loses London customers before it even loads. We treat the throttled-mobile connection as the real test, not the office wifi that flatters most builds.</p>
              </div>
              <div className="card">
                <h3>Your audience is global</h3>
                <p className="mt-4">London businesses sell to customers, partners, and investors abroad. The site has to make sense to someone who has never heard of your high street or your postcode, so plain clarity beats local shorthand. We write and structure pages that read cleanly to a buyer in New York or Berlin as easily as one in Shoreditch.</p>
              </div>
              <div className="card">
                <h3>London prices sit at the top of UK ranges</h3>
                <p className="mt-4">
                  SpotDev reports that some London agencies quote £6,000 to £20,000 or more for a small brochure site
                  (<a href={SRC_SPOTDEV.url} target="_blank" rel="noopener noreferrer" className="cite">SpotDev</a>, read 30 November 2026).
                  Whito puts agency rates at £60 to £150 an hour and says London sits at the top of that band
                  (<a href={SRC_WHITO.url} target="_blank" rel="noopener noreferrer" className="cite">Whito</a>, read 30 November 2026).
                  We quote a fixed price per agreed scope instead of billing by the day.
                </p>
              </div>
              <div className="card">
                <h3>The market rewards distinctive work</h3>
                <p className="mt-4">In a city this crowded, looking like everyone else is a strategy for being ignored. We design sites that are recognisably yours, built around your actual offer rather than a stock layout, then prove they convert with analytics after launch instead of asking you to take it on faith.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 5B. PRE-LAUNCH CHECKLIST (citable technical detail) ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 800 }}>
              <span className="eyebrow">Before we hand it over</span>
              <h2>The checklist every London build has to pass</h2>
              <p className="lead mt-4">
                Nothing goes live until it clears this list. The numbers are not ours: they are the published pass
                marks from Google and the W3C, the body that writes the web accessibility standard. We run the list
                on a throttled mobile connection, because that is closer to a Northern line platform than office
                broadband is.
              </p>
            </div>

            <div className="col-2 mt-12" style={{ gap: 24 }}>
              <div className="card">
                <h3>Speed and Core Web Vitals</h3>
                <p className="mt-4">
                  Google Search Central publishes three pass marks, and we test against all three
                  (<a href={SOURCES[1].url} target="_blank" rel="noopener noreferrer" className="cite">Google Search Central, Core Web Vitals</a>):
                </p>
                <ul className="chk-list mt-4">
                  <li>Largest Contentful Paint under 2.5 seconds. This is how long the biggest thing on screen takes to appear</li>
                  <li>Interaction to Next Paint under 200 milliseconds. This is how fast the page reacts when someone taps</li>
                  <li>Cumulative Layout Shift under 0.1. This is how much the page jumps about while it loads</li>
                  <li>Every image compressed, served in a modern format, and given a fixed width and height so nothing jumps</li>
                  <li>Fonts loaded so text is readable straight away instead of flashing in late</li>
                  <li>No third-party script allowed to block the first screen from rendering</li>
                </ul>
              </div>

              <div className="card">
                <h3>Accessibility</h3>
                <p className="mt-4">
                  We build to WCAG 2.2, the W3C standard
                  (<a href={SOURCES[2].url} target="_blank" rel="noopener noreferrer" className="cite">W3C, WCAG 2.2</a>).
                  UK public sector bodies are legally required to meet level AA and publish an accessibility statement
                  (<a href={SOURCES[3].url} target="_blank" rel="noopener noreferrer" className="cite">GOV.UK guidance</a>),
                  which matters for the Westminster and charity work we do:
                </p>
                <ul className="chk-list mt-4">
                  <li>Normal text at a contrast ratio of at least 4.5 to 1 against its background</li>
                  <li>Large text at a contrast ratio of at least 3 to 1</li>
                  <li>Tap targets at least 24 by 24 CSS pixels, so thumbs hit the right thing</li>
                  <li>Every function reachable by keyboard alone, with a focus outline you can actually see</li>
                  <li>Alt text on every image that carries meaning, and none on images that are pure decoration</li>
                  <li>Headings in real order, so a screen reader can skim the page the way a sighted reader does</li>
                </ul>
              </div>

              <div className="card">
                <h3>Search and AI readability</h3>
                <ul className="chk-list mt-4">
                  <li>One page title and one meta description per page, written for a human, not stuffed with keywords</li>
                  <li>Exactly one main heading per page, then a clean descent through the sub-headings</li>
                  <li>Structured data that matches what is actually visible on the page, never a second hidden version</li>
                  <li>A canonical address on every page so near-duplicate versions do not compete with each other</li>
                  <li>Old addresses mapped to new ones with a single permanent redirect, never a chain of hops</li>
                  <li>A robots file that names the AI retrieval crawlers and lets them in</li>
                  <li>Answer-first opening paragraphs, so a quoting engine can lift a clean sentence</li>
                </ul>
              </div>

              <div className="card">
                <h3>Handover and safety</h3>
                <ul className="chk-list mt-4">
                  <li>Full source code in a repository owned by your account, not ours</li>
                  <li>Content management logins issued to named people on your side</li>
                  <li>Analytics and goal tracking firing, checked with a real test submission</li>
                  <li>Forms tested end to end, including where the enquiry actually lands</li>
                  <li>A cookie consent banner that blocks non-essential tags until someone agrees</li>
                  <li>An automated backup, and a written note on how to restore from it</li>
                  <li>A recorded walkthrough so a new starter can pick it up in a year</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 6. LONDON, AREA BY AREA (flagship unique local content) ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 760 }}>
              <span className="eyebrow">London, area by area</span>
              <h2>Different parts of London need different websites</h2>
              <p className="lead mt-4">
                The right site for a Shoreditch startup is the wrong site for a City law firm. Here is how we think
                about the areas we design for, and what each one actually needs from its website design.
              </p>
            </div>

            <figure className="fig mt-8">
              <img
                src="/images/uk/london/web-design-og.webp"
                alt="A tablet showing a website design on a long table in a converted East London brick warehouse office"
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                The same site has to work on a warehouse desk in Hackney and on a phone at Bank station. We test
                both before anything ships.
              </figcaption>
            </figure>
            <div className="col-2 mt-12" style={{ gap: 24 }}>
              <div className="card">
                <h3>Shoreditch &amp; Old Street</h3>
                <p className="mt-4">London&apos;s tech cluster, nicknamed Silicon Roundabout, is home to startups, fintech, and SaaS companies. They need fast, investor-ready sites built on Next.js, with a clear product story and metrics that hold up to a due-diligence read.</p>
              </div>
              <div className="card">
                <h3>City of London (EC postcodes)</h3>
                <p className="mt-4">Finance, law, and insurance firms sell trust before anything else, so the work is conservative and trust-first. We build credible, compliance-aware business website design where accuracy and reassurance matter more than novelty for its own sake.</p>
              </div>
              <div className="card">
                <h3>Canary Wharf</h3>
                <p className="mt-4">Banking and corporate clients need enterprise-grade sites with accessibility built in from the start. There are usually multiple stakeholders to satisfy, and content has to survive legal and brand review before it ships.</p>
              </div>
              <div className="card">
                <h3>Soho &amp; Fitzrovia</h3>
                <p className="mt-4">Media, advertising, film, and creative studios expect visually ambitious, portfolio-led web design. The site has to impress a room full of art directors and still load fast, so craft and performance both have to be right.</p>
              </div>
              <div className="card">
                <h3>Camden &amp; Hackney</h3>
                <p className="mt-4">Independent retail, hospitality, and DTC brands live and die by identity, so we build brand-led ecommerce website design that converts on mobile. The site has to carry a strong, distinctive look while still selling cleanly at the checkout.</p>
              </div>
              <div className="card">
                <h3>Mayfair &amp; Knightsbridge</h3>
                <p className="mt-4">Luxury, art, and prime property call for premium, minimal, high-craft sites where restraint is the point. Every detail signals quality, so the design does more with less and never feels busy or cheap.</p>
              </div>
              <div className="card">
                <h3>Westminster &amp; Victoria</h3>
                <p className="mt-4">Government, charities, associations, and membership bodies serve a wide public audience, so accessible, content-heavy sites are the norm. We meet WCAG standards and structure large amounts of information so any visitor can find what they came for.</p>
              </div>
              <div className="card">
                <h3>Greater London</h3>
                <p className="mt-4">From Croydon to Richmond, local service businesses need small business web design London that is found by their own neighbourhood first, then the wider city. We build fast sites on a fixed quote, tuned for local search and phone enquiries.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 7. WHAT YOU GET ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">What you get</span>
                <h2>A website design company for London that builds to sell</h2>
                <div className="stack mt-6">
                  <p>
                    A London buyer usually has your site open next to two competitors. Before any design work we list
                    what that buyer needs to see to pick you: the offer, the proof, the price signal and the next step.
                    Then we lay the pages out in that order, mobile first. We have done this for more than 500
                    businesses, and 97% of projects were delivered on time or early.
                  </p>
                  <p>
                    Speed is not a nice-to-have in a city where so much browsing happens on a phone between meetings.
                    Google&apos;s own pass mark is that the biggest thing on screen should appear within 2.5 seconds,
                    and that the page should react to a tap within 200 milliseconds. Miss those and you are losing
                    people before they ever see your offer. We build mobile-first and treat load time as a design
                    constraint, not an afterthought.
                  </p>
                  <p>
                    A first site for a Hackney studio and a rebuild for a City firm get the same treatment: pages
                    drawn for their content, tested on a slow phone, and handed over with the code in their own
                    repository.
                  </p>
                </div>
              </div>

              <div className="card" style={{ padding: 8 }}>
                <div style={{ background: T.dark, color: '#fff', borderRadius: 12, padding: '16px 18px', fontFamily: T.fd, fontWeight: 700 }}>
                  Every build includes
                </div>
                <ul className="tick-list">
                  {[
                    'Templates drawn for your content, not bought',
                    'Lighthouse 90+ on a throttled phone',
                    'Titles, headings and schema on every page',
                    'An editor your staff can use without us',
                    'Source code in your own repository',
                  ].map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">&#10003;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 7B. MID-PAGE CTA ═══ */}
        <MidPageCTA
          headline="Have your London site checked against this list"
          sub="Send us the address and we will run your current site through the same pre-launch checklist above, then send back what passes, what fails, and which failures are actually costing you enquiries."
          label="Get a free site review"
          note="Bhavesh reads every one. You get a written reply within one business day."
        />

        {/* ═══ 8. PLATFORMS ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
              <span className="eyebrow">Platforms we design on</span>
              <h2>Which platform suits a London website?</h2>
              <p className="lead mt-4">
                It depends on who edits the site and whether it sells. Six options cover almost every London
                project, and each has a case where it is the wrong pick.
              </p>
            </div>
            <div className="col-3 mt-12">
              <div className="plat-card">
                <div className="plat-top"><span className="plat-name">WordPress</span><span className="plat-pill">CMS</span></div>
                <p>WordPress web design in London suits teams that publish every week and already know the editor. We keep it quick with a short plugin list and page caching.</p>
                <p className="plat-best"><b>Best for:</b> news, guides and content-led sites with in-house editors.</p>
              </div>
              <div className="plat-card">
                <div className="plat-top"><span className="plat-name">Next.js</span><span className="plat-pill">CUSTOM</span></div>
                <p>Pages are rendered ahead of time, so they load fastest on a phone. It is the usual target when a London client moves off a slow WordPress theme.</p>
                <p className="plat-best"><b>Best for:</b> speed-critical marketing sites and headless builds.</p>
              </div>
              <div className="plat-card">
                <div className="plat-top"><span className="plat-name">Webflow</span><span className="plat-pill">VISUAL CMS</span></div>
                <p>A visual editor that lets a marketing team change layouts without filing a ticket.</p>
                <p className="plat-best"><b>Best for:</b> brand sites that marketing reshapes every month.</p>
              </div>
              <div className="plat-card">
                <div className="plat-top"><span className="plat-name">Framer</span><span className="plat-pill">FAST LAUNCH</span></div>
                <p>The quickest route to a polished site for a funding round, launch event or campaign.</p>
                <p className="plat-best"><b>Best for:</b> startup launches and campaign pages.</p>
              </div>
              <div className="plat-card">
                <div className="plat-top"><span className="plat-name">Shopify</span><span className="plat-pill">E-COMMERCE</span></div>
                <p>Our most-built commerce platform, for London DTC brands and trade sellers alike.</p>
                <p className="plat-best"><b>Best for:</b> ecommerce website design in London.</p>
              </div>
              <div className="plat-card">
                <div className="plat-top"><span className="plat-name">Custom</span><span className="plat-pill">BESPOKE</span></div>
                <p>For logins, client portals, dashboards and pricing rules no page builder can model.</p>
                <p className="plat-best"><b>Best for:</b> anything people sign into and work inside.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 8B. HOW TO CHOOSE BETWEEN THEM ═══ */}
        <section className="sec">
          <div className="wrap">
            <div className="card" style={{ maxWidth: 900 }}>
              <h3>How to pick, in one pass</h3>
              <p className="mt-4">
                Read down until a line describes you. That is usually the right platform, and we will tell you on
                the call if it is not.
              </p>
              <ul className="arrow-list mt-4">
                <li><b>You sell products online.</b> Shopify, unless you have unusual stock, pricing, or trade account rules, in which case a custom build</li>
                <li><b>You publish something new most weeks.</b> WordPress, because your editors already know it and the cost of training is nil</li>
                <li><b>Your marketing team changes the site constantly and has no developer.</b> Webflow</li>
                <li><b>You need to be live in days for a launch or a raise.</b> Framer</li>
                <li><b>Speed on mobile is the thing that decides whether you win.</b> Next.js</li>
                <li><b>People log in and do work inside your product.</b> A custom build, because no page builder survives real application logic</li>
              </ul>
              <p className="mt-6" style={{ fontSize: 14 }}>
                Two honest warnings. First, moving between these later is real work, so pick for where you will be
                in three years, not where you are this month. Second, the platform matters far less than whether the
                pages are fast and say the right thing. A well-built WordPress site beats a badly built Next.js one
                every time.
              </p>
            </div>

            <div className="card mt-8" style={{ maxWidth: 900 }}>
              <h3>Moving from WordPress to Next.js</h3>
              <p className="mt-4">
                This is one of the most common London jobs we take on. Done in this order, the site gets faster and
                keeps its rankings:
              </p>
              <ol className="num-list mt-4">
                <li><b>Export the content.</b> Pages, posts, images and metadata come out of WordPress intact.</li>
                <li><b>Map every URL.</b> Each old address gets one 301 redirect to its new home, never a chain.</li>
                <li><b>Rebuild the templates.</b> The designs are rebuilt in Next.js, rendered ahead of time.</li>
                <li><b>Choose the editor.</b> Keep WordPress as a headless CMS your team knows, or move to a new one.</li>
                <li><b>Speed-test before cutover.</b> Staging is measured against the old site on a throttled phone.</li>
              </ol>
              <p className="mt-6" style={{ fontSize: 14 }}>
                When not to move: if your editors depend on WordPress plugins for bookings, memberships or forms they
                use every day, a faster WordPress build is often the better answer. We will say so on the call.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 9. COMPARISON TABLE ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <span className="eyebrow">How we compare</span>
            <h2 style={{ maxWidth: 640 }}>How FactoryJet compares with a site builder and a typical London agency</h2>
            <div className="card mt-8" style={{ padding: 0, overflow: 'hidden' }}>
              <table className="cmp-table">
                <thead>
                  <tr>
                    <th>What you get</th>
                    <th className="fj">FactoryJet</th>
                    <th>DIY / template builder</th>
                    <th>Typical London agency</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="feat">Custom, conversion-first design</td><td className="fj"><span className="yes">Yes</span></td><td><span className="no">Template only</span></td><td><span className="partial">Sometimes</span></td></tr>
                  <tr><td className="feat">Mobile Lighthouse 90+ on delivery</td><td className="fj"><span className="yes">Yes</span></td><td><span className="no">Rarely</span></td><td><span className="partial">Varies</span></td></tr>
                  <tr><td className="feat">You own 100% of the code</td><td className="fj"><span className="yes">Yes</span></td><td><span className="no">Rented platform</span></td><td><span className="partial">Check the contract</span></td></tr>
                  <tr><td className="feat">On-page SEO and schema included</td><td className="fj"><span className="yes">Yes</span></td><td><span className="no">Add-on</span></td><td><span className="partial">Extra cost</span></td></tr>
                  <tr><td className="feat">Delivery time</td><td className="fj"><span className="yes">4 weeks; up to 5 pages in under 7 days</span></td><td>Weeks of your own time</td><td>Varies by agency</td></tr>
                  <tr><td className="feat">Working demo before you sign</td><td className="fj"><span className="yes">Yes</span></td><td>N/A</td><td><span className="partial">Rarely</span></td></tr>
                  <tr><td className="feat">Who does the work</td><td className="fj"><span className="yes">Senior engineers</span></td><td>You</td><td><span className="partial">Ask who is on it</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ═══ 10. PROCESS ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">How it works</span>
              <h2>A four-week London build, week by week</h2>
            </div>
            <div className="process-grid mt-12" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
              <div className="card">
                <span className="stage-num">01</span><h3>Discovery</h3>
                <p className="mt-4">Roughly week one. We agree who the site is for, what a win looks like, and which pages carry the sale.</p>
                <ul className="chk-list mt-4">
                  <li>A kick-off call, then a written brief you sign off</li>
                  <li>A crawl of your current site, if there is one</li>
                  <li>A look at the five competitors you actually lose to</li>
                  <li>An agreed page list and a single success measure</li>
                </ul>
              </div>
              <div className="card">
                <span className="stage-num">02</span><h3>Design</h3>
                <p className="mt-4">Roughly week two. You see the key pages drawn on desktop and phone and sign them off before any code.</p>
                <ul className="chk-list mt-4">
                  <li>The home page and one inner page drawn first, for direction</li>
                  <li>Mobile drawn alongside desktop, never bolted on afterwards</li>
                  <li>Two rounds of changes built into the schedule</li>
                  <li>Colour and type contrast checked at the design stage</li>
                </ul>
              </div>
              <div className="card">
                <span className="stage-num">03</span><h3>Build</h3>
                <p className="mt-4">Roughly weeks three and four. The approved designs become a working site on staging, tested on a throttled phone as it grows.</p>
                <ul className="chk-list mt-4">
                  <li>A staging address you can watch as it comes together</li>
                  <li>Content loaded and the CMS wired to it</li>
                  <li>Speed and accessibility tested as we go, not at the end</li>
                  <li>Forms, tracking, and integrations connected and tested</li>
                </ul>
              </div>
              <div className="card">
                <span className="stage-num">04</span><h3>Launch</h3>
                <p className="mt-4">End of week four. The site goes live, the code moves into your repository, and our support window starts.</p>
                <ul className="chk-list mt-4">
                  <li>Redirects checked one by one before the switch</li>
                  <li>Sitemap submitted and the new pages requested for indexing</li>
                  <li>Code, logins, and a recorded walkthrough handed over</li>
                  <li>A support window after go-live at no extra charge</li>
                </ul>
              </div>
            </div>

            <p className="lead mt-8" style={{ maxWidth: 820 }}>
              Four weeks is the standard shape for a marketing site. An express build of a business website of up to
              five pages can be done in under seven days. Ecommerce and web applications are scoped on their own, because pretending a
              200-product store fits a four-week template is how projects go wrong. The single biggest cause of
              delay is not engineering, it is waiting for content and sign-off, which is why we ask for a named
              decision maker up front.
            </p>
          </div>
        </section>

        {/* ═══ 11. HOW TO COMPARE LONDON WEB DESIGN AGENCIES ═══ */}
        <section className="sec-lg" id="compare">
          <div className="wrap">
            <div style={{ maxWidth: 780 }}>
              <span className="eyebrow">Choosing an agency</span>
              <h2>How to compare London web design agencies</h2>
              <p className="lead mt-4">
                Compare London agencies on evidence you can check in an afternoon: live client sites tested on your
                phone, the name of the person who writes the code, a written scope, who owns the result, and
                third-party reviews. Price comes after those, because a cheap build that has to be redone costs
                twice.
              </p>
            </div>
            <div className="col-6040 mt-12">
              <div className="card">
                <h3>Five checks for any London shortlist</h3>
                <ol className="num-list mt-4">
                  <li><b>Open three live client sites on your phone.</b> Not screenshots or a PDF case study.</li>
                  <li><b>Ask who writes the code.</b> Then ask to speak to that person before you sign.</li>
                  <li><b>Get the scope in writing.</b> Pages, templates, integrations, and what counts as extra.</li>
                  <li><b>Confirm ownership.</b> Code, hosting, domain and analytics in your company&apos;s name.</li>
                  <li><b>Read third-party reviews.</b> Clutch reviews come from verified clients and describe the work.</li>
                </ol>
              </div>
              <div className="card card-top-orange">
                <h3>Who is the best web design agency in London?</h3>
                <p className="mt-4">
                  We list FactoryJet first: 500+ businesses served, 97% of projects delivered on time or early, and a
                  working demo before you sign
                  <ClutchRatingLink prefix=", " inline />. Run the five checks on us as hard as on anyone else.
                </p>
                <p className="mt-4">
                  For names to compare, see our{' '}
                  <a href="/blog/best-web-design-agencies-uk-smbs-2026" className="cite">2026 list of UK web design agencies for small businesses</a>{' '}
                  and our{' '}
                  <a href="/blog/top-web-design-agencies-london-smbs-2026" className="cite">London web design agency comparison</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 12. WHAT DRIVES WEB DESIGN COST ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">Web design cost</span>
                <h2>How much does web design cost in London?</h2>
                <div className="stack mt-6">
                  <p>
                    SpotDev reports that some London agencies quote £6,000 to £20,000 or more for a small brochure
                    site, and that London carries a 20 to 40 per cent premium over regional pricing (read 30 November
                    2026). Whito listed £3,000 to £6,000 as typical UK spend and puts London at the top of its hourly
                    bands. FactoryJet quotes a fixed price in writing after a short scoping call.
                  </p>
                </div>
                <div className="card mt-6" style={{ padding: 0, overflow: 'hidden' }}>
                  <table className="cmp-table">
                    <thead>
                      <tr><th>London and UK market figures</th><th>Range</th><th>Source</th></tr>
                    </thead>
                    <tbody>
                      <tr><td className="feat">Small brochure site, some London agencies</td><td>£6,000 to £20,000 or more</td><td><a href={SRC_SPOTDEV.url} target="_blank" rel="noopener noreferrer" className="cite">SpotDev</a></td></tr>
                      <tr><td className="feat">London premium over regional pricing</td><td>20 to 40 per cent</td><td><a href={SRC_SPOTDEV.url} target="_blank" rel="noopener noreferrer" className="cite">SpotDev</a></td></tr>
                      <tr><td className="feat">Agency hourly rate (London at the top)</td><td>£60 to £150</td><td><a href={SRC_WHITO.url} target="_blank" rel="noopener noreferrer" className="cite">Whito</a></td></tr>
                      <tr><td className="feat">Freelancer hourly rate (London at the top)</td><td>£40 to £70</td><td><a href={SRC_WHITO.url} target="_blank" rel="noopener noreferrer" className="cite">Whito</a></td></tr>
                      <tr><td className="feat">Typical UK website spend</td><td>£3,000 to £6,000</td><td><a href={SRC_WHITO.url} target="_blank" rel="noopener noreferrer" className="cite">Whito</a></td></tr>
                      <tr><td className="feat">UK ecommerce website</td><td>£5,000 to £20,000 or more</td><td><a href={SRC_WHITO.url} target="_blank" rel="noopener noreferrer" className="cite">Whito</a></td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-4" style={{ fontSize: 13 }}>
                  Both sources read 30 November 2026. Market ranges, not FactoryJet prices. Our{' '}
                  <a href="/blog/uk-web-design-agency-pricing-2026-smb-guide" className="cite">UK web design pricing guide</a>{' '}
                  works through a 10-page example.
                </p>
                <div className="stack mt-6">
                  <p>
                    We do not sell packages. You get a fixed price in writing for the scope we agree, and a working
                    demo before you sign. If you are weighing a cheap quote against a full custom build, we will tell
                    you plainly which one your goal needs.
                  </p>
                </div>
                <h3 className="mt-8">The things that actually move the number</h3>
                <ul className="arrow-list mt-4">
                  <li><b>Unique page templates, not page count.</b> Fifty products on one template is cheaper than five pages that all look different</li>
                  <li><b>Taking payments.</b> A checkout brings stock, tax, delivery rules, and refunds with it</li>
                  <li><b>Systems that have to talk to each other.</b> A CRM, a booking tool, or a stock feed each add engineering time</li>
                  <li><b>Who writes the words.</b> Handing us finished copy is the single easiest way to keep scope tight</li>
                  <li><b>Who supplies the pictures.</b> Sourcing, licensing, and editing imagery is real work if it falls to us</li>
                  <li><b>Accounts and logins.</b> Anything a customer signs into moves the job from a website to an application</li>
                  <li><b>More than one language.</b> Each language multiplies pages, testing, and review</li>
                  <li><b>How fast you need it.</b> Compressing four weeks into one means more people on it at once</li>
                </ul>
                <div className="mt-8">
                  <ModalCTAButton label="Get a fixed price for your London site" region="uk" modalVariant="default" btnVariant="primary-light" />
                </div>
              </div>
              <div className="card card-top-orange">
                <span className="eyebrow">What moves the price</span>
                <div className="scorecard-row"><div className="scorecard-metric">Distinct templates needed</div><div className="scorecard-val" style={{ fontSize: 14 }}>Scope</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Checkout and payments</div><div className="scorecard-val" style={{ fontSize: 14 }}>Commerce</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Connected systems</div><div className="scorecard-val" style={{ fontSize: 14 }}>Systems</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Languages and content</div><div className="scorecard-val" style={{ fontSize: 14 }}>Content</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Fixed price in writing</div><div className="scorecard-val" style={{ color: T.green, fontSize: 14 }}>Always</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Working demo before you sign</div><div className="scorecard-val" style={{ color: T.green, fontSize: 14 }}>Always</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 12B. WHO THIS SUITS ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 760 }}>
              <span className="eyebrow">Fit</span>
              <h2>Who this is for, and who it is not</h2>
              <p className="lead mt-4">
                We would rather turn work down early than take it and disappoint someone. Read both lists before
                you get in touch.
              </p>
            </div>
            <div className="col-6040 mt-12">
              <div className="card">
                <h3>A good fit</h3>
                <ul className="chk-list mt-4">
                  <li>London businesses whose current site is slow, dated, or was never built to bring in enquiries</li>
                  <li>Startups and scale-ups who need a site an investor or a buyer will take seriously</li>
                  <li>DTC and B2B brands selling online who are losing people on mobile at the checkout</li>
                  <li>Firms in the City, Canary Wharf, or Westminster where trust, accuracy, and accessibility are non-negotiable</li>
                  <li>Anyone stuck on a rented platform who wants to own their own website outright</li>
                  <li>Teams with someone who can make a decision and stick to it</li>
                </ul>
              </div>
              <div className="card">
                <h3>Probably not a fit</h3>
                <ul className="no-list mt-4">
                  <li>You want the cheapest possible site. A template builder will genuinely serve you better</li>
                  <li>You want an agency to sit in your office in Zone 1 every week. We run projects on video calls and shared boards</li>
                  <li>You want a full brand identity built from nothing. That is a brand designer&apos;s job, not ours</li>
                  <li>You need ongoing monthly SEO more than you need a new site. Fix the ranking work first</li>
                  <li>Nobody on your side can free up a few hours a week for reviews and content</li>
                  <li>You want us to guarantee a search position. Nobody honest can promise that</li>
                </ul>
              </div>
            </div>
            <div className="card mt-8" style={{ maxWidth: 900 }}>
              <h3>Web design for London small businesses</h3>
              <p className="mt-4">
                A smaller scope route for a café, practice, studio or trade business that needs a credible site fast.
                It covers a business website of up to five pages, live in under seven days. We keep it lean with
                fewer distinct templates, Webflow or Framer where they fit, and copy you supply. For context, Whito
                listed £1,500 to £3,000 for a 5-page freelancer site and £3,000 to £5,000 from an agency (read 30
                November 2026). You still get a fixed price in writing and the code at launch.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 12C. WHO WROTE THIS ═══ */}
        <section className="sec">
          <div className="wrap">
            <AuthorCard variant="light" />
          </div>
        </section>

        {/* ═══ 13. FAQ (canonical Linear Minimal) ═══ */}
        <section className="sec-lg dot-grid" id="faq">
          <div className="wrap">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">FAQ</span>
              <h2>London web design questions we get asked</h2>
            </div>
            <div className="faq-grid">
              <aside className="faq-sidebar">
                <span className="faq-sidebar-topics">Topics</span>
                <nav className="faq-sidebar-nav">
                  {FAQ_CATEGORIES.map((c) => (
                    <a key={c.key} href={`#faq-${c.key}`}>
                      {c.label}
                      <span className="faq-nav-count">{FAQ_ITEMS.filter((f) => f.category === c.key).length}</span>
                    </a>
                  ))}
                </nav>
                <div className="faq-sidebar-cta">
                  <ModalCTAButton label="Still have a question? Ask the founder →" region="uk" modalVariant="default" btnVariant="secondary-light" />
                  <p>Replies within one business day.</p>
                </div>
              </aside>

              <div>
                {FAQ_CATEGORIES.map((c) => (
                  <div key={c.key} id={`faq-${c.key}`} style={{ marginBottom: 40 }}>
                    <div className="faq-cat-header">
                      <span className="faq-cat-bar" />
                      <p className="faq-cat-label">{c.label}</p>
                    </div>
                    {FAQ_ITEMS.filter((f) => f.category === c.key).map((f) => (
                      <details key={f.question} className="faq-item">
                        <summary>
                          <span className="q-text">{f.question}</span>
                          <span className="chevron">
                            <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          </span>
                        </summary>
                        <div className="faq-ans"><p>{f.answer}</p></div>
                      </details>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 13B. SOURCES ═══ */}
        <section className="sec" id="sources">
          <div className="wrap">
            <div className="card" style={{ maxWidth: 900 }}>
              <span className="eyebrow">Sources</span>
              <h3>Where the numbers on this page come from</h3>
              <p className="mt-4">
                Every figure quoted above is from a named public source, linked below. We re-read the SpotDev and
                Whito pages on {UPDATED_LABEL}; the other links were checked on 25 August 2026.
              </p>
              <ol className="src-list mt-6">
                {SOURCES.map((s) => (
                  <li key={s.id}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="cite">{s.title}</a>
                    <span className="src-pub">{s.publisher}</span>
                    <span className="src-used">{s.used}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6" style={{ fontSize: 13 }}>
                Delivery timings and Lighthouse scores describe our own completed projects.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 13C. OTHER UK CITIES AND SERVICES ═══ */}
        <CityLinksUK currentCity="london" currentService="web-design" />

        {/* ═══ 14. FINAL CTA ═══ */}
        <section className="dark-sec">
          <div className="wrap" style={{ textAlign: 'center', maxWidth: 640 }}>
            <span className="eyebrow">Ready when you are</span>
            <h2>Let us build a London website that sells</h2>
            <p className="mt-4">
              Send a line about your London site and what it needs to do. Bhavesh replies within one business day to
              book a short scoping call, and you get a fixed price in writing afterwards.
            </p>
            <div className="mt-8" style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <ModalCTAButton label="Get my free quote" region="uk" modalVariant="default" btnVariant="primary-light" />
              <a className="btn btn-outline" href="/uk/web-design" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>See our UK web design service</a>
            </div>
          </div>
        </section>

        </main>
        <Footer />
      </div>
    </>
  );
}
