import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import FAQ, { type FAQItem } from '@/components/v2/FAQ';
import HeroInlineForm from '@/components/HeroInlineForm';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MidPageCTA from '@/components/v2/MidPageCTA';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import '@/components/v2/PlatformPage.css';

const CALENDLY = 'https://calendly.com/bhavesh-factoryjet/30min';
const IMG = '/images/us/omnichannel';

// One title and one description, used in all three places (batch 3, 2026-12-04).
const PAGE_TITLE = 'BigCommerce Development Company & Agency, USA | FactoryJet';
const PAGE_DESCRIPTION =
  'BigCommerce development company for US brands: custom themes, B2B Edition, headless Catalyst builds and ERP sync. Builds take 3 to 14 weeks at a fixed price.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website', siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://factoryjet.com/bigcommerce-development',
    images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet, BigCommerce development company for US brands' }],
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION, images: ['https://factoryjet.com/og-default.png'] },
  alternates: {
    canonical: 'https://factoryjet.com/bigcommerce-development',
    languages: {
      'en-US': 'https://factoryjet.com/bigcommerce-development',
      'x-default': 'https://factoryjet.com/bigcommerce-development',
    },
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

const FAQ_CATEGORIES = [
  { key: 'basics', label: 'BigCommerce basics' },
  { key: 'building', label: 'Building & B2B' },
  { key: 'headless', label: 'Headless & API' },
  { key: 'working', label: 'Working together' },
];
const FAQ_ITEMS: FAQItem[] = [
  { category: 'basics', question: 'What is BigCommerce and how is it different from Shopify?', answer: 'BigCommerce is an open-SaaS ecommerce platform: hosted and maintained like Shopify, but with open APIs, a 0% platform fee on embedded payment providers such as Stripe and PayPal, and strong native B2B. Shopify leans into a simpler admin and a larger app store. We help you choose the fit and build on it.' },
  {
    category: 'basics', question: 'BigCommerce vs Shopify: which should you choose?',
    answer: 'BigCommerce vs Shopify usually comes down to your catalog and B2B needs. BigCommerce gives you open APIs, a 0% platform fee on embedded payment providers, and native B2B pricing and price lists, which suits larger catalogs and wholesale. Shopify and Shopify Plus give you a simpler admin and a bigger app store, which suits fast DTC launches. We recommend the fit for your business and build on either. Our Shopify Plus vs BigCommerce comparison sets fees, B2B and APIs side by side.',
    answerContent: (
      <>
        {'BigCommerce vs Shopify usually comes down to your catalog and B2B needs. BigCommerce gives you open APIs, a 0% platform fee on embedded payment providers, and native B2B pricing and price lists, which suits larger catalogs and wholesale. Shopify and Shopify Plus give you a simpler admin and a bigger app store, which suits fast DTC launches. We recommend the fit for your business and build on either. Our '}
        <Link href="/comparisons/shopify-plus-vs-bigcommerce" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Shopify Plus vs BigCommerce comparison</Link>
        {' sets fees, B2B and APIs side by side.'}
      </>
    ),
  },
  {
    category: 'basics', question: 'Shopify Plus or BigCommerce for a B2B distributor with complex pricing?',
    answer: 'For quote-heavy wholesale, BigCommerce is often the better fit. Its B2B features include quotes, company credit, buyer roles and net terms per account. Shopify Plus covers companies, catalogs and net terms, with unlimited catalogs, but quote negotiation usually needs an app or a custom build. Check the plan before you decide: the BigCommerce price page shows price lists on the Performance plan only. Our Shopify Plus vs BigCommerce comparison covers B2B, fees and APIs in detail.',
    answerContent: (
      <>
        {'For quote-heavy wholesale, BigCommerce is often the better fit. Its B2B features include quotes, company credit, buyer roles and net terms per account. Shopify Plus covers companies, catalogs and net terms, with unlimited catalogs, but quote negotiation usually needs an app or a custom build. Check the plan before you decide: the BigCommerce price page shows price lists on the Performance plan only. Our '}
        <Link href="/comparisons/shopify-plus-vs-bigcommerce" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Shopify Plus vs BigCommerce comparison</Link>
        {' covers B2B, fees and APIs in detail.'}
      </>
    ),
  },
  { category: 'basics', question: 'What is BigCommerce development?', answer: 'BigCommerce development is designing, building, customizing, and migrating online stores on BigCommerce: custom themes, B2B Edition, headless front ends, and integrations through the BigCommerce API.' },
  { category: 'basics', question: 'What kind of brands is BigCommerce best for?', answer: 'BigCommerce suits mid-market DTC and B2B brands that want room to customize, no platform fee on embedded payment providers, native B2B, and the option to go headless. We build for both DTC and B2B, often on the same store.' },
  { category: 'basics', question: 'How much does BigCommerce cost?', answer: 'There are two costs: the plan and the build. The BigCommerce pricing plans on its price page on 29 November 2026 were Core at $39, Growth at $105 and Scale at $399 a month, with Performance from $1,499 a month billed annually. For the build, including BigCommerce store design, the BigCommerce ecommerce cost guide gives about $5,000 to $25,000 for a small to medium store, $25,000 to $80,000 or more for a custom or mid-market store, and $80,000 to $250,000 or more for a complex store. FactoryJet sends a fixed price per phase in writing before work starts.' },
  { category: 'building', question: 'Can you build a custom BigCommerce theme?', answer: 'Yes. As a BigCommerce web design company, we build fast, on-brand custom BigCommerce themes from your design, tuned for Core Web Vitals and conversion. If your current theme only needs changes, we quote BigCommerce template customization as a smaller job.' },
  { category: 'building', question: 'Can you set up BigCommerce B2B Edition?', answer: 'Yes. We configure customer groups, price lists, quotes, net terms, and trade portals with B2B Edition so your B2B buyers self-serve on the same store as your DTC shoppers.' },
  {
    category: 'building', question: 'What is the best agency for BigCommerce B2B Edition?',
    answer: 'FactoryJet builds BigCommerce B2B Edition stores for distributors and manufacturers, and puts most of the work into what surrounds B2B Edition: price lists and stock synced from the ERP, search across a large catalog, product data and punchout. You see a working draft on your own products before you sign. Our list of BigCommerce B2B Edition agencies compares FactoryJet with 10 other firms, grouped by the kind of buyer each suits.',
    answerContent: (
      <>
        {'FactoryJet builds '}
        <Link href="/services/bigcommerce-b2b" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>BigCommerce B2B Edition stores</Link>
        {' for distributors and manufacturers, and puts most of the work into what surrounds B2B Edition: price lists and stock synced from the ERP, search across a large catalog, product data and punchout. You see a working draft on your own products before you sign. Our '}
        <Link href="/blog/best-bigcommerce-b2b-agencies-2026" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>list of BigCommerce B2B Edition agencies</Link>
        {' compares FactoryJet with 10 other firms, grouped by the kind of buyer each suits.'}
      </>
    ),
  },
  { category: 'building', question: 'Can you build a multi-storefront or multi-currency BigCommerce store?', answer: 'Yes. We set up multiple storefronts, regions, and currencies from one BigCommerce account, with catalogs and pricing tuned per market.' },
  { category: 'building', question: 'Can you set up dropshipping on BigCommerce?', answer: 'Yes. We connect supplier and dropshipping apps and automate order routing so products ship from your suppliers without manual handoffs.' },
  { category: 'headless', question: 'Are you a BigCommerce Catalyst development agency?', answer: 'Yes. We build headless BigCommerce stores on Catalyst, the storefront framework BigCommerce built on Next.js, or on a custom Next.js front end connected through the BigCommerce API. Headless suits brands that need custom UX or top-tier performance. A headless build takes 8 to 14 weeks.' },
  { category: 'headless', question: 'Can you work with the BigCommerce API and build apps?', answer: 'Yes. We build with the BigCommerce API and developer tooling, including custom apps, storefront customizations, and back-office integrations.' },
  { category: 'headless', question: 'Can you integrate our ERP, PIM, POS, and marketplaces?', answer: 'Yes. We connect ERP, PIM, POS, 3PL, and marketplaces through the BigCommerce API so your systems share one source of product, inventory, and order data.' },
  {
    category: 'headless', question: 'Which headless ecommerce agency is best for a US B2B company with complex integrations?',
    answer: 'Pick a team that can show a live headless store connected to an ERP like yours. FactoryJet builds headless BigCommerce storefronts on Next.js and connects them to ERPs such as NetSuite, Odoo, SAP Business One and ERPNext, and the same team supports the store after launch. A headless build takes 8 to 14 weeks. Our list of headless commerce agencies that build Next.js storefronts compares FactoryJet with 11 other agencies.',
    answerContent: (
      <>
        {'Pick a team that can show a live headless store connected to an ERP like yours. FactoryJet builds headless BigCommerce storefronts on Next.js and connects them to ERPs such as NetSuite, Odoo, SAP Business One and ERPNext, and the same team supports the store after launch. A headless build takes 8 to 14 weeks. Our '}
        <Link href="/blog/best-headless-commerce-agencies-nextjs-2026" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>list of headless commerce agencies that build Next.js storefronts</Link>
        {' compares FactoryJet with 11 other agencies.'}
      </>
    ),
  },
  { category: 'headless', question: 'Is BigCommerce good for developers?', answer: 'Yes. BigCommerce is API-first with strong developer documentation and tooling, which makes custom storefronts, apps, and integrations straightforward for an experienced team.' },
  { category: 'working', question: 'Can you migrate us to BigCommerce from Magento or WooCommerce?', answer: 'Yes. We migrate products, customers, orders, and content with 301 redirects and a cutover plan that protects your rankings and uptime.' },
  { category: 'working', question: 'How long does a BigCommerce build take?', answer: 'A custom BigCommerce store takes 3 to 5 weeks. A B2B Edition build or a migration takes 5 to 8 weeks, and a headless build or full replatform takes 8 to 14 weeks. Each extra system to connect, such as an ERP, a PIM or a punchout connector, adds time. You get the timeline and a fixed price per phase in writing after a short scoping call.' },
  { category: 'working', question: 'Do we own the BigCommerce store you build?', answer: 'Yes. You own and operate everything we build. We design, build, implement, and hand it over, and we stay on call to support and scale it. We never run your store for you.' },
  { category: 'working', question: 'Can we hire a dedicated BigCommerce developer?', answer: 'Yes. When you hire BigCommerce developer capacity through FactoryJet, you get a full team: a designer, a developer and a QA engineer. Book them for a fixed-scope build, or keep them on a retainer for ongoing feature work. The same BigCommerce experts who built the store support it after launch, so nobody has to learn your store from scratch. Each piece of work is quoted and approved before it starts, and the code is yours from launch day.' },
  { category: 'working', question: 'Do you work with US BigCommerce brands?', answer: 'Yes, most of the brands we work with are US-based, across DTC and B2B, with a decade-plus of commerce builds behind us.' },
  { category: 'working', question: 'How does BigCommerce handle high-traffic flash sales and Cyber 5 spikes?', answer: 'BigCommerce operates on Google Cloud Platform with multi-tenant autoscaling infrastructure and Akamai CDN edge caching. The platform effortlessly handles thousands of checkout requests per second without throttling, maintaining sub-second response times during peak holiday spikes.' },
  { category: 'building', question: 'Can BigCommerce handle custom product options and complex rules?', answer: 'Yes. BigCommerce supports 600 SKUs per product and 250 option values natively. We build custom swatch selectors, rule-based pricing updates, and file upload fields for personalized goods.' },
  { category: 'headless', question: 'How do you handle checkout when running headless BigCommerce?', answer: 'We connect the headless Next.js frontend to BigCommerce Hosted Checkout via GraphQL mutations. Shoppers complete checkout within a secure PCI Level 1 compliant environment while customer data syncs back to your CRM.' },
];
// Freshness signal. Benchmark: 56% of AI-Overview-cited pages carry it.
// Keep honest: bump when the page's content actually changes.
const PAGE_MODIFIED = '2026-12-04';
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://factoryjet.com/bigcommerce-development#webpage',
  url: 'https://factoryjet.com/bigcommerce-development',
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const FAQ_SCHEMA = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ_ITEMS.map((i) => ({ '@type': 'Question', name: i.question, acceptedAnswer: { '@type': 'Answer', text: i.answer } })) };
const SERVICE_SCHEMA = {
  '@context': 'https://schema.org', '@type': 'Service', serviceType: 'BigCommerce development',
  name: 'BigCommerce development and migration',
  description: 'BigCommerce development agency. We design, build, customize, and migrate BigCommerce stores: custom themes, B2B Edition, headless BigCommerce, multi-storefront, and API integrations, for US DTC and B2B brands.',
  provider: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
  areaServed: { '@type': 'Country', name: 'United States' }, audience: { '@type': 'BusinessAudience', name: 'DTC and B2B brands on BigCommerce' },
};
const HOWTO_SCHEMA = {
  '@context': 'https://schema.org', '@type': 'HowTo', name: 'How FactoryJet builds a BigCommerce store',
  description: 'Our process for designing, building, and migrating a BigCommerce store for US DTC and B2B brands.',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Scope', text: 'We map your catalog, B2B rules, and integrations, then recommend the BigCommerce setup and write a fixed proposal.' },
    { '@type': 'HowToStep', position: 2, name: 'Design and build', text: 'We design and build a custom BigCommerce theme and configure B2B Edition, checkout, and apps.' },
    { '@type': 'HowToStep', position: 3, name: 'Integrate', text: 'We connect ERP, PIM, POS, 3PL, and marketplaces through the BigCommerce API.' },
    { '@type': 'HowToStep', position: 4, name: 'Migrate and launch', text: 'We migrate data with 301 redirects, test on staging, and run a clean cutover that protects SEO.' },
    { '@type': 'HowToStep', position: 5, name: 'Own and scale', text: 'You own and operate the store; we support and scale it as you grow.' },
  ],
};
const ORG_SCHEMA = { '@context': 'https://schema.org', '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' };
/** Single source of truth for the breadcrumb trail. Feeds BOTH the visible
 *  <Breadcrumbs> component and the BreadcrumbList JSON-LD below, so the two
 *  can never drift into showing a different path than the schema claims. */
const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: 'https://factoryjet.com' },
  { name: 'BigCommerce Development', url: 'https://factoryjet.com/bigcommerce-development' },
];

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: BREADCRUMB_ITEMS.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
};

// FactoryJet delivery record (confirmed claims, batch 3 brief, 4 Dec 2026). Replaced
// word-only "stats" (Open SaaS, B2B Edition, Headless-ready) on 2026-12-04.
const STATS = [
  { b: '500+', s: 'projects delivered since 2014' },
  { b: '97%', s: 'delivered on time or early' },
  { b: '4.9', s: 'average client rating' },
  { b: '5-8 wks', s: 'B2B Edition build or migration' },
];

/* Hero card (2026-12-04): a BigCommerce store drawn as layers, with build times on one
   14-week scale. Layer names come from this page's capabilities; build times are the
   confirmed ranges (3-5, 5-8, 8-14 weeks), also stated in the FAQ below. */
const BC_STACK = [
  { t: 'Storefront', d: 'Stencil theme or Catalyst headless' },
  { t: 'B2B Edition', d: 'company accounts, price lists, quotes' },
  { t: 'Multi-storefront', d: 'brands and channels, one admin' },
  { t: 'ERP and 3PL sync', d: 'NetSuite, SAP, Akeneo, ShipBob' },
] as const;
const BC_TIMELINES = [
  { t: 'Custom BigCommerce store', w: '3-5 weeks', from: 3, to: 5 },
  { t: 'B2B Edition build or migration', w: '5-8 weeks', from: 5, to: 8 },
  { t: 'Headless build or full replatform', w: '8-14 weeks', from: 8, to: 14 },
] as const;
const SOURCED = [
  { v: '$34B', d: 'in merchant GMV across BigCommerce stores in 2024, up about 18% year over year.', src: 'BigCommerce / Statista', href: 'https://www.statista.com/topics/13154/bigcommerce/' },
  { v: '~2×', d: 'BigCommerce B2B merchants grew about twice as fast as the broader B2B ecommerce market (12.6% vs 6.7% CAGR, 2022 to 2024).', src: 'BigCommerce', href: 'https://www.statista.com/topics/13154/bigcommerce/' },
  { v: '+26%', d: 'Cyber Week 2024 GMV growth for brands on BigCommerce, outperforming global benchmarks.', src: 'BigCommerce, 2024', href: 'https://investors.bigcommerce.com/news-releases/news-release-details/brands-and-retailers-bigcommerce-outperform-global-benchmarks-26' },
];
const BENEFITS = [
  { t: 'Open APIs, no fee on embedded payments', d: 'Full control over your data with open APIs, a 0% platform fee on embedded payment providers such as Stripe and PayPal, and a published pricing page.' },
  { t: 'Native B2B Edition architecture', d: 'Enterprise wholesale features out of the box: customer group pricing, custom quote generation, invoice net terms, and corporate account management.' },
  { t: 'Composable headless commerce', d: 'Decouple your presentation layer with BigCommerce GraphQL Storefront APIs and Next.js for sub-second performance across multi-regional storefronts.' },
  { t: 'Multi-Storefront (MSF) control', d: 'Manage multiple localized storefronts, languages, B2B wholesale portals, and DTC brands from a single consolidated administration dashboard.' },
  { t: 'Zero server maintenance overhead', d: 'Enterprise PCI DSS Level 1 certified SaaS infrastructure with 99.99% uptime, automated security updates, and global CDN caching.' },
  { t: 'Complex catalog scalability', d: 'Native support for up to 600 SKUs per product, 250 product attributes, and massive inventories with automated PIM synchronization.' },
  { t: 'Real-time ERP and CRM integration', d: 'Direct two-way syncing with NetSuite, SAP, Acumatica, Dynamics 365 and Salesforce, plus a HubSpot BigCommerce integration for contacts and orders.' },
  { t: 'Enterprise checkout customization', d: 'Optimized single-page checkout, custom field injection, automated tax calculation via Avalara, and localized shipping rules.' },
];
const CAPABILITIES = [
  { t: 'BigCommerce design services and custom themes', d: 'Custom BigCommerce design from your own Figma files, built as a Stencil theme (Stencil BigCommerce themes use Handlebars templates) with zero template bloat. Our BigCommerce website designers handle BigCommerce storefront design for new builds, and BigCommerce theme customization when your current theme only needs changes.' },
  { t: 'B2B Edition Portal Configuration', d: 'Setup corporate account hierarchies, buyer purchasing roles, automated quoting, tier-based price lists, and requisition lists.' },
  { t: 'Headless BigCommerce and Catalyst storefronts', d: 'BigCommerce Catalyst is the headless storefront framework BigCommerce built on Next.js. We build on Catalyst or a custom Next.js front end, with the GraphQL APIs and Vercel edge deployment, for fast Core Web Vitals.' },
  { t: 'BigCommerce ERP, PIM and 3PL integration', d: 'Production middleware connecting BigCommerce to NetSuite, SAP, Salsify, Akeneo, ShipBob, and custom legacy back-office systems, so stock and BigCommerce fulfillment data stay in step.' },
  { t: 'BigCommerce multi-storefront deployment', d: 'One BigCommerce multi store account can run localized storefronts, sub-brands and wholesale channels, each with its own currency and product catalog.' },
  { t: 'BigCommerce migration services', d: 'Zero-downtime migration from Magento 1/2, Shopify Plus, WooCommerce, and Salesforce Commerce Cloud with strict 301 SEO redirects.' },
  { t: 'Custom BigCommerce apps development', d: 'Private and public apps built on the BigCommerce REST APIs and BigCommerce webhooks, which tell your other systems the moment an order or product changes.' },
  { t: 'Conversion Rate & Speed Optimization', d: 'Core Web Vitals auditing, JavaScript refactoring, image optimization, and checkout conversion tuning to maximize merchant revenue.' },
];

const ENTERPRISE_PILLARS = [
  { t: 'BigCommerce NetSuite integration and ERP sync', d: 'We build connectors linking BigCommerce to NetSuite, SAP, Acumatica, and Microsoft Dynamics 365. Automated webhooks synchronize stock levels across multiple fulfillment centers. Orders route automatically and tracking statuses update without manual data entry.' },
  { t: 'Corporate B2B Account Hierarchies', d: 'Enable self-service purchasing for enterprise wholesale buyers. With BigCommerce B2B Edition, companies assign authorized purchasing agents. You can set spending limits, review employee purchase orders, and offer negotiated price tiers inside the portal.' },
  { t: 'Multi-Storefront (MSF) Localization', d: 'Expand into global markets with ease. BigCommerce MSF lets merchants launch a distinct localized storefront for each country they sell in. You control regional pricing, local inventory buffers, and marketing assets from one central admin.' },
  { t: 'Composable Architecture & GraphQL APIs', d: 'Deploy BigCommerce as an agile headless engine paired with Next.js. We query the GraphQL Storefront API to achieve sub-second page loads and fast client-side filters. This gives buyers an instant, app-like shopping experience.' },
  { t: 'PIM Integration for Complex Catalogs', d: 'Catalogs with thousands of SKUs require structured product management. We integrate specialized PIM software like Akeneo, Salsify, and Pimcore. Product attributes and digital assets sync reliably to your storefront and marketplaces.' },
  { t: 'Tax, Fraud & Compliance Automation', d: 'Stay compliant across domestic and international tax zones. We integrate Avalara AvaTax, Vertex, and Signifyd. The system calculates sales tax in real time, handles customs duties, and flags high-risk orders during traffic spikes.' },
  { t: 'Subscription & Recurring Revenue Engines', d: 'Turn one-time shoppers into repeat subscribers. We build subscription workflows using Recharge or native BigCommerce recurring billing tools. Customers can pause, skip, or modify deliveries through a self-service account portal.' },
  { t: 'BigCommerce Amazon integration and marketplaces', d: 'Unify sales across all digital channels. We automate product catalog feeds to Amazon, Walmart Marketplace, eBay, and Google Shopping. Orders flow back into BigCommerce so your warehouse packs from a single consolidated queue.' },
];

const MIGRATION_WORKFLOW = [
  { n: '01', t: 'Data Architecture Audit', d: 'We analyze your legacy database schema, product variants, customer histories, B2B price lists, and URL taxonomies to construct a zero-data-loss mapping blueprint.' },
  { n: '02', t: 'Customer & Order Data Migration', d: 'Historical orders, transaction records, customer accounts, and secure password mapping protocols are executed with complete relational integrity.' },
  { n: '03', t: 'Theme & UX Engineering', d: 'Custom BigCommerce Stencil or headless Next.js frontend is engineered, tested against strict accessibility standards, and tuned for sub-second Core Web Vitals.' },
  { n: '04', t: 'Third-Party API & ERP Integration', d: 'Middleware connectors are configured and stress-tested against ERP, PIM, payment gateways, CRM, and fulfillment webhooks to ensure synchronous data flow.' },
  { n: '05', t: '301 Redirect Mapping & SEO Guardrails', d: 'Every legacy URL is mapped one-to-one to its new destination. Canonical tags, structured data schema, and XML sitemaps are verified to preserve Google rankings.' },
  { n: '06', t: 'Zero-Downtime DNS Cutover & Support', d: 'Cutover is executed during low-traffic windows with active DNS monitoring, automated synthetic testing, and 24/7 hypercare support post-launch.' },
];

const USECASES = [
  { t: 'Mid-market DTC brands', img: 'retail-dtc.webp', alt: 'A boutique shop assistant handing a wrapped parcel to a customer beside a point-of-sale tablet', d: 'Fast, custom storefronts that scale with your growing catalog. Orders through embedded payment providers carry no BigCommerce platform fee, and open APIs are ready for future integrations.' },
  { t: 'BigCommerce B2B agency work for distributors', img: 'wholesale-dtc.webp', alt: 'A warehouse team taping and packing cardboard boxes at long tables', d: 'B2B Edition features price lists, customer groups, quotes, and net terms. Trade buyers self-serve on the same platform as your retail store.', more: 'For a distributor with 20,000+ SKUs, most of the work is ERP price sync, search across the catalog and punchout. See ', moreLink: { href: '/services/bigcommerce-b2b', label: 'BigCommerce B2B Edition for distributors' } },
  { t: 'Multi-storefront & international', img: 'multi-location.webp', alt: 'A man at a desk looking up at a wall of dashboard screens', d: 'Run several storefronts, regions, and currencies from one account. Catalogs and pricing adapt per target market.' },
  { t: 'Headless & developer-led', img: 'marketplace.webp', alt: 'Hands typing on a laptop that shows an orders dashboard with charts', d: 'A BigCommerce headless build uses the platform as the commerce engine behind a custom frontend. Open APIs and modern developer tooling handle catalog and order processing.' },
];
const COMPARE = [
  { name: 'BigCommerce', model: 'Open SaaS, 0% fee on embedded payments', b2b: 'B2B Edition', headless: 'Strong, API-first', best: 'Mid-market DTC + B2B', me: true },
  { name: 'Shopify Plus', model: 'SaaS', b2b: 'B2B on Plus', headless: 'Hydrogen / API', best: 'Fast DTC + B2B', me: false },
  { name: 'Adobe Commerce', model: 'Self-hosted / PaaS', b2b: 'Deep native B2B', headless: 'PWA Studio / API', best: 'Large, complex catalogs', me: false },
  { name: 'WooCommerce', model: 'Self-hosted (WordPress)', b2b: 'Via plugins', headless: 'REST API', best: 'Full control, small to mid', me: false },
];
const STEPS = [
  { n: '01', t: 'Scope', d: 'We map your catalog, B2B rules, and integrations, then recommend the setup and write a fixed proposal.' },
  { n: '02', t: 'Design & build', d: 'A custom BigCommerce theme from our BigCommerce web designers, plus B2B Edition, checkout, and apps configured for your store.' },
  { n: '03', t: 'Integrate', d: 'ERP, PIM, POS, 3PL, and marketplaces connected through the BigCommerce API.' },
  { n: '04', t: 'Migrate & launch', d: 'Data migration with 301 redirects, staging QA, a clean cutover, then you own and run it.' },
  { n: '05', t: 'Own and scale', d: 'You own and operate the store completely; we provide proactive support and optimization as you scale.' },
];

const imgStyle = { width: '100%', height: 'auto', objectFit: 'cover' as const, borderRadius: '18px', border: '1px solid var(--pp-line)', display: 'block' };

export default function BigCommerceDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script id="bc-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script id="bc-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script id="bc-howto-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script id="bc-org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />
      <script id="bc-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <SiteHeader navLinks={[]} cta={{ label: 'Talk to the Founder', modal: true, region: 'us' }} />

      <main className="platpage">
        <Breadcrumbs items={BREADCRUMB_ITEMS} />
        {/* Hero */}
        <section className="pp-dotgrid">
          <div className="pp-wrap" style={{ paddingTop: 'clamp(44px,6vh,84px)', paddingBottom: 'clamp(44px,6vh,84px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 'clamp(32px,5vw,56px)', alignItems: 'center' }} className="pp-herogrid">
              <div>
                <p className="pp-eyebrow">Custom themes · B2B Edition · Catalyst · ERP sync</p>
                <h1 style={{ margin: '14px 0 12px', maxWidth: '20ch' }}>
                  BigCommerce development company for US brands.
                </h1>
                <p className="pp-lead" style={{ maxWidth: '50ch' }}>
                  FactoryJet is a BigCommerce agency for US DTC and B2B brands. We design, build and migrate BigCommerce
                  stores, from custom themes and B2B Edition to multi-storefront and headless builds, and connect them to
                  your ERP. You get a fixed price per phase in writing before work starts, then a store you own and run.
                </p>
                <HeroInlineForm source="us_bigcommerce_hero" region="us" submitLabel="Get a BigCommerce audit" />
              </div>
              <div style={{ borderRadius: '20px', border: '1px solid var(--pp-line)', background: '#fff', padding: 'clamp(20px,2.4vw,28px)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)' }}>
                <p className="pp-mlabel">{'// a bigcommerce store, top to bottom'}</p>
                <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: '6px' }}>
                  {BC_STACK.map((l) => (
                    <li
                      key={l.t}
                      style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap',
                        padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--pp-line)',
                        borderLeft: '3px solid var(--pp-orange)', background: '#fff',
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: '15px', color: 'var(--pp-ink)' }}>{l.t}</span>
                      <span style={{ fontFamily: 'var(--pp-mono)', fontSize: '11.5px', color: 'var(--pp-muted)' }}>{l.d}</span>
                    </li>
                  ))}
                </ol>
                <p className="pp-mlabel" style={{ marginTop: '18px' }}>{'// build time, fixed price per phase'}</p>
                <ul style={{ listStyle: 'none', margin: '4px 0 0', padding: 0 }}>
                  {BC_TIMELINES.map((row) => (
                    <li key={row.t} style={{ padding: '10px 0 2px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--pp-ink)' }}>{row.t}</span>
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
        <section className="pp-sec tint" style={{ paddingTop: 'clamp(32px,4vh,52px)', paddingBottom: 'clamp(32px,4vh,52px)' }}>
          <div className="pp-wrap">
            <ul className="pp-stats">{STATS.map((s) => (<li className="pp-stat" key={s.b}><b>{s.b}</b><span>{s.s}</span></li>))}</ul>
            <p className="pp-mlabel" style={{ marginTop: '18px' }}>{'// FactoryJet delivery record, all platforms'}</p>
          </div>
        </section>

        {/* What is */}
        <section className="pp-sec">
          <div className="pp-wrap pp-narrow">
            <p className="pp-mlabel">// the basics</p>
            <h2 style={{ marginTop: '10px' }}>What is BigCommerce development?</h2>
            <div style={{ marginTop: '18px', display: 'grid', gap: '16px' }} className="pp-lead">
              <p>
                BigCommerce development, also called BigCommerce website development, means engineering an online store on an open-SaaS platform. You get a fully hosted engine paired with open APIs. Themes, checkout flows, B2B logic, and integrations remain completely customizable. You can also run the storefront headless on modern web frameworks.
              </p>
              <p>
                Mid-market brands choose BigCommerce for flexibility. Orders through embedded payment providers such as Stripe and PayPal carry a 0% platform fee. Its APIs link directly into modern back-office software. B2B Edition provides custom trade pricing and buyer portals natively. You can manage several storefronts and currencies from a single dashboard.
              </p>
              <p>
                Our BigCommerce web development work covers DTC and B2B operations. We configure B2B Edition for wholesale ordering. We connect ERPs and warehouse management systems via webhooks. We also migrate legacy stores from Magento or WooCommerce without losing search rankings.
              </p>
            </div>
          </div>
        </section>

        {/* Sourced stats */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// why brands pick BigCommerce</p>
            <h2 style={{ marginTop: '10px' }}>A platform built for scale</h2>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {SOURCED.map((s) => (
                <li className="pp-card" key={s.v}>
                  <div style={{ fontFamily: 'var(--pp-display)', fontWeight: 800, fontSize: '32px', lineHeight: 1, color: 'var(--pp-orange-dark)', letterSpacing: '-0.03em' }}>{s.v}</div>
                  <p style={{ marginTop: '10px' }}>{s.d}</p>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ marginTop: '12px', display: 'inline-block', fontFamily: 'var(--pp-mono)', fontSize: '11px', color: 'var(--pp-muted)', textDecoration: 'underline' }}>Source: {s.src}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Benefits */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// why it pays off</p>
            <h2 style={{ marginTop: '10px' }}>Why build on BigCommerce</h2>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {BENEFITS.map((b) => (
                <li className="pp-card" key={b.t}>
                  <h3>{b.t}</h3><p>{b.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Capabilities */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// what we build</p>
            <h2 style={{ marginTop: '10px' }}>BigCommerce development services, end to end</h2>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {CAPABILITIES.map((c) => (
                <li className="pp-card" key={c.t}>
                  <h3 style={{ color: 'var(--pp-orange-dark)' }}>{c.t}</h3><p>{c.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Enterprise Architecture Pillars */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// integrations</p>
            <h2 style={{ marginTop: '10px' }}>BigCommerce integrations: ERP, 3PL, PIM and marketplaces</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '64ch' }}>
              The BigCommerce integrations we build fall into the eight groups below. A BigCommerce 3PL integration, for
              example, sends each paid order to a warehouse such as ShipBob and writes the tracking number back to the
              order. For every ERP we connect, see{' '}
              <Link href="/services/ecommerce-erp-integration" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>BigCommerce ERP integration</Link>{' '}
              on our ecommerce ERP integration page.
            </p>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {ENTERPRISE_PILLARS.map((p) => (
                <li className="pp-card" key={p.t}>
                  <h3 style={{ color: 'var(--pp-ink)' }}>{p.t}</h3>
                  <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: 1.6 }}>{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Use cases with imagery */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// who we build for</p>
            <h2 style={{ marginTop: '10px' }}>BigCommerce B2B ecommerce, DTC and headless: who we build for</h2>
            <div style={{ marginTop: '34px', display: 'grid', gap: 'clamp(28px,4vw,44px)' }}>
              {USECASES.map((u, i) => (
                <div key={u.t} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(24px,4vw,44px)', alignItems: 'center' }} className="pp-herogrid">
                  <div style={{ order: i % 2 === 1 ? 2 : 1 }}>
                    <h3 style={{ fontSize: '21px' }}>{u.t}</h3>
                    <p className="pp-lead" style={{ marginTop: '10px', fontSize: '16px' }}>{u.d}</p>
                    {'more' in u && u.more && u.moreLink && (
                      <p className="pp-lead" style={{ marginTop: '10px', fontSize: '16px' }}>
                        {u.more}
                        <Link href={u.moreLink.href} style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>{u.moreLink.label}</Link>.
                      </p>
                    )}
                  </div>
                  <div style={{ order: i % 2 === 1 ? 1 : 2 }}>
                    <Image src={`${IMG}/${u.img}`} alt={u.alt} width={1448} height={1086} sizes="(max-width:760px) 100vw, 50vw" style={imgStyle} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// platforms</p>
            <h2 style={{ marginTop: '10px' }}>BigCommerce vs Shopify Plus, Adobe Commerce and WooCommerce</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '64ch' }}>
              The table puts WooCommerce vs BigCommerce and BigCommerce vs Magento (Adobe Commerce) side by side on model,
              B2B and headless. For Shopify vs BigCommerce in depth, read our{' '}
              <Link href="/comparisons/shopify-plus-vs-bigcommerce" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Shopify Plus vs BigCommerce comparison</Link>{' '}
              and our note on the{' '}
              <Link href="/blog/bigcommerce-vs-shopify-2026-fee-change" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>June 2026 BigCommerce fee change</Link>.
              For more BigCommerce alternatives, see our{' '}
              <Link href="/best-ecommerce-platforms" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>ecommerce platform comparison</Link>.
            </p>
            <div style={{ marginTop: '28px', overflowX: 'auto' }}>
              <table className="pp-table">
                <thead><tr><th>Platform</th><th>Model</th><th>Native B2B</th><th>Headless</th><th>Best for</th></tr></thead>
                <tbody>{COMPARE.map((r) => (<tr key={r.name} className={r.me ? 'me' : ''}><td className="name">{r.name}</td><td>{r.model}</td><td>{r.b2b}</td><td>{r.headless}</td><td>{r.best}</td></tr>))}</tbody>
              </table>
            </div>
          </div>
        </section>

        <MidPageCTA
          headline={'Building or fixing a BigCommerce store?'}
          sub={'Tell us what you sell and what is not working. We will tell you whether BigCommerce is still the right home for it.'}
          label={'Talk about your BigCommerce store'}
        />

        {/* Process */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// how we work</p>
            <h2 style={{ marginTop: '10px' }}>From scope to a store you own</h2>
            <ol className="pp-bento" style={{ marginTop: '36px', gridTemplateColumns: 'repeat(5,1fr)' }}>
              {STEPS.map((s) => (
                <li className="pp-card" key={s.n}>
                  <div style={{ fontFamily: 'var(--pp-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--pp-orange-dark)' }}>{s.n}</div>
                  <h3 style={{ marginTop: '8px' }}>{s.t}</h3><p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Migration Safeguards */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// migration protocols</p>
            <h2 style={{ marginTop: '10px' }}>Zero-downtime BigCommerce migration safeguards</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '64ch' }}>
              A Magento to BigCommerce migration and a Shopify to BigCommerce migration follow the same six stages below.
              BigCommerce SEO is protected in stage 05, where every old URL gets a 301 redirect. For the reverse move, our{' '}
              <Link href="/replatforming/bigcommerce-to-shopify-plus" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>BigCommerce to Shopify migration</Link>{' '}
              page covers that move.
            </p>
            <ol className="pp-bento" style={{ marginTop: '36px', gridTemplateColumns: 'repeat(3,1fr)' }}>
              {MIGRATION_WORKFLOW.map((m) => (
                <li className="pp-card" key={m.n}>
                  <div style={{ fontFamily: 'var(--pp-mono)', fontSize: '12px', fontWeight: 700, color: 'var(--pp-orange-dark)' }}>{m.n}</div>
                  <h3 style={{ marginTop: '8px', color: 'var(--pp-ink)' }}>{m.t}</h3>
                  <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: 1.6 }}>{m.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Founder band */}
        <section className="pp-sec tint">
          <div className="pp-wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(24px,4vw,44px)', alignItems: 'center' }}>
            <div>
              <p className="pp-mlabel">// founder-led</p>
              <h2 style={{ marginTop: '10px', fontSize: 'clamp(24px,2.6vw,32px)' }}>Built with you, owned by you</h2>
              <p className="pp-lead" style={{ marginTop: '12px' }}>
                You work directly with the founder and a small senior team of BigCommerce web developers and designers.
                We design and build your BigCommerce store, then hand it over. You own and run it, with us on call to support and scale.
              </p>
            </div>
            <Image src={`${IMG}/founder-advisory.webp`} alt="A small team reviewing an online storefront together around a laptop" width={1448} height={1086} sizes="(max-width:760px) 100vw, 50vw" style={imgStyle} />
          </div>
        </section>

        {/* Testimonials */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// what clients say</p>
            <h2 style={{ marginTop: '10px' }}>Real founders, real builds</h2>
            <div style={{ marginTop: '34px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="pp-bento">
              <figure style={{ border: '1px solid var(--pp-line)', borderRadius: '18px', background: '#fff', padding: '26px', display: 'flex', flexDirection: 'column', margin: 0 }}>
                <blockquote style={{ fontFamily: 'var(--pp-display)', fontWeight: 600, fontSize: '18px', lineHeight: 1.5, color: 'var(--pp-ink)', margin: '14px 0 20px', letterSpacing: '-0.01em' }}>
                  “We were live in 6 days, I genuinely did not believe that was possible. The design is stunning, the WhatsApp integration brings in inquiries every day, and the site has stayed lightning fast.”
                </blockquote>
                <figcaption style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: 'auto' }}>
                  <Image src="/images/testimonials/ricky-belle-maison-160.webp" alt="Ricky B., Founder of Belle Maison" width={48} height={48} style={{ borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--pp-line)' }} />
                  <span><b style={{ fontFamily: 'var(--pp-display)', fontSize: '15px', color: 'var(--pp-ink)', display: 'block' }}>Ricky B.</b><span style={{ fontSize: '13px', color: 'var(--pp-muted)' }}>Founder, Belle Maison</span></span>
                </figcaption>
              </figure>
              <figure style={{ border: '1px solid var(--pp-line)', borderRadius: '18px', background: '#fff', padding: '26px', display: 'flex', flexDirection: 'column', margin: 0 }}>
                <blockquote style={{ fontFamily: 'var(--pp-display)', fontWeight: 600, fontSize: '18px', lineHeight: 1.5, color: 'var(--pp-ink)', margin: '14px 0 20px', letterSpacing: '-0.01em' }}>
                  “In our business, clients size you up before they ever call. FactoryJet built us a website that finally looks as solid as the work we deliver, and we are getting real project inquiries through it.”
                </blockquote>
                <figcaption style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: 'auto' }}>
                  <Image src="/images/testimonials/vishal-impulse-branding-160.webp" alt="Vishal K., Director of Impulse Branding" width={48} height={48} style={{ borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--pp-line)' }} />
                  <span><b style={{ fontFamily: 'var(--pp-display)', fontSize: '15px', color: 'var(--pp-ink)', display: 'block' }}>Vishal K.</b><span style={{ fontSize: '13px', color: 'var(--pp-muted)' }}>Director, Impulse Branding</span></span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <FAQ
          eyebrow="BIGCOMMERCE DEVELOPMENT FAQ"
          headline="Questions before you build."
          lead="If your question is not below, send a short brief and answers usually come back inside 24 hours."
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        {/* CTA two-column */}
        <section className="pp-sec tint" id="final-cta">
          <div className="pp-wrap" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 'clamp(28px,4vw,44px)', alignItems: 'center' }}>
            <div>
              <p className="pp-mlabel" style={{ color: 'var(--pp-orange-dark)' }}>// before you commit</p>
              <h2 style={{ marginTop: '12px', maxWidth: '18ch' }}>Build BigCommerce the right way.</h2>
              <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '52ch' }}>
                Tell us what you sell and where you are today. As a BigCommerce development agency, we scope your build or
                migration and send a fixed price per phase in writing before any work starts.
              </p>
              <div style={{ marginTop: '26px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '13px', background: 'var(--pp-orange)', padding: '14px 24px', fontSize: '15px', fontWeight: 600, color: '#fff', textDecoration: 'none' }}>Talk to the Founder</a>
                <ModalCTAButton label="Get a BigCommerce audit" region="us" btnVariant="secondary-light" />
              </div>
              <div style={{ marginTop: '26px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span aria-hidden="true" style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#F05A28', color: '#fff', fontFamily: 'var(--pp-display)', fontWeight: 800, fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>B</span>
                <span><b style={{ fontFamily: 'var(--pp-display)', fontSize: '14px', color: 'var(--pp-ink)', display: 'block' }}>Bhavesh, Founder of FactoryJet</b><span style={{ fontSize: '12px', color: 'var(--pp-muted)' }}>You work with me directly. No handoffs.</span></span>
              </div>
            </div>
            <div style={{ background: '#fff', border: '1px solid var(--pp-line)', borderRadius: '18px', padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <Image src="/images/testimonials/ricky-belle-maison-160.webp" alt="Ricky B., Belle Maison" width={46} height={46} style={{ borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--pp-line)' }} />
                <span><b style={{ fontFamily: 'var(--pp-display)', fontSize: '14px', color: 'var(--pp-ink)', display: 'block' }}>Ricky B.</b><span style={{ fontSize: '12px', color: 'var(--pp-muted)' }}>Belle Maison</span></span>
              </div>
              <blockquote style={{ fontSize: '14px', lineHeight: 1.55, color: 'var(--pp-body)', borderLeft: '2px solid var(--pp-orange)', paddingLeft: '12px', margin: '0 0 16px' }}>
                “We were live in 6 days, I genuinely did not believe that was possible. The design is stunning, the WhatsApp integration brings in inquiries every day, and the site has stayed lightning fast.”
              </blockquote>
            </div>
          </div>
          <div className="pp-wrap" style={{ marginTop: '28px' }}>
            <p style={{ fontSize: '14px', color: 'var(--pp-muted)' }}>
              Related:{' '}
              <Link href="/headless-commerce" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>headless commerce development company</Link>,{' '}
              <Link href="/b2b-ecommerce" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>B2B e-commerce</Link>,{' '}
              <Link href="/blog/best-bigcommerce-agencies-2026" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>FactoryJet and 12 other BigCommerce agencies compared</Link>,{' '}
              <Link href="/omnichannel-commerce" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>omnichannel commerce</Link>, and{' '}
              <Link href="/services/ecommerce-development" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>e-commerce development</Link>.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
