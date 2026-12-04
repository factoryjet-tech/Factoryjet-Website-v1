import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import FAQ from '@/components/v2/FAQ';
import HeroInlineForm from '@/components/HeroInlineForm';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MidPageCTA from '@/components/v2/MidPageCTA';
import EcommerceRoiCalculator from '@/components/commerce/EcommerceRoiCalculator';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import '@/components/v2/PlatformPage.css';

const CALENDLY = 'https://calendly.com/bhavesh-factoryjet/30min';

const PAGE_TITLE = 'Headless Commerce Agency & Development Services | FactoryJet';
const PAGE_DESCRIPTION =
  'Headless commerce agency for US DTC and B2B brands: Next.js, Shopify Hydrogen and BigCommerce Catalyst storefronts, built in 8 to 14 weeks at a fixed price.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website', siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://factoryjet.com/headless-commerce',
    images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet, headless commerce agency for US brands' }],
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION, images: ['https://factoryjet.com/og-default.png'] },
  alternates: { canonical: 'https://factoryjet.com/headless-commerce' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

const LINK_STYLE = { color: 'var(--pp-orange-dark)', textDecoration: 'underline' } as const;

const FAQ_CATEGORIES = [
  { key: 'concepts', label: 'Concepts' },
  { key: 'build', label: 'Building it' },
  { key: 'working', label: 'Working together' },
];

type FaqItem = { category: string; question: string; answer: string; answerContent?: ReactNode };

/* FAQ pass 2026-12-04: duplicate questions merged, unsourced figures removed, and new
   questions taken from the Dec 2026 AI buyer-question research and Search Console.
   The FAQPage schema below is built from this same array. Where answerContent exists,
   its visible text matches `answer` word for word. */
const FAQ_ITEMS: FaqItem[] = [
  { category: 'concepts', question: 'What is headless commerce?', answer: 'Headless commerce splits the storefront your customers see from the commerce engine that holds products, carts, and orders, and connects them over an API. The front end is built with a framework such as Next.js, Remix, or Hydrogen. It buys you speed and design freedom, and it costs you the convenience of an all-in-one theme.' },
  { category: 'concepts', question: 'Is headless commerce worth it?', answer: 'Only when the storefront is the constraint. If your theme is slow, your content model is fighting you, or you are serving several brands or locales from one catalog, headless earns its keep. If the real problem is an unoptimized theme or a bad host, headless is an expensive way to avoid fixing that, and we will say so.' },
  { category: 'concepts', question: 'Composable commerce vs headless ecommerce: what is the difference?', answer: 'Headless describes decoupling the front end from the commerce engine. Composable describes assembling the whole stack from best-of-breed services: separate search, CMS, cart, and payments. Every composable build is headless, but plenty of headless builds keep one monolithic commerce engine behind them, which is usually the cheaper and saner starting point.' },
  { category: 'concepts', question: 'What is composable commerce?', answer: 'Composable commerce takes the headless idea further: instead of one platform, you assemble best-of-breed services (catalog, search, checkout, payments, CMS) connected by APIs. We build composable architectures when a brand needs flexibility no single platform gives.' },
  { category: 'concepts', question: 'Does headless commerce hurt SEO?', answer: 'It can, and this is where headless projects most often go wrong. Server-side rendering is not optional: if content only appears after client-side JavaScript, crawlers and AI retrieval bots may never see it. Metadata, structured data, canonical tags, and redirects all have to be rebuilt deliberately rather than inherited from a theme.' },
  { category: 'concepts', question: 'What are the benefits of headless commerce?', answer: 'Sub-second page loads, full design and UX freedom, the ability to publish one catalog to many front ends and channels, and a stack you can change one piece at a time.' },
  { category: 'concepts', question: 'What are some headless commerce examples?', answer: 'Three patterns cover most headless commerce examples. One catalog published to a website, an app, an in-store kiosk and a B2B portal from one source of truth. A B2B portal with account-specific catalogs and pricing that looks nothing like a consumer store. A product configurator that a theme cannot hold. In each case the commerce engine still runs catalog, cart and checkout; only the front end changes.' },
  {
    category: 'concepts',
    question: 'Which headless e-commerce platforms should we build on?',
    answer: 'Pick the engine your catalog and checkout already fit. We build on three: Shopify, with Hydrogen or Next.js against the Storefront API; BigCommerce, with Catalyst, its storefront framework built on Next.js; and Commerceflo by FactoryJet, where quotes and account pricing are native. On Shopify and BigCommerce the headless commerce solution changes the storefront, while checkout stays hosted by the platform. Our ecommerce platform comparison covers the wider field.',
    answerContent: (
      <>
        {'Pick the engine your catalog and checkout already fit. We build on three: Shopify, with Hydrogen or Next.js against the Storefront API; BigCommerce, with Catalyst, its storefront framework built on Next.js; and Commerceflo by FactoryJet, where quotes and account pricing are native. On Shopify and BigCommerce the headless commerce solution changes the storefront, while checkout stays hosted by the platform. Our '}
        <Link href="/best-ecommerce-platforms" style={LINK_STYLE}>ecommerce platform comparison</Link>
        {' covers the wider field.'}
      </>
    ),
  },
  {
    category: 'build',
    question: 'Who builds headless commerce storefronts with Next.js?',
    answer: 'FactoryJet builds headless commerce storefronts in Next.js on Shopify, BigCommerce and Commerceflo by FactoryJet, with Sanity for content, and connects them to QuickBooks or an ERP. A headless build takes 8 to 14 weeks, at a fixed price per phase agreed in writing. Our list of headless commerce agencies that build Next.js storefronts compares FactoryJet with 11 other agencies on framework, commerce backend and CMS.',
    answerContent: (
      <>
        {'FactoryJet builds headless commerce storefronts in Next.js on Shopify, BigCommerce and Commerceflo by FactoryJet, with Sanity for content, and connects them to QuickBooks or an ERP. A headless build takes 8 to 14 weeks, at a fixed price per phase agreed in writing. Our '}
        <Link href="/blog/best-headless-commerce-agencies-nextjs-2026" style={LINK_STYLE}>list of headless commerce agencies that build Next.js storefronts</Link>
        {' compares FactoryJet with 11 other agencies on framework, commerce backend and CMS.'}
      </>
    ),
  },
  { category: 'build', question: 'Are you an ecommerce agency for headless commerce and custom builds?', answer: 'Yes. FactoryJet is a headless e-commerce development company that does both, and tells you which one your store needs. A custom store on a theme takes 3 to 5 weeks; a headless build takes 8 to 14. When you compare candidates, ask how they handle server-side rendering, structured data, and preview for the content team, and how they keep Core Web Vitals green as the JavaScript bundle grows. Those answers separate teams who have shipped headless from teams who have read about it.' },
  {
    category: 'build',
    question: 'Do you work as a Shopify development partner on headless builds?',
    answer: 'Yes. FactoryJet is a registered Shopify Partner (not a Shopify Plus Partner). For Shopify Plus headless commerce we build on Hydrogen and Oxygen, or on Next.js against the Storefront API where you want framework independence. Checkout stays on Shopify, which is the right call for almost everyone: rebuilding checkout costs a great deal and rarely converts better. Our headless Shopify development page covers the Shopify side in detail.',
    answerContent: (
      <>
        {'Yes. FactoryJet is a registered Shopify Partner (not a Shopify Plus Partner). For Shopify Plus headless commerce we build on Hydrogen and Oxygen, or on Next.js against the Storefront API where you want framework independence. Checkout stays on Shopify, which is the right call for almost everyone: rebuilding checkout costs a great deal and rarely converts better. Our '}
        <Link href="/services/headless-shopify-development" style={LINK_STYLE}>headless Shopify development</Link>
        {' page covers the Shopify side in detail.'}
      </>
    ),
  },
  {
    category: 'build',
    question: 'Are you an agency for a BigCommerce headless build on Next.js?',
    answer: 'Yes. As a headless BigCommerce agency we build on Catalyst, the storefront framework BigCommerce built on Next.js, or on a custom Next.js front end connected through the BigCommerce GraphQL APIs. Checkout runs on BigCommerce hosted checkout, and ERP, PIM and 3PL systems connect through the BigCommerce API. A headless build takes 8 to 14 weeks. Our BigCommerce development page covers themes, B2B Edition and Catalyst.',
    answerContent: (
      <>
        {'Yes. As a headless BigCommerce agency we build on Catalyst, the storefront framework BigCommerce built on Next.js, or on a custom Next.js front end connected through the BigCommerce GraphQL APIs. Checkout runs on BigCommerce hosted checkout, and ERP, PIM and 3PL systems connect through the BigCommerce API. A headless build takes 8 to 14 weeks. Our '}
        <Link href="/bigcommerce-development" style={LINK_STYLE}>BigCommerce development</Link>
        {' page covers themes, B2B Edition and Catalyst.'}
      </>
    ),
  },
  {
    category: 'build',
    question: 'How much does headless commerce development cost?',
    answer: 'More than a theme, in both build and upkeep, because you take on a front end that needs engineers. MAK Digital Design, a New Jersey agency, publishes $50,000 to $150,000 for a decoupled storefront on an existing BigCommerce or Shopify engine for a mid-market store, and $250,000 and up for enterprise scope (read on its site on 23 October 2026). FactoryJet quotes a fixed price per phase in writing after a short call. Our Shopify Plus vs custom headless Next.js comparison sets out the running costs side by side.',
    answerContent: (
      <>
        {'More than a theme, in both build and upkeep, because you take on a front end that needs engineers. MAK Digital Design, a New Jersey agency, publishes $50,000 to $150,000 for a decoupled storefront on an existing BigCommerce or Shopify engine for a mid-market store, and $250,000 and up for enterprise scope (read on its site on 23 October 2026). FactoryJet quotes a fixed price per phase in writing after a short call. Our '}
        <Link href="/comparisons/shopify-plus-vs-custom-headless-nextjs" style={LINK_STYLE}>Shopify Plus vs custom headless Next.js</Link>
        {' comparison sets out the running costs side by side.'}
      </>
    ),
  },
  { category: 'build', question: 'Can you go headless without replatforming?', answer: 'Often yes, and it is usually the lower-risk order. The commerce engine stays where it is while the storefront is rebuilt against its API. Doing both at once means debugging two migrations simultaneously, which is how these projects slip.' },
  { category: 'build', question: 'What is a headless commerce architecture, and how do you build one?', answer: 'It has three layers: a front end, an API layer and a commerce engine. We build the front end in Next.js, React, Shopify Hydrogen or BigCommerce Catalyst, connect it to your commerce backend through GraphQL or REST APIs, and wire in search, CMS, and payments as needed. The engine keeps catalog, cart, checkout and orders.' },
  {
    category: 'build',
    question: 'Can an agency prototype a new checkout flow fast without touching our backend?',
    answer: 'Yes, if the prototype is built where your backend cannot be hurt. A headless storefront and cart can be rebuilt against the commerce API while the engine and its orders stay untouched. For Shopify checkout itself, we build in a draft checkout configuration that sits beside the live one, then place test orders in a development store with payments in test mode. Nothing goes live until you publish. Our Shopify checkout customization page explains the draft process.',
    answerContent: (
      <>
        {'Yes, if the prototype is built where your backend cannot be hurt. A headless storefront and cart can be rebuilt against the commerce API while the engine and its orders stay untouched. For Shopify checkout itself, we build in a draft checkout configuration that sits beside the live one, then place test orders in a development store with payments in test mode. Nothing goes live until you publish. Our '}
        <Link href="/services/shopify-checkout-customization" style={LINK_STYLE}>Shopify checkout customization</Link>
        {' page explains the draft process.'}
      </>
    ),
  },
  { category: 'build', question: 'Which consultancies can build headless commerce with composable microservices, global payments, and PCI compliance?', answer: 'FactoryJet builds composable stacks where search, CMS, cart and payments run as separate services connected by API, in front of Shopify or BigCommerce. Card payments stay in the platform\'s hosted checkout. Shopify states it is certified Level 1 PCI DSS compliant, and BigCommerce states it maintains Level 1 PCI DSS Attestations of Compliance. That certification belongs to the platform, so we keep card entry inside its checkout and out of the storefront code we write. Shop Pay, Apple Pay and Google Pay stay available there.' },
  {
    category: 'build',
    question: 'Do you work as a headless CMS and composable commerce agency for manufacturers?',
    answer: 'Yes. Headless commerce for manufacturers usually means a B2B portal: account-specific catalogs and pricing, configurators and quotes, with the B2B rules kept in the commerce engine. We pair the storefront with a headless CMS such as Sanity or Contentful for product content, and connect ERPs such as NetSuite, SAP Business One, Odoo and ERPNext. Our guide to B2B ecommerce platforms for manufacturers and distributors compares seven platforms.',
    answerContent: (
      <>
        {'Yes. Headless commerce for manufacturers usually means a B2B portal: account-specific catalogs and pricing, configurators and quotes, with the B2B rules kept in the commerce engine. We pair the storefront with a headless CMS such as Sanity or Contentful for product content, and connect ERPs such as NetSuite, SAP Business One, Odoo and ERPNext. Our '}
        <Link href="/blog/best-b2b-ecommerce-platform-manufacturers-distributors-2026" style={LINK_STYLE}>guide to B2B ecommerce platforms for manufacturers and distributors</Link>
        {' compares seven platforms.'}
      </>
    ),
  },
  { category: 'build', question: 'Is headless commerce for B2B a good fit?', answer: 'Yes, where the buying experience is unusual: complex configurators, account-specific catalogs, or a portal that looks nothing like a consumer store. The B2B rules still live in the commerce engine; headless changes what sits in front of them.' },
  { category: 'build', question: 'How do React Server Components (RSC) improve headless performance?', answer: 'React Server Components render catalog data, product descriptions and page layout on the server, so that code never ships to the shopper\'s browser as JavaScript. A smaller bundle helps Largest Contentful Paint (LCP) and Interaction to Next Paint (INP), two of Google\'s Core Web Vitals. Google\'s web.dev guidance sets a good LCP at 2.5 seconds or less and a good INP at 200 milliseconds or less, measured on three in four real page loads.' },
  { category: 'build', question: 'How do you handle edge cache invalidation when prices or inventory change?', answer: 'We set up webhooks from Shopify or BigCommerce to the hosting layer (Vercel or Cloudflare Pages). When stock or a price changes, the webhook purges only the cached pages tagged with that product, so shoppers see current stock while the rest of the catalog stays cached.' },
  { category: 'working', question: 'How long does a headless commerce build take?', answer: 'A headless build takes 8 to 14 weeks. The variables are how many templates the site needs, how much content modeling is involved, and whether search, personalization, or multi-locale are in scope. A single-brand catalog with a modest template set sits at the short end; a multi-market build sits at the long end. For comparison, a custom store on a theme takes 3 to 5 weeks.' },
  { category: 'working', question: 'What happens to our content team\'s workflow?', answer: 'This is the question most often skipped, and it decides whether the build succeeds. A decoupled front end breaks the visual editing your team relies on unless preview is designed in. We wire the CMS, preview, and publishing flow as part of the build rather than as an afterthought.' },
  { category: 'working', question: 'Which agency handles SEO for headless commerce and JavaScript frameworks?', answer: 'FactoryJet does, as part of the build rather than as a later fix. Every page renders on the server, so crawlers and AI retrieval bots get full HTML without running JavaScript. We rebuild metadata, structured data, canonical tags and 301 redirects deliberately, because a decoupled front end inherits none of them from a theme, and we test all of it on staging before cutover.' },
  { category: 'working', question: 'Can you migrate our store to a headless build without losing SEO?', answer: 'Yes. We preserve URLs with 301 redirects, keep structured data and metadata intact, and test on staging before cutover so rankings and uptime are protected.' },
  { category: 'working', question: 'Do you support the storefront after launch?', answer: 'Yes, the same team that built it, and headless needs it. A decoupled front end has dependencies, framework upgrades, and a build pipeline that a hosted theme does not. Whoever owns it needs to keep it patched. You own the code either way.' },
  { category: 'working', question: 'Do you work with US brands?', answer: 'Yes. FactoryJet builds for US DTC and B2B brands and has completed 500+ projects since 2014, with 97% delivered on time or early and a 4.9 average rating. You own the code and every account, and you see a working draft on your own data before you sign.' },
];
const FAQ_SCHEMA = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ_ITEMS.map((i) => ({ '@type': 'Question', name: i.question, acceptedAnswer: { '@type': 'Answer', text: i.answer } })) };
const SERVICE_SCHEMA = {
  '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Headless commerce development',
  name: 'Headless and composable commerce development',
  description: 'Headless commerce development agency. We build fast headless and composable commerce storefronts on Shopify (Hydrogen), BigCommerce (Catalyst), and Commerceflo, connecting a custom front end to your commerce backend through APIs.',
  provider: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
  areaServed: { '@type': 'Country', name: 'United States' }, audience: { '@type': 'BusinessAudience', name: 'DTC and B2B brands' },
};
const PAGE_MODIFIED = '2026-12-04';
const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org', '@type': 'WebPage',
  '@id': 'https://factoryjet.com/headless-commerce#webpage',
  url: 'https://factoryjet.com/headless-commerce',
  name: 'Headless Commerce Agency & Development Services',
  dateModified: PAGE_MODIFIED,
  author: { '@type': 'Person', name: 'Bhavesh Barot', url: 'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/', jobTitle: 'Founder, FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
};
const BREADCRUMB_SCHEMA = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://factoryjet.com' },
  { '@type': 'ListItem', position: 2, name: 'Headless Commerce', item: 'https://factoryjet.com/headless-commerce' },
] };

// Confirmed company figures (replaced word-only "stats" on 2026-12-04).
const STATS = [
  { b: '500+', s: 'projects delivered since 2014' },
  { b: '97%', s: 'delivered on time or early' },
  { b: '4.9', s: 'average client rating' },
  { b: '8-14 wks', s: 'for a headless build' },
];

/* Hero card (2026-12-04): a headless store drawn front to back. Layers, platforms and
   build times are the ones already stated in this page's copy and FAQ. */
const HC_STACK = [
  { t: 'Storefront', d: 'Next.js, Hydrogen or Catalyst', ours: true },
  { t: 'Content and search', d: 'Sanity or Contentful CMS', ours: true },
  { t: 'API layer', d: 'GraphQL or REST', ours: true },
  { t: 'Commerce engine', d: 'catalog, cart, checkout, orders', ours: false },
  { t: 'Back office', d: 'ERP, POS, 3PL', ours: true },
] as const;
const HC_TIMELINES = [
  { t: 'Custom store on a theme', d: 'when headless is not worth it', w: '3-5 weeks', from: 3, to: 5 },
  { t: 'Headless build or full replatform', d: 'Next.js, Hydrogen or Catalyst', w: '8-14 weeks', from: 8, to: 14 },
] as const;

const BUILD = [
  { t: 'Next.js storefront development', d: 'Custom front ends in Next.js or React, talking to Shopify, BigCommerce or Commerceflo over APIs.' },
  { t: 'Shopify Hydrogen development', d: 'Headless Shopify on Hydrogen and Oxygen, or Next.js against the Storefront API. Checkout stays on Shopify.' },
  { t: 'Headless BigCommerce on Catalyst', d: 'Catalyst, the Next.js storefront framework BigCommerce built, or a custom front end on the BigCommerce APIs.' },
  { t: 'Composable architecture', d: 'Assemble best-of-breed catalog, search, checkout, payments, and CMS into one connected stack.' },
  { t: 'SEO and speed for headless storefronts', d: 'Server-side rendering, Core Web Vitals in the green, and structured data crawlers and AI bots can read.' },
  { t: 'Replatforming to headless', d: 'Move a slow or rigid storefront to headless without losing SEO or order history.' },
  { t: 'APIs & integrations', d: 'ERP, POS, 3PL, search, and marketplaces wired into one order and inventory layer.' },
  { t: 'One catalog, many front ends', d: 'Publish the same products to web, app, kiosk, and B2B portal from one source of truth.' },
];
const COMPARE = [
  { name: 'Traditional storefront', model: 'Front end coupled to platform', perf: 'Good, theme-bound', flex: 'Limited to the theme', fit: 'Straightforward stores', me: false },
  { name: 'Headless commerce', model: 'Front end decoupled, one backend', perf: 'Sub-second, custom', flex: 'Full design + UX freedom', fit: 'Performance & custom UX', me: true },
  { name: 'Composable commerce', model: 'Whole stack decoupled into services', perf: 'Sub-second, custom', flex: 'Maximum, best-of-breed', fit: 'Complex, evolving stacks', me: false },
];
const STEPS = [
  { n: '01', t: 'Scope', d: 'We decide how much to decouple, headless front end or full composable, and put a fixed price per phase in writing.' },
  { n: '02', t: 'Build', d: 'A fast front end wired to your commerce backend, search, CMS, and payments through APIs. You see a working draft on your own data.' },
  { n: '03', t: 'Migrate & launch', d: 'SEO-safe migration, 301 redirects, staging QA, then a clean cutover.' },
  { n: '04', t: 'Own & evolve', d: 'You own the code and every account. The same team supports the storefront after launch.' },
];

export default function HeadlessCommercePage() {
  return (
    <>
      <script id="hc-webpage-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <script id="hc-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script id="hc-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script id="hc-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <SiteHeader navLinks={[]} cta={{ label: 'Talk to the Founder', modal: true, region: 'us' }} />

      <main className="platpage">
        {/* Hero */}
        <section className="pp-dotgrid">
          <div className="pp-wrap" style={{ paddingTop: 'clamp(48px,7vh,96px)', paddingBottom: 'clamp(48px,7vh,96px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 'clamp(32px,5vw,56px)', alignItems: 'center' }} className="pp-herogrid">
              <div>
                <p className="pp-eyebrow">Headless &amp; composable commerce</p>
                <h1 style={{ margin: '14px 0 12px', maxWidth: '17ch' }}>
                  Headless commerce agency for US DTC and B2B brands.
                </h1>
                <p className="pp-lead" style={{ maxWidth: '47ch' }}>
                  FactoryJet is a headless commerce agency for US DTC and B2B brands. We build custom storefronts in Next.js, Shopify Hydrogen or
                  BigCommerce Catalyst, and connect them by API to Shopify, BigCommerce or Commerceflo by FactoryJet. The
                  platform keeps running catalog, cart and checkout. A headless build takes 8 to 14 weeks, at a fixed price per phase.
                </p>
                <HeroInlineForm source="us_headless_hero" region="us" submitLabel="Get a headless audit" />
              </div>
              {/* Hero card (2026-12-04): a headless store, front to back, plus build times */}
              <div style={{ borderRadius: '20px', border: '1px solid var(--pp-line)', background: '#fff', padding: 'clamp(20px,2.4vw,28px)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)', minWidth: 0 }}>
                <p className="pp-mlabel">{'// a headless store, front to back'}</p>
                <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: '6px' }}>
                  {HC_STACK.map((l) => (
                    <li key={l.t}>
                      <div
                        style={{
                          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '4px 12px', flexWrap: 'wrap',
                          padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--pp-line)',
                          borderLeft: l.ours ? '3px solid var(--pp-orange)' : '1px solid var(--pp-line)',
                          background: l.ours ? '#fff' : 'var(--pp-tint)',
                        }}
                      >
                        <span style={{ fontWeight: 600, fontSize: '15px', color: l.ours ? 'var(--pp-ink)' : 'var(--pp-muted)' }}>
                          {l.t}
                          {!l.ours && <span style={{ fontWeight: 400, fontSize: '12.5px' }}>{' (stays where it is)'}</span>}
                        </span>
                        <span style={{ fontFamily: 'var(--pp-mono)', fontSize: '11.5px', color: 'var(--pp-muted)' }}>{l.d}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <p style={{ margin: '10px 0 0', fontSize: '12.5px', color: 'var(--pp-muted)' }}>
                  <span aria-hidden="true" style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '2px', background: 'var(--pp-orange)', marginRight: '6px', verticalAlign: '-1px' }} />
                  Orange edge: the layers we build. Engine: Shopify, BigCommerce or Commerceflo.
                </p>
                <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: '4px 0 0', borderTop: '1px solid var(--pp-line)' }}>
                  {HC_TIMELINES.map((row) => (
                    <li key={row.t} style={{ padding: '12px 0 2px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--pp-ink)' }}>
                          {row.t}
                          <span style={{ display: 'block', fontWeight: 400, fontSize: '12.5px', color: 'var(--pp-muted)', marginTop: '2px' }}>{row.d}</span>
                        </span>
                        <span style={{ flexShrink: 0, fontWeight: 700, fontSize: '15px', color: 'var(--pp-orange-dark)', fontVariantNumeric: 'tabular-nums' }}>{row.w}</span>
                      </div>
                      <span aria-hidden="true" style={{ position: 'relative', display: 'block', height: '5px', marginTop: '8px', borderRadius: '999px', background: 'var(--pp-line)' }}>
                        <span style={{ position: 'absolute', top: 0, bottom: 0, left: `${(row.from / 14) * 100}%`, width: `${((row.to - row.from) / 14) * 100}%`, borderRadius: '999px', background: 'var(--pp-orange)' }} />
                      </span>
                    </li>
                  ))}
                </ul>
                <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontFamily: 'var(--pp-mono)', fontSize: '11px', color: 'var(--pp-muted)', fontVariantNumeric: 'tabular-nums' }}>
                  <span>Week 0</span><span>7</span><span>14</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stat band */}
        <section className="pp-sec tint" style={{ paddingTop: 'clamp(36px,5vh,60px)', paddingBottom: 'clamp(36px,5vh,60px)' }}>
          <div className="pp-wrap"><div className="pp-stats">{STATS.map((s) => (<div className="pp-stat" key={s.b}><b>{s.b}</b><span>{s.s}</span></div>))}</div></div>
        </section>

        {/* What is headless */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// the concept</p>
            <h2 style={{ marginTop: '10px' }}>What is headless e-commerce?</h2>
            <div className="pp-splitband">
              <div className="pp-splitband-text pp-lead">
                <p>
                  Headless commerce (also written headless e-commerce) separates the storefront, the part customers see and interact with, from the commerce
                  backend that handles catalog, cart, checkout, and orders. The two talk through APIs. That means you can
                  rebuild the front end in a fast modern framework and ship a custom experience without re-platforming the
                  commerce engine underneath.
                </p>
                <p>
                  Composable commerce takes it further, decoupling the whole stack into best-of-breed services you assemble
                  and swap as you grow. As a composable commerce agency we build both, and we are honest about when a brand actually needs them versus when
                  a well-built standard storefront is the smarter call.
                </p>
                <p className="pp-splitband-note">
                  Headless converts engineering capacity into design and performance freedom. Without that capacity, a good theme wins.
                </p>
              </div>
              <figure className="pp-splitband-fig">
                <div className="pp-shot">
                  <img src="/images/us/commerce/headless-commerce-speed-lab.webp" alt="A front-end engineer at a bright desk viewing a fast-loading storefront, a stopwatch on the desk"
                       width={1280} height={800} loading="lazy" decoding="async" />
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* Mid-page CTA */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <div className="pp-splitband reverse" style={{ marginTop: 0 }}>
              <div className="pp-splitband-text">
                <p className="pp-mlabel">// still deciding</p>
                <h2 style={{ marginTop: '10px' }}>Headless vs composable commerce, or a standard storefront?</h2>
                <p className="pp-lead" style={{ marginTop: '12px' }}>
                  Tell us your stack and performance goals. We will tell you honestly which approach actually earns its keep.
                  A custom store on a theme takes 3 to 5 weeks; a headless build takes 8 to 14.
                </p>
                <p className="pp-splitband-note">
                  Checkout stays on Shopify. Rebuilding it costs a great deal and rarely converts better.
                </p>
                <div style={{ marginTop: '22px' }}>
                  <ModalCTAButton label="Talk to the Founder" region="us" btnVariant="primary-light" />
                </div>
              </div>
              <figure className="pp-splitband-fig">
                <div className="pp-shot">
                  <img src="/images/us/commerce/headless-commerce-api-layer.webp" alt="Two developers reviewing a storefront on a large monitor at a bright desk"
                       width={1280} height={800} loading="lazy" decoding="async" />
                </div>
              </figure>
            </div>
          </div>
        </section>

        <MidPageCTA
          headline={'Not sure headless is worth it?'}
          sub={'Most stores do not need it. Tell us your setup and we will tell you honestly whether it would pay for itself.'}
          label={'Get a straight answer'}
        />

        {/* What we build (bento) */}

        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// what we build</p>
            <h2 style={{ marginTop: '10px' }}>Headless commerce development services</h2>
            <div className="pp-splitband">
              <div className="pp-splitband-text pp-lead">
                <p>
                  Our headless ecommerce development services cover a front end, a content model, a preview workflow and a
                  deployment pipeline, and all four have to be owned after launch. As a headless commerce development company we put these pieces in place so the
                  storefront stays maintainable by your team rather than only by whoever built it.
                </p>
                <p className="pp-splitband-note">
                  Server-side rendering is not optional. Content that only appears after client-side JavaScript may never be seen by crawlers or AI retrieval bots.
                </p>
              </div>
              <figure className="pp-splitband-fig">
                <div className="pp-shot">
                  <img src="/images/us/commerce/headless-commerce-storefront-build.webp" alt="A designer and developer reviewing a rebuilt storefront together at a bright desk"
                       width={1280} height={800} loading="lazy" decoding="async" />
                </div>
              </figure>
            </div>
            <ul className="pp-bento n8" style={{ marginTop: '36px' }}>
              {BUILD.map((b) => (
                <li className="pp-card" key={b.t}>
                  <h3>{b.t}</h3><p>{b.d}</p>
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '24px', fontSize: '15px', color: 'var(--pp-body)', maxWidth: '70ch' }}>
              For a Shopify headless storefront in detail, see{' '}
              <Link href="/services/headless-shopify-development" style={LINK_STYLE}>headless Shopify development</Link>. For Catalyst, themes and B2B Edition, see{' '}
              <Link href="/bigcommerce-development" style={LINK_STYLE}>BigCommerce development</Link>.
            </p>
          </div>
        </section>

        {/* Technical Architecture Deep-Dive */}
        <section className="pp-sec">
          <div className="pp-wrap pp-narrow">
            <p className="pp-mlabel">// architectural engineering</p>
            <h2 style={{ marginTop: '10px' }}>Headless e-commerce architecture: speed and SEO by design</h2>
            <div className="pp-editorial" style={{ marginTop: '20px' }}>
              <p>
                The primary reason brands choose a headless front end is speed. Standard monolithic themes
                frequently bundle dozens of third-party apps, redundant tracking scripts, and heavy DOM trees that slow
                mobile Largest Contentful Paint (LCP). Google&rsquo;s web.dev guidance counts an LCP of 2.5 seconds or less
                as good, measured on three in four real page loads.
              </p>
              <p>
                Our headless engineering stack uses React Server Components (RSC) on the Next.js 15 App Router or Shopify
                Hydrogen on Oxygen. By rendering catalog queries, product specifications, and navigational structures on
                the server, no unnecessary JavaScript ships to the shopper&rsquo;s browser.
              </p>
              <p>
                Key technical pillars of our headless architecture include:
              </p>
              <ul style={{ paddingLeft: '20px', marginTop: '12px', display: 'grid', gap: '8px' }}>
                <li><strong>Incremental Static Regeneration (ISR):</strong> Product detail pages (PDPs) and collection pages generate statically at build time and revalidate in the background when catalog changes occur via webhooks.</li>
                <li><strong>Edge Cache Invalidation:</strong> CDN edge nodes cache pre-rendered HTML, so most shopper requests never wait on the commerce backend, and a webhook purges a product&rsquo;s pages when its price or stock changes.</li>
                <li><strong>Unified GraphQL Storefront Layer:</strong> A centralized GraphQL data layer aggregates product data from Shopify, editorial content from Sanity or Contentful, and customer reviews from Yotpo into a single efficient query.</li>
                <li><strong>SEO for headless storefronts:</strong> Every page renders on the server. Metadata, structured data, canonical tags and 301 redirects are rebuilt on purpose, because a decoupled front end inherits none of them from a theme.</li>
                <li><strong>Hosted Checkout Isolation:</strong> Checkout hands off to Shopify or BigCommerce hosted checkout, which keeps Shop Pay, Apple Pay and Google Pay. Shopify states it is certified Level 1 PCI DSS compliant, and BigCommerce states it holds Level 1 PCI DSS Attestations of Compliance, so card entry stays out of the storefront code.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <section className="pp-sec" id="headless-roi-calculator">
          <div className="pp-wrap">
            <EcommerceRoiCalculator
              source="us_headless_commerce_page"
              defaultPlatform="magento"
              defaultTarget="headless"
            />
          </div>
        </section>

        {/* Comparison */}

        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// how it compares</p>
            <h2 style={{ marginTop: '10px' }}>Headless commerce vs traditional commerce vs composable</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '60ch' }}>The right level of decoupling depends on your goals. Here is how a traditional storefront compares with two headless commerce solutions.</p>
            <div style={{ marginTop: '28px', overflowX: 'auto' }}>
              <table className="pp-table">
                <thead><tr><th>Approach</th><th>Architecture</th><th>Performance</th><th>Flexibility</th><th>Best fit</th></tr></thead>
                <tbody>{COMPARE.map((r) => (<tr key={r.name} className={r.me ? 'me' : ''}><td className="name">{r.name}</td><td>{r.model}</td><td>{r.perf}</td><td>{r.flex}</td><td>{r.fit}</td></tr>))}</tbody>
              </table>
            </div>
            <p style={{ marginTop: '20px', fontSize: '15px', color: 'var(--pp-body)', maxWidth: '70ch' }}>
              Two deeper comparisons:{' '}
              <Link href="/comparisons/headless-commerce-vs-monolithic" style={LINK_STYLE}>monolithic vs headless commerce</Link> and{' '}
              <Link href="/comparisons/shopify-plus-vs-custom-headless-nextjs" style={LINK_STYLE}>Shopify Plus vs custom headless Next.js</Link>.
            </p>
          </div>
        </section>

        {/* Process */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// how we work</p>
            <h2 style={{ marginTop: '10px' }}>From scope to launch in 8 to 14 weeks</h2>
            <ul className="pp-bento n4" style={{ marginTop: '36px', gridTemplateColumns: 'repeat(4,1fr)' }}>
              {STEPS.map((s) => (
                <li className="pp-card" key={s.n}>
                  <div style={{ fontFamily: 'var(--pp-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--pp-orange-dark)' }}>{s.n}</div>
                  <h3 style={{ marginTop: '8px' }}>{s.t}</h3><p>{s.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FAQ
          eyebrow="HEADLESS COMMERCE FAQ"
          headline="Questions brands ask about headless and composable commerce."
          lead="If your question is not below, send a short brief and answers usually come back inside 24 hours."
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        <section className="pp-sec tint">
          <div className="pp-wrap">
            <h2 style={{ maxWidth: '22ch' }}>Go headless only when it earns its keep.</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '60ch' }}>
              Tell us your performance goals, your stack, and your roadmap. We will tell you honestly whether headless or
              composable is worth it, and send a fixed proposal before any work starts.
            </p>
            <div style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '13px', background: 'var(--pp-orange)', padding: '14px 24px', fontSize: '15px', fontWeight: 600, color: '#fff', textDecoration: 'none' }}>Talk to the Founder</a>
              <ModalCTAButton label="Get a headless audit" region="us" btnVariant="secondary-light" />
            </div>
            <p style={{ marginTop: '28px', fontSize: '14px', color: 'var(--pp-muted)' }}>
              Related:{' '}
              <Link href="/services/shopify-development" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Shopify development</Link>,{' '}
              <Link href="/bigcommerce-development" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>BigCommerce development</Link>,{' '}
              <Link href="/omnichannel-commerce" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>omnichannel commerce</Link>,{' '}
              <Link href="/blog/how-to-choose-headless-commerce-agency-2026" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>how to choose a headless ecommerce agency</Link>, and our{' '}
              <Link href="/best-ecommerce-platforms" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>ecommerce platform comparison</Link>.{' '}We also publish{' '}
              <Link href="/ai-citation-study" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>original research on what AI search actually cites</Link>.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
