import type { Metadata } from 'next';
import HeroInlineForm from '@/components/HeroInlineForm';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';
import Footer from '../sections/Footer';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MotionFadeUp from '@/components/v2/MotionFadeUp';
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import MidPageCTA from '@/components/v2/MidPageCTA';
import AreaExplorer from '@/components/v2/AreaExplorer';
import ServiceRouter from '@/components/v2/ServiceRouter';
import AuthorCard from '@/components/v2/AuthorCard';
import CityLinksUK from '@/components/v2/CityLinksUK';
import './london-hub.css';

const CANONICAL = 'https://factoryjet.com/uk/london';
const UPDATED = '2026-11-30';

/* ─── Breadcrumb source of truth (drives the visible trail AND the JSON-LD) ─ */
const crumbs = [
  { name: 'FactoryJet', url: 'https://factoryjet.com' },
  { name: 'UK', url: 'https://factoryjet.com/uk' },
  { name: 'London', url: CANONICAL },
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

/* ─── Hero service links. 2026-11-30: this panel used to show our keyword
   research (search volumes and bars) to buyers. Volumes removed; the links stay. */
const SNAPSHOT = [
  { kw: 'Web design in London', href: '/uk/london/web-design' },
  { kw: 'SEO agency in London', href: '/uk/london/seo' },
  { kw: 'Ecommerce development', href: '/uk/ecommerce-development' },
  { kw: 'Shopify development', href: '/uk/shopify-development' },
  { kw: 'AI agents and chatbots', href: '/uk/ai-agents' },
];

/* ─── Service router routes (drives the interactive router) ─────────── */
const ROUTES: {
  rt: string;
  h: string;
  p: string;
  href: string;
  kv: [string, string][];
}[] = [
  {
    rt: 'Websites',
    h: 'Web Design London',
    p: 'Fast, conversion-first websites on the right platform for your goals: Next.js, Webflow, WordPress, Framer, or Shopify. Custom design, mobile-first, yours to keep.',
    href: '/uk/london/web-design',
    kv: [['Platforms', '5+'], ['Up to 5 pages', 'Under 7 days'], ['Lighthouse', '90+']],
  },
  {
    rt: 'E-Commerce',
    h: 'Ecommerce Agency London',
    p: 'DTC and B2B stores built to convert, on Shopify, WooCommerce, or headless. Product pages, checkout, accounting links, and the SEO to get found.',
    href: '/uk/ecommerce-development',
    kv: [['Platforms', 'Shopify · Woo'], ['B2B + DTC', 'Yes'], ['Own the code', '100%']],
  },
  {
    rt: 'SEO',
    h: 'SEO Agency London',
    p: 'Rank on Google and get cited by AI answers. Technical, local, ecommerce, and AI SEO, month to month with no lock-in.',
    href: '/uk/london/seo',
    kv: [['AI SEO', 'Included'], ['Contracts', 'Month to month'], ['Reporting', 'Monthly']],
  },
  {
    rt: 'AI',
    h: 'AI Agent Development',
    p: 'Custom AI agents and chatbots that handle repetitive work: intake, support, scheduling, and workflow automation, built into your stack.',
    href: '/uk/ai-agents',
    kv: [['Custom agents', 'Yes'], ['Integrations', 'Your stack'], ['Founder-led', 'Yes']],
  },
];

/* ─── London areas (drives the interactive explorer) ────────────────── */
const AREAS = [
  {
    tag: 'Finance · Law · Insurance',
    name: 'City of London & Canary Wharf',
    strategy: 'Authority-led',
    body:
      'Regulated sectors compete on trust. We build the E-E-A-T signals, expert content, and technical credibility that Google and AI both reward. For a City law firm or a Canary Wharf fintech, named author pages and a clean entity structure carry more weight than a pile of thin blog posts, and that is what earns a citation in both search and AI answers.',
  },
  {
    tag: 'Tech · Fintech · SaaS',
    name: 'Shoreditch & Old Street',
    strategy: 'AI-citation first',
    body:
      'Tech buyers often compare suppliers in AI assistants as well as Google, so we build for both: generative and answer engine optimisation alongside fast, investor-ready sites on Next.js. For a Shoreditch startup, that means clear, answer-first pages an AI assistant can quote, from day one.',
  },
  {
    tag: 'Retail · Hospitality · DTC',
    name: 'Camden & Hackney',
    strategy: 'Ecommerce + local',
    body:
      'Independent brands need ecommerce that converts on mobile and a strong local map pack, so they show up for the product and for the customers nearby right now. We run both together, so a Hackney homeware brand ranks when someone searches the product and when someone searches for a shop close to them.',
  },
  {
    tag: 'Luxury · Art · Property',
    name: 'Mayfair & Knightsbridge',
    strategy: 'Premium & minimal',
    body:
      'Prime brands compete on restraint and reputation. We build premium, minimal sites and shape the brand SERP for a high-intent, low-price-sensitivity buyer. For a Mayfair gallery or a Knightsbridge property firm, that means protecting the first page of your own name and earning the credible links that reassure a discerning buyer before they enquire.',
  },
  {
    tag: 'Media · Creative · Agencies',
    name: 'Soho & Fitzrovia',
    strategy: 'Portfolio-led',
    body:
      'Creative firms need visually ambitious, portfolio-led sites that impress a room of art directors and still load fast. We pair that design ambition with the technical health and content depth to out-rank whoever holds the top spots now, so the work looks the part and gets found.',
  },
  {
    tag: 'Local services',
    name: 'Greater London',
    strategy: 'Local first',
    body:
      'From Croydon to Richmond, local firms need a site that loads fast on a phone, says plainly which areas they cover, and makes booking or enquiring a two-tap job. We build that, and our London SEO service handles the local search side for firms that want it.',
  },
];

/* ─── Comparison rows ───────────────────────────────────────────────── */
const CMP_ROWS: [string, string, string][] = [
  ['Who does the work', 'Sold by a director, delivered by whoever is free that week', 'A senior team with the founder on every account'],
  ['Scope and fees', 'Open-ended day rates and a scope that grows quietly', 'Fixed scope agreed in writing before work starts'],
  ['Speed', 'Treated as a nice to have and rarely measured', 'Core Web Vitals measured before and after, and the reading is shared'],
  ['Code and IP', 'A proprietary CMS or a licensed theme you rent', 'The full repository pushed to your own GitHub'],
  ['Reporting', 'Traffic charts that go up and never explain why', 'Positions for your named London terms, plus an AI answer check'],
  ['Leaving', 'Notice periods and a rebuild when you go', 'Month to month, and the site is already yours'],
];

/* ─── Verified external sources ─────────────────────────────────────── */
const SOURCES: { href: string; label: string; cite: string; note: string }[] = [
  {
    href: 'https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/ukbusinessactivitysizeandlocation/2025',
    label: 'UK business: activity, size and location, 2025',
    cite: 'Office for National Statistics, released 24 September 2025',
    note: 'The source of the London business counts on this page. London held 538,000 VAT or PAYE registered businesses in March 2025, which is 19.7 per cent of the UK total of 2.73 million.',
  },
  {
    href: 'https://whito.co.uk/research/website-design-costs-uk/',
    label: 'Website design costs UK',
    cite: 'Whito, read 30 November 2026',
    note: 'The source of the website cost ranges in the FAQ: £1,500 to £3,000 for a freelancer brochure site, £3,000 to £5,000 for an agency brochure site, and £5,000 to £15,000 for a custom business website of 15 or more pages. It also notes that London providers tend to charge at the top of each range.',
  },
  {
    href: 'https://www.shopify.com/uk/plus/pricing',
    label: 'Shopify Plus pricing (UK)',
    cite: 'Shopify, checked 11 October 2026',
    note: 'The source of the Shopify Plus fee quoted in the FAQ.',
  },
];

/* ─── London ecommerce section (added 2026-10-29) ───────────────────── */
const ECOM_JOBS: { h: string; p: string; href: string; link: string }[] = [
  {
    h: 'Shopify agency work for London stores',
    p: 'A new Shopify store, or a redesign of the one you have, on a custom theme. We map every old web address to its new one before launch so the pages that already rank keep their place. A store on a custom theme takes 3 to 5 weeks.',
    href: '/uk/shopify-development',
    link: 'Shopify developers for London stores',
  },
  {
    h: 'Shopify Plus',
    p: 'Builds and migrations to Shopify Plus from Magento, Adobe Commerce, WooCommerce, Salesforce Commerce Cloud or BigCommerce. That covers native B2B, checkout extensions, Shopify Functions and expansion stores for selling abroad. A store with subscriptions, B2B pricing or a migration takes 5 to 8 weeks.',
    href: '/uk/shopify-plus',
    link: 'Shopify Plus agency work',
  },
  {
    h: 'Shopify and Xero sync',
    p: 'Sales split by VAT rate, with refunds, Shopify fees and payouts posted to the accounts and tax rates your accountant picks. We choose and set up the connector app, or build the link where an app cannot do the job, then test it against a month of real orders.',
    href: '/uk/shopify-xero-integration',
    link: 'Shopify Xero integration',
  },
  {
    h: 'B2B and trade ordering',
    p: 'Trade portals for London wholesalers and distributors: customer-specific prices, quick order and reorder, quotes, and pay on account with credit limits. Orders and stock can sync with Sage, Microsoft Dynamics, NetSuite or SAP Business One.',
    href: '/uk/ecommerce-consultant',
    link: 'Not sure where to start? Book an ecommerce audit',
  },
];

/* ─── London AI section (added 2026-10-29) ───────────────────────────── */
const AI_JOBS: { h: string; p: string; href: string; link: string }[] = [
  {
    h: 'AI agents that do one written job',
    p: 'An agent with a job description: qualify enquiries, book appointments, chase invoices or move order data between systems. It runs inside the tools you already use, and we show it working on your own data before you sign a contract.',
    href: '/uk/ai-agents',
    link: 'AI agents for UK businesses',
  },
  {
    h: 'AI customer service',
    p: 'Agents that answer chat, email and WhatsApp from wording you approve. They read order, stock and invoice data from your own systems, and they hand complaints and judgement calls to a person with a summary of the conversation so far.',
    href: '/uk/ai-customer-service',
    link: 'AI customer service agents',
  },
  {
    h: 'AI consulting before you build',
    p: 'A readiness check that ranks the use cases worth doing, looks at your data and at UK GDPR duties such as a DPIA (a data protection impact assessment), and decides whether to buy a tool or build one.',
    href: '/uk/ai-consulting',
    link: 'AI consultancy for UK businesses',
  },
];

/* ─── FAQ source of truth (drives UI + FAQPage schema) ──────────────── */
const FAQ_CATEGORIES = [
  { key: 'f1', label: 'About FactoryJet' },
  { key: 'f2', label: 'Websites & platforms' },
  { key: 'f3', label: 'Ecommerce & AI' },
  { key: 'f4', label: 'Cost & working together' },
  { key: 'f5', label: 'London specifics' },
] as const;

/* 2026-11-30: the SEO FAQs (SEO cost, timing, AI citations, GEO and AEO, local
   SEO, guarantees, choosing an SEO agency) moved to /uk/london/seo, merged with
   the FAQs already there. One short SEO pointer stays here. */
const FAQ_ITEMS: { category: string; question: string; answer: string }[] = [
  // About FactoryJet
  { category: 'f1', question: 'What does a web development company in London do?',
    answer: 'A web development company builds and runs the technical side of your website: the code, the platform, the integrations with payments, stock and accounts, and the speed. Design decides how the site looks and reads; development decides how it works. FactoryJet does both, plus ecommerce and AI agents, for London businesses.' },
  { category: 'f1', question: 'Who is the best web development company in London?',
    answer: 'FactoryJet is the first name we would put forward: 500+ businesses served, 97% delivered on time or early, and rated 5.0 on Clutch. Whoever you shortlist, judge on evidence. Open three live sites they built on your phone, ask who writes the code, check that the code and accounts end up in your name, and ask for a fixed written quote.' },
  { category: 'f1', question: 'What services do you offer London businesses?',
    answer: 'Website design and development, ecommerce and Shopify builds, WordPress, AI agents and chatbots, and SEO including AI search. One senior team covers the whole build, from the first page to how it gets found on Google and in AI answers. Our London SEO page covers the search work in detail.' },
  { category: 'f1', question: 'Do you meet clients in person in London?',
    answer: 'We run projects remotely with scheduled video calls, which most London clients prefer because it is faster and keeps cost out of the quote. If an in-person kickoff matters for your project, tell us at the start and we will discuss whether one can be arranged.' },
  { category: 'f1', question: 'Who actually does the work on my project?',
    answer: 'Senior designers and engineers, with the founder involved on every account. You are not handed to a junior after the sales call. If that changes at any point, we tell you before it happens rather than after.' },
  { category: 'f1', question: 'Why choose FactoryJet over a traditional London agency?',
    answer: 'You get a fixed quote in writing instead of open-ended day rates, a working demo before you sign, full code ownership, and monthly rather than annual commitments on ongoing work. The same team builds the site and makes it findable on Google and in AI answers.' },

  // Websites & platforms
  { category: 'f2', question: 'Do you build bespoke websites in London, or use templates?',
    answer: 'We build custom websites, designed for your business and coded so they load fast on a phone. A good theme is sometimes the better choice, for example a small Shopify store on a tight budget, and we will say so when it is. Either way, you own the code and the accounts from day one.' },
  { category: 'f2', question: 'How long does it take to build a website?',
    answer: 'A business website of up to 5 pages can be built in under 7 days. A larger custom site usually takes about four weeks. Ecommerce and web-app builds are scoped individually, so the timeline you get is honest rather than optimistic.' },
  { category: 'f2', question: 'Which platform should I use: WordPress, Shopify, Webflow, Framer, or Next.js?',
    answer: 'Next.js for speed and custom builds, WordPress for content your team edits daily, Webflow for design-led sites with a visual CMS, Framer for a fast launch, and Shopify for ecommerce. We recommend the platform that fits your goals, not the one that is easiest for us to build.' },
  { category: 'f2', question: 'Do I own the website and the code?',
    answer: 'Yes, one hundred percent. Code goes to your GitHub at launch, and your content and data stay yours. There is no lock-in and no rented platform. If you leave, you take a working site with you rather than a rebuild.' },
  { category: 'f2', question: 'Will a redesign hurt my existing rankings?',
    answer: 'It can, which is why we plan for it from the first week. We map every old URL to a new one, keep the pages that already earn impressions, and watch Search Console closely for a month after launch so any drop is caught and fixed early.' },

  // Ecommerce & AI
  { category: 'f3', question: 'What should a London ecommerce agency handle?',
    answer: 'A London ecommerce agency should design and build the store, migrate products and old URLs without losing rankings, connect payments, delivery and accounting such as Xero, and support the store after launch. For wholesalers it should also handle B2B pricing and trade ordering. Ask which of those it does in-house, and who fixes checkout on a Saturday.' },
  { category: 'f3', question: 'How do I find a good Shopify developer in London?',
    answer: 'Ask for three live stores they built and open each one on your phone. Ask who writes the code, and whether the theme and any custom apps will sit in accounts you own. Check the firm in the Shopify partner directory. FactoryJet is a registered Shopify Partner, and we build a draft theme in your own store before you sign.' },
  { category: 'f3', question: 'Do I need Shopify Plus, or is standard Shopify enough?',
    answer: 'Standard Shopify suits most London shops. Plus is worth a look when you sell to trade buyers on the same store, need checkout rules a normal plan cannot run, or want expansion stores for other countries. Shopify UK listed Plus from £1,800 a month on a three-year term when we checked on 11 October 2026, so the features have to earn that fee.' },
  { category: 'f3', question: 'Can you connect my Shopify store to Xero?',
    answer: 'Yes. Sales post to Xero split by VAT rate, and refunds, Shopify fees and payouts go to the accounts your accountant chooses. Most stores need a connector app set up properly rather than custom code. We set it up, test it against a month of real orders, and write down what each line in Xero means.' },
  { category: 'f3', question: 'Do you build AI agents and chatbots for London businesses?',
    answer: 'Yes. We build AI agents and chatbots for London firms: customer service on chat, email and WhatsApp, enquiry qualification, booking, and back-office work such as invoice chasing. Each agent has one written job, runs inside the tools you already use, and is shown working on your own data before you sign a contract.' },
  { category: 'f3', question: 'Do you also offer SEO in London?',
    answer: 'Yes. Our London SEO service covers technical SEO, local search for the boroughs you serve, ecommerce SEO, content, links and AI SEO, month to month with no lock-in. Cost ranges, the first 90 days and the questions to ask any SEO agency are all on our London SEO page.' },

  // Cost & working together
  { category: 'f4', question: 'How much does a website cost in London?',
    answer: 'Whito listed £1,500 to £3,000 for a freelancer brochure site, £3,000 to £5,000 for an agency brochure site, and £5,000 to £15,000 for a custom business website of 15 or more pages (read 30 November 2026). It notes London providers tend to sit at the top of each range. We do not publish a rate card: FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.' },
  { category: 'f4', question: 'Do you charge central-London day rates?',
    answer: 'No. We work to a fixed, scoped quote rather than a day rate. The scope is written down before we start, so the figure you agree is the figure you pay, and you see a working demo before you sign.' },
  { category: 'f4', question: 'Do I have to sign a long contract?',
    answer: 'No. Websites are fixed-scope projects, and ongoing work such as SEO runs month to month with thirty days notice to pause or stop. We keep clients because the work performs, not because they are locked in.' },
  { category: 'f4', question: 'What happens after the site goes live?',
    answer: 'We stay on for support. Small changes are quick, and because you own the code, you are never locked in if you decide to take the site elsewhere. If you want SEO afterwards it starts as a separate, month to month arrangement.' },

  // London specifics
  { category: 'f5', question: 'Which London areas and boroughs do you work with?',
    answer: 'All of them: the City, Shoreditch, Soho, Camden, Islington, Hackney, Westminster, Canary Wharf, Mayfair, and Greater London out to Croydon and Richmond. We work remotely, so where you are in London never limits the work.' },
  { category: 'f5', question: 'Which London industries do you work with most?',
    answer: 'Finance, law and professional services; tech and fintech; retail, hospitality and DTC brands; luxury and property; and media and creative firms. Each needs a different site: a law firm needs trust and named experts, a DTC brand needs a fast checkout, a creative studio needs its portfolio to load quickly.' },
  { category: 'f5', question: 'Why is it harder to stand out online in London?',
    answer: 'Because the competition is denser than anywhere else in the country. ONS counted 538,000 VAT or PAYE registered businesses in London in March 2025, which is 19.7 per cent of every business in the UK. A London site has to be faster, clearer and more specific than a regional one to win the same enquiry.' },
  { category: 'f5', question: 'Can you help a London startup on a tight budget?',
    answer: 'Yes. We offer smaller, fixed-price website routes for early-stage London startups, then scale the site as you grow. You still own everything we build from day one, so nothing has to be rebuilt when the budget grows.' },
];

/* ─── JSON-LD @graph ─────────────────────────────────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'FactoryJet: web development company for London',
      serviceType: 'Web development, ecommerce development and AI agent development',
      url: CANONICAL,
      areaServed: { '@type': 'City', name: 'London' },
      provider: { '@id': 'https://factoryjet.com/#organization' },
    },
    breadcrumbSchema,
    {
      '@type': ['WebPage', 'Article'],
      '@id': CANONICAL,
      url: CANONICAL,
      name: 'Web Development Company London | Web, Ecommerce and AI | FactoryJet',
      headline: 'Web development company for London businesses: websites, ecommerce and AI agents',
      inLanguage: 'en-GB',
      datePublished: '2026-07-01',
      dateModified: UPDATED,
      author: {
        '@type': 'Person',
        name: 'Bhavesh Barot',
        url: 'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/',
        jobTitle: 'Founder, FactoryJet',
      },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
      citation: SOURCES.map((s) => ({
        '@type': 'CreativeWork',
        name: s.label,
        url: s.href,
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
  title: 'Web Development Company London | Web, Ecommerce and AI | FactoryJet',
  description:
    'London web development company building websites, Shopify stores and AI agents. You own the code. Fixed price per agreed scope, demo before you sign.',
  alternates: {
    canonical: CANONICAL,
    languages: {
      'en-GB': CANONICAL,
      'x-default': CANONICAL,
    },
  },
  openGraph: {
    title: 'Web Development Company London | Web, Ecommerce and AI | FactoryJet',
    description:
      'London web development company building websites, Shopify stores and AI agents. You own the code. Fixed price per agreed scope, demo before you sign.',
    url: CANONICAL,
    siteName: 'FactoryJet',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/images/uk/hero-uk.webp', width: 1200, height: 630, alt: 'Web development company for London businesses: FactoryJet' }],
  },
  robots: { index: true, follow: true },
};

export default function LondonHubPage() {
  return (
    <>
      <script id="ld-london-hub" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="uk-londonhub">
        <main>

        {/* ═══ 0. VISIBLE BREADCRUMB ═══
            Fed by the same `crumbs` array as the BreadcrumbList JSON-LD above, so
            the trail a person reads and the trail Google reads cannot drift apart.
            Alignment with .wrap is pinned in london-hub.css. */}
        <Breadcrumbs items={crumbs} />

        {/* ═══ 1. HERO ═══ */}
        <section className="hero dotbg">
          <div className="wrap">
            <div className="hgrid">
              <MotionFadeUp>
                <h1>Web development company for <span className="accent">London</span> businesses: websites, ecommerce and AI agents</h1>
                <p className="sub">
                  FactoryJet is a <mark>web design and development company for London firms</mark>. We build websites,
                  Shopify stores and AI agents, and we make sure they are found on Google and in AI answers.
                </p>
                <div className="hactions">
                  <ModalCTAButton label="Get my free quote →" region="uk" btnVariant="primary-light" />
                  <a className="b2" href="#services">Explore London services</a>
                </div>
                <div className="hstats">
                  <div className="hstat"><div className="n">500+</div><div className="l">businesses served</div></div>
                  <div className="hstat"><div className="n">7-day</div><div className="l">websites of up to 5 pages</div></div>
                  <div className="hstat"><div className="n">100%</div><div className="l">you own the code</div></div>
                </div>
                <div style={{ maxWidth: 540, marginTop: 24 }}>
                  <HeroInlineForm region="uk" source="uk_london_hub_hero" submitLabel="Get my free quote" />
                  {/* 2026-11-30 (fixes 2 and 5): price terms and the Clutch rating beside the first form. */}
                  <p style={{ marginTop: 12, fontSize: 14, fontWeight: 600 }}>Fixed price per phase, quoted in writing after a short call. Working demo before you sign.</p>
                  <p style={{ marginTop: 4, fontSize: 14 }}><ClutchRatingLink prefix="" /></p>
                </div>
              </MotionFadeUp>

              <MotionFadeUp delay={0.1}>
                <div className="snap">
                  <div className="sh">
                    <p>London services</p>
                  </div>
                  {SNAPSHOT.map((s) => (
                    <a className="srow" href={s.href} key={s.kw}>
                      <div className="t">
                        <span className="kw">{s.kw}</span>
                        <span className="v" aria-hidden="true">&rarr;</span>
                      </div>
                    </a>
                  ))}
                  <div className="sf">Tap a service to see how it works</div>
                </div>
              </MotionFadeUp>
            </div>
          </div>

          <div className="skyline wrap">
            <svg viewBox="0 0 1120 96" preserveAspectRatio="none" aria-hidden="true">
              <path className="fillcity" d="M0,96 L0,70 L40,70 L40,56 L70,56 L70,74 L110,74 L120,48 L130,74 L180,74 L180,52 L210,52 L210,36 L226,24 L242,36 L242,52 L270,52 L270,78 L320,78 L320,46 L360,46 L360,60 L400,60 L400,32 L420,32 L420,16 L432,16 L432,32 L452,32 L452,60 L500,60 L500,72 L540,72 L540,44 L560,32 L580,44 L580,72 L640,72 L640,52 L680,52 L680,74 L720,74 L720,40 L740,40 L740,24 L756,24 L756,40 L776,40 L776,74 L830,74 L830,56 L870,56 L870,68 L920,68 L920,46 L960,46 L960,66 L1010,66 L1010,52 L1050,52 L1050,72 L1090,72 L1090,60 L1120,60 L1120,96 Z" />
              <path className="ln" d="M0,70 L40,70 L40,56 L70,56 L70,74 L110,74 L120,48 L130,74 L180,74 L180,52 L210,52 L210,36 L226,24 L242,36 L242,52 L270,52 L270,78 L320,78 L320,46 L360,46 L360,60 L400,60 L400,32 L420,32 L420,16 L432,16 L432,32 L452,32 L452,60 L500,60 L500,72 L540,72 L540,44 L560,32 L580,44 L580,72 L640,72 L640,52 L680,52 L680,74 L720,74 L720,40 L740,40 L740,24 L756,24 L756,40 L776,40 L776,74 L830,74 L830,56 L870,56 L870,68 L920,68 L920,46 L960,46 L960,66 L1010,66 L1010,52 L1050,52 L1050,72 L1090,72 L1090,60 L1120,60" />
            </svg>
          </div>
        </section>

        {/* ═══ 2. INTRO (answer-first, quotable) ═══ */}
        <section className="sec">
          <div className="wrap">
            <MotionFadeUp>
              <div className="intro">
                <span className="eyebrow">London, in one place</span>
                <p className="lead">
                  FactoryJet is a <mark>web development company for London businesses</mark>. We design and build
                  websites, ecommerce stores and AI agents, and one senior team takes each project from first
                  sketch to launch, at a fixed scope with no lock-in. You own the code from day one, and you see a
                  working demo before you sign.
                </p>
                <p>
                  London is the most contested market in the UK. The Office for National Statistics counted{' '}
                  <a
                    className="exlink"
                    href="https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/ukbusinessactivitysizeandlocation/2025"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    538,000 VAT or PAYE registered businesses in London in March 2025
                  </a>
                  , which is 19.7 per cent of every registered business in the country. That is why a template site rarely
                  wins here. We build custom websites for London businesses that load quickly on a phone on the
                  Northern line, connect to the systems you already run, and are structured so Google and AI
                  assistants can read them. Whether you are a Shoreditch startup, a City law firm, or a Camden
                  retailer, the plan starts with your customer, not a theme.
                </p>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 3. SERVICE ROUTER (interactive). This is the one dark block on the page. ═══ */}
        <section className="sec dotbg">
          <div className="wrap">
            <MotionFadeUp>
              <ServiceRouter routes={ROUTES} />
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 5. SERVICES (keyword-rich, linked) ═══ */}
        <section className="sec dotbg" id="services">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 720 }}>
                <span className="eyebrow">London services</span>
                <h2>What our web development company builds for London businesses</h2>
              </div>
              <div className="slist">
                <a className="scard" href="/uk/london/web-design">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M8 21h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>
                  <div><h3>Web Design London</h3><p>Custom websites for London businesses on Next.js, Webflow, WordPress, Framer, and Shopify. Fast, mobile-first, built to turn visits into enquiries.</p><span className="go">Explore web design London →</span></div>
                </a>
                <a className="scard" href="/uk/london/seo">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" /><path d="m21 21-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>
                  <div><h3>SEO Agency London</h3><p>Technical, local, ecommerce and AI SEO for London firms, so you rank on Google and get named in AI answers.</p><span className="go">Explore SEO London →</span></div>
                </a>
                <a className="scard" href="/uk/ecommerce-development">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M3 6h18M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="2" /></svg></span>
                  <div><h3>Ecommerce Development</h3><p>Online stores for London DTC brands and wholesalers, built to convert on Shopify, WooCommerce, or headless.</p><span className="go">Explore ecommerce →</span></div>
                </a>
                <a className="scard" href="/uk/shopify-development">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="20" r="1.6" fill="currentColor" /><circle cx="18" cy="20" r="1.6" fill="currentColor" /><path d="M2 3h3l2.6 13h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                  <div><h3>Shopify Development</h3><p>Registered Shopify Partner builds, Shopify Plus, migrations, and Shopify store design.</p><span className="go">Explore Shopify →</span></div>
                </a>
                <a className="scard" href="/services/wordpress-development">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M3 9h18" stroke="currentColor" strokeWidth="2" /></svg></span>
                  <div><h3>WordPress Development</h3><p>WordPress sites your team can edit and update without calling a developer.</p><span className="go">Explore WordPress →</span></div>
                </a>
                <a className="scard" href="/uk/ai-agents">
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none"><rect x="4" y="7" width="16" height="12" rx="3" stroke="currentColor" strokeWidth="2" /><path d="M9 12v2M15 12v2M12 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>
                  <div><h3>AI Agents and Chatbots</h3><p>Custom AI agents for intake, customer support, scheduling and back-office work, connected to the tools you already use.</p><span className="go">Explore AI →</span></div>
                </a>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 5a. ECOMMERCE + SHOPIFY (added 2026-10-29) ═══ */}
        <section className="sec" id="ecommerce-london">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 780 }}>
                <span className="eyebrow">Ecommerce in London</span>
                <h2>Ecommerce agency for London retailers and wholesalers</h2>
                <p style={{ fontSize: 16, marginTop: 12 }}>
                  Most London shops that come to us already sell online. The store is slow, it was built by someone
                  who has moved on, or it no longer talks to the accounts. As an ecommerce agency for London
                  retailers and wholesalers, we take on the four jobs below, on Shopify and Shopify Plus, and we are
                  a registered Shopify Partner.
                </p>
              </div>

              <div className="split">
                {ECOM_JOBS.map((j) => (
                  <div className="panel" key={j.h}>
                    <h3>{j.h}</h3>
                    <p style={{ fontSize: 14.5, marginTop: 8 }}>{j.p}</p>
                    <p style={{ fontSize: 14, marginTop: 10 }}>
                      <a className="exlink" href={j.href}>{j.link} →</a>
                    </p>
                  </div>
                ))}
              </div>

              <div className="callout">
                <h3>Before you sign anything</h3>
                <p>
                  We build a draft theme inside your own Shopify store, so you see the redesign on your real products
                  before there is a contract. The quote is a fixed price in writing. You own the theme code and any
                  custom apps from the first day.
                </p>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 5b. AI AGENTS (added 2026-10-29) ═══ */}
        <section className="sec dotbg" id="ai-london">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 780 }}>
                <span className="eyebrow">AI in London</span>
                <h2>AI agency for London businesses: agents and chatbots</h2>
                <p style={{ fontSize: 16, marginTop: 12 }}>
                  If you are looking for an AI agency in London to build an agent or chatbot that does real work,
                  start with one job your team repeats every week. We build that one agent, connect it to the systems you
                  already run, and prove it on your own data before anyone talks about a second.
                </p>
              </div>

              <div className="split-73">
                <div className="panel">
                  <h3>What we build for London firms</h3>
                  <ul className="chk">
                    {AI_JOBS.map((j) => (
                      <li key={j.h}>
                        <b>{j.h}.</b> {j.p}{' '}
                        <a className="exlink" href={j.href}>{j.link} →</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="panel">
                  <h3>Three first agents worth considering</h3>
                  <ul className="chk">
                    <li>A support agent for a Shopify store that answers order and delivery questions.</li>
                    <li>An intake agent for a professional services firm that qualifies new enquiries.</li>
                    <li>An accounts agent that chases overdue invoices raised in Xero.</li>
                  </ul>
                </div>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 6. SEO SUMMARY (2026-11-30: the five SEO sections and the SEO FAQs moved to
            /uk/london/seo so the two London URLs stop competing for the same terms) ═══ */}
        <section className="sec" id="seo-london">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 780 }}>
                <span className="eyebrow">SEO and AI search</span>
                <h2>SEO and AI search for London businesses</h2>
                <p className="lead" style={{ marginTop: 14 }}>
                  Every site we build is ready for search on launch day: clean code, fast pages, headings
                  that answer what a buyer typed, and structured data that matches the visible text.
                  Ranking for competitive London terms is a separate, ongoing job, so it has its own page.
                </p>
                <p>
                  Our London SEO service covers technical fixes, local search for the boroughs you serve,
                  ecommerce and content work, links from credible UK sites, and AI SEO: tracking whether
                  ChatGPT, Gemini and Perplexity name you for your buyers&apos; questions. It runs month to
                  month with a one-page report. Nobody can guarantee a ranking, and we will not pretend to.
                  Start with a free audit of where you stand today.
                </p>
                <p style={{ marginTop: 14, fontWeight: 600 }}>
                  <a className="exlink" href="/uk/london/seo">See how our London SEO service works →</a>
                </p>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 8. MID-PAGE CTA (roughly halfway down the page) ═══ */}
        <MidPageCTA
          headline="Planning a new site, store or AI agent in London?"
          sub="Send your current URL or a few lines about the project. We will reply with a short written view of what to build first, the platform we would use, and how we would scope it."
          label="Get a free site review"
          note="Bhavesh replies within one business day."
        />

        {/* ═══ 9. LONDON MARKET ═══ */}
        <section className="sec" id="market">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 780 }}>
                <span className="eyebrow">The London market</span>
                <h2>London is the UK&apos;s biggest and most contested market</h2>
                <p style={{ fontSize: 16, color: 'var(--n500)', marginTop: 12 }}>
                  Demand is huge, and so is the competition. The businesses that show up on page one and in AI answers
                  take the work. Here is the size of the field London businesses are competing in.
                </p>
              </div>
              <div className="mstats">
                <div className="mstat"><div className="n">538k</div><div className="l">VAT or PAYE businesses in London</div><div className="src">ONS, March 2025</div></div>
                <div className="mstat"><div className="n">19.7%</div><div className="l">of all UK businesses are in London</div><div className="src">ONS, March 2025</div></div>
              </div>
              <p style={{ fontSize: 14, marginTop: 18, maxWidth: 780 }}>
                London holds more registered businesses than any other UK region by a wide margin, and the count grew
                again between 2023 and 2025 while several regions shrank. That is the field you are competing in, and
                it is the reason a page that would rank in Hull needs to be substantially better to rank here.
              </p>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 10. WHY LONDON PICKS US + COMPARISON ═══ */}
        <section className="sec dotbg" id="why-us">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 780 }}>
                <span className="eyebrow">The direct comparison</span>
                <h2>Central-London quality, without the central-London overhead</h2>
                <p style={{ fontSize: 16, marginTop: 12 }}>
                  This is not a swipe at every London agency. Plenty are excellent. It is a description of the six
                  things buyers tell us went wrong last time, and what we do instead.
                </p>
              </div>

              <div className="tscroll">
                <table className="cmp">
                  <thead>
                    <tr>
                      <th scope="col">What you are judging</th>
                      <th scope="col">What buyers tell us went wrong</th>
                      <th scope="col">How FactoryJet works</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CMP_ROWS.map((r) => (
                      <tr key={r[0]}>
                        <th scope="row">{r[0]}</th>
                        <td>{r[1]}</td>
                        <td>{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid3" style={{ marginTop: 32 }}>
                <div className="card"><h3>A senior team, remote</h3><p>The founder is involved on every project. No junior handed your account after the sales call, and no Zone 1 office overhead loaded onto your invoice.</p></div>
                <div className="card"><h3>Built for how London browses</h3><p>Most of London reads on a phone, on the move, on patchy signal. We build mobile-first and pass Core Web Vitals green, so you do not lose customers before the page loads.</p></div>
                <div className="card"><h3>Found on Google and in AI</h3><p>Search is splitting between Google and AI assistants. We build for both, so a London customer finds you whether they search or ask ChatGPT.</p></div>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 12. AREA EXPLORER (interactive) ═══ */}
        <section className="sec dotbg" id="areas">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 760 }}>
                <span className="eyebrow">London, area by area</span>
                <h2>We know how each part of London does business</h2>
                <p style={{ fontSize: 16, color: 'var(--n500)', marginTop: 12 }}>Pick an area to see how we approach it.</p>
              </div>
              <AreaExplorer areas={AREAS} />
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 15. FAQ (canonical sidebar + accordion) ═══ */}
        <section className="sec" id="faq">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ textAlign: 'center' }}>
                <span className="eyebrow">FAQ</span>
                <h2>Questions from London clients, answered</h2>
              </div>
              <div className="faqwrap">
                <nav className="faqnav" aria-label="FAQ categories">
                  {FAQ_CATEGORIES.map((c) => (
                    <a key={c.key} href={`#${c.key}`}>
                      {c.label}
                      <span className="c">{FAQ_ITEMS.filter((f) => f.category === c.key).length}</span>
                    </a>
                  ))}
                </nav>
                <div>
                  {FAQ_CATEGORIES.map((c) => (
                    <div className="faqcat" id={c.key} key={c.key}>
                      <h3>{c.label}</h3>
                      {FAQ_ITEMS.filter((f) => f.category === c.key).map((f) => (
                        <details key={f.question}>
                          <summary>
                            {f.question}
                            <span className="cv">
                              <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </span>
                          </summary>
                          <div className="ans">{f.answer}</div>
                        </details>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 16. AUTHOR + SOURCES ═══ */}
        <section className="sec dotbg" id="sources">
          <div className="wrap">
            <MotionFadeUp>
              <div style={{ maxWidth: 780 }}>
                <span className="eyebrow">Who wrote this</span>
                <h2>Who runs the work, and what this page is based on</h2>
                <p style={{ fontSize: 16, marginTop: 12 }}>
                  Every factual claim on this page links to a primary source you can open and check.
                </p>
              </div>
              <div style={{ marginTop: 24 }}>
                <AuthorCard />
              </div>
              <div className="panel" style={{ marginTop: 24 }}>
                <h3>Sources</h3>
                <ul className="srcs">
                  {SOURCES.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                      <span className="cite">{s.cite}</span>
                      {s.note}
                    </li>
                  ))}
                </ul>
                <p style={{ fontSize: 12, marginTop: 16, fontFamily: 'var(--mono)', color: 'var(--n400)' }}>
                  Page last reviewed {UPDATED}.
                </p>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 17. FINAL CTA ═══ */}
        <section className="sec">
          <div className="wrap">
            <MotionFadeUp>
              <div className="finalcta">
                <h2>Let&apos;s build something London remembers</h2>
                <p>Tell us what you are working on. You will hear back from the founder within one business day with honest, specific next steps.</p>
                <div className="cta-wrap">
                  <ModalCTAButton label="Get my free quote →" region="uk" btnVariant="secondary-light" />
                </div>
              </div>
            </MotionFadeUp>
          </div>
        </section>

        {/* ═══ 18. OTHER UK CITIES AND SERVICES ═══ */}
        <CityLinksUK currentCity="london" />

        </main>
        <Footer />
      </div>
    </>
  );
}
