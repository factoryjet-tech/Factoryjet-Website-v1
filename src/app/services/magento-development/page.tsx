import type { Metadata } from 'next';
import Link from 'next/link';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import { magentoDevelopmentAlternates } from '@/data/hreflangMap';

import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import Hero from '@/components/v2/Hero';
import HeroInlineForm from '@/components/HeroInlineForm';
import LogoBar from '@/components/v2/LogoBar';
import BigThreeTrustBlock from '@/components/v2/BigThreeTrustBlock';
import ServiceExplanation from '@/components/v2/ServiceExplanation';
import StrategicDarkSection from '@/components/v2/StrategicDarkSection';
import IndustriesGrid from '@/components/v2/IndustriesGrid';
import ServiceJourneyRow, { type ServiceJourneyStage } from '@/components/v2/ServiceJourneyRow';
import BoringStatsRow from '@/components/v2/BoringStatsRow';
import ComparisonTable, { CompareIcon } from '@/components/v2/ComparisonTable';
import PricingTiers from '@/components/v2/PricingTiers';
import TestimonialsSection from '@/components/v2/TestimonialsSection';
import FAQ from '@/components/v2/FAQ';
import FinalCTA from '@/components/v2/FinalCTA';

/* ----------------------------------------------------------------------------─
   SEO / Metadata (keyword + buyer-question pass 2026-12-04)
   Main:      "magento development company" + GSC "magento development company usa"
   Also:      Magento 2 migration service cluster (assigned to this URL),
              "magento module development company" (GSC), Magento integration,
              Magento ERP, support and upgrades.
   Elsewhere: Magento to Shopify terms -> /replatforming/magento-to-shopify;
              "bigcommerce vs magento" -> /bigcommerce-development;
              "magento erp integration" -> /services/erp-ai-agents.
--------------------------------------------------------------------------─-- */

const PAGE_TITLE = 'Magento Development Company USA, Adobe Commerce | FactoryJet';
const PAGE_DESCRIPTION =
  'Magento development company for US brands: Magento 2 and Adobe Commerce builds, custom modules, migrations and upgrades, with a fixed price agreed in writing.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://factoryjet.com/services/magento-development',
    images: [
      {
        url: 'https://factoryjet.com/og-default.png',
        width: 1200,
        height: 630,
        alt: 'FactoryJet, Magento development company for US brands',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['https://factoryjet.com/og-default.png'],
  },
  alternates: {
    canonical: 'https://factoryjet.com/services/magento-development',
    languages: magentoDevelopmentAlternates,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

/* ----------------------------------------------------------------------------─
   JSON-LD Schemas, FAQPage · Service · BreadcrumbList
--------------------------------------------------------------------------─-- */

// Freshness signal. Benchmark: 56% of AI-Overview-cited pages carry it.
// Keep honest: bump when the page's content actually changes.
const PAGE_MODIFIED = '2026-12-04';
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://factoryjet.com/services/magento-development#webpage',
  url: 'https://factoryjet.com/services/magento-development',
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Magento Development Services',
  description:
    'Custom Magento and Adobe Commerce development for US ecommerce businesses: store builds, module development, Magento 1 to Magento 2 migrations, integrations, upgrades and performance work.',
  provider: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
  serviceType: 'Magento Development',
  areaServed: { '@type': 'Country', name: 'United States' },
};

/** Single source of truth for the breadcrumb trail. Feeds BOTH the visible
 *  <Breadcrumbs> component and the BreadcrumbList JSON-LD below, so the two
 *  can never drift into showing a different path than the schema claims. */
const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: 'https://factoryjet.com' },
  { name: 'Services', url: 'https://factoryjet.com/services' },
  { name: 'Magento Development', url: 'https://factoryjet.com/services/magento-development' },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: BREADCRUMB_ITEMS.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
};

/* ----------------------------------------------------------------------------─
   Section Data
--------------------------------------------------------------------------─-- */

const JOURNEY_STAGES: ServiceJourneyStage[] = [
  {
    number: '01',
    title: 'Technical Discovery.',
    description:
      'A technical call to review your Magento environment. We evaluate existing customizations, integrations, and goals. For migrations, we audit your legacy store. For new builds, we define full server architecture. You receive a fixed-price proposal before committing.',
  },
  {
    number: '02',
    title: 'Architecture & Planning.',
    description:
      'We document the full technical scope before coding. We map module structures, database schemas, and API integration points. For migrations, we catalog every custom extension. We decide what needs a custom rebuild versus native Magento 2 features.',
  },
  {
    number: '03',
    title: 'Development & Integration.',
    description:
      'Senior Magento developers build your store or modules in staging. All code follows official Magento coding standards. We write inline documentation and run automated test suites. Code touches production only after passing full test suites.',
  },
  {
    number: '04',
    title: 'QA & Performance Testing.',
    description:
      'We run regression testing, load testing, and performance profiling. We verify checkout flows, external APIs, and mobile views. We measure Core Web Vitals and optimize server cache settings before launch.',
  },
  {
    number: '05',
    title: 'Launch + 30-Day Support.',
    description:
      `We deploy with zero-downtime procedures. We monitor orders and server logs for 48 hours. Every engagement includes 30 days of direct post-launch support. Issues get resolved immediately without extra ticket delays.`,
  },
];

/* Hero card (2026-12-04): a Magento store drawn as the layers we build, plus the
   Magento 1 to Magento 2 timelines already stated in this page's migration FAQ. */
const MAGENTO_STACK = [
  { t: 'Storefront theme', d: 'Hyvä or Luma' },
  { t: 'Custom modules and extensions', d: 'plugins, observers, service contracts' },
  { t: 'Integrations', d: 'ERP, CRM, PIM over REST and GraphQL' },
  { t: 'Performance layer', d: 'Varnish, Redis, Elasticsearch' },
  { t: 'Upgrades and security patches', d: 'Composer-managed, staging first' },
] as const;

const MIGRATION_TIMELINES = [
  { t: 'Standard migration', d: 'catalog, customers, orders, theme', w: '8 to 12 weeks', from: 8, to: 12 },
  { t: 'Complex migration', d: 'many custom extensions', w: '12 to 20 weeks', from: 12, to: 20 },
] as const;

const MIGRATION_CHECKLIST = [
  'Audit every extension and integration on the Magento 1 store.',
  'Move products, customers, orders and CMS pages to a staging copy.',
  'Rebuild each custom extension or swap in a Magento 2 equivalent.',
  'Rebuild the theme in Hyvä or Luma.',
  'Map a 301 redirect for every legacy URL and carry over metadata.',
  'Run regression and load tests, then plan the cutover with you.',
  'Watch Google Search Console closely after launch.',
] as const;

// Confirmed company figures (founder-approved claims list, batch 4 brief, 2026-12-04).
// Replaced "25+ years" (unbacked; FactoryJet dates from 2014) and a word-only "Fixed Price" stat.
const STATS = [
  {
    value: '500+',
    label: 'ecommerce projects delivered since 2014.',
    microcopy: 'from single modules to full store builds and migrations.',
    categoryLabel: 'TRACK RECORD',
  },
  {
    value: '97%',
    label: 'of projects delivered on time or early.',
    microcopy: 'each one at a fixed price per phase, agreed in writing.',
    categoryLabel: 'ON TIME',
  },
  {
    value: '4.9',
    label: 'average client rating.',
    microcopy: 'the same team supports the store after launch.',
    categoryLabel: 'RATING',
  },
];

const COMPARISON_COLUMNS = [
  { label: 'FactoryJet', isFactoryJet: true },
  { label: 'Freelancer' },
  { label: 'Traditional Agency' },
  { label: 'Budget Dev Shop' },
] as const;

const COMPARISON_ROWS = [
  {
    feature: 'Senior Magento developers on every project.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
  {
    feature: 'Fixed-price proposals.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="no" />,
      <CompareIcon key="us" kind="no" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
  {
    feature: 'Magento 1 to Magento 2 migration experience.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
  {
    feature: 'Performance & Core Web Vitals.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="no" />,
    ],
  },
  {
    feature: 'ERP / CRM integrations.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
  {
    feature: '30-day post-launch support.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="no" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="off" kind="no" />,
    ],
  },
  {
    feature: 'Fixed price, confirmed before any work starts.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="no" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
  {
    feature: 'Magento coding standards compliance.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="no" />,
    ],
  },
  {
    feature: 'Full code ownership + documentation.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="yes" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
];

const PRICING_TIERS = [
  {
    name: 'Magento Module Development',
    priceRange: 'Get a quote',
    description:
      `Magento module development services for Magento 2 and Adobe Commerce, built to official coding standards. We build custom modules and extensions: admin tools, pricing rules and third-party API connections. Every module is documented, tested and upgrade-safe.`,
    features: [
      'Custom module architecture and development.',
      'Admin UI components (grids, forms, ACL).',
      'Plugin / preference / observer patterns, done right.',
      'REST and GraphQL API integration.',
      'Unit and integration test coverage.',
      'Magento Marketplace-ready packaging if needed.',
      'Full code documentation.',
      '30-day post-launch support.',
    ],
    cta: { label: 'Get a Free Quote', modal: true, region: 'us' },
  },
  {
    name: 'Migration to Magento 2',
    priceRange: 'Get a quote',
    description:
      'A Magento to Magento 2 migration, planned from an audit. We transfer products, customer accounts and order history. We rebuild custom extensions and build Hyvä or Luma storefronts. Every integration is re-tested.',
    features: [
      'Pre-migration technical audit of your M1 store.',
      'The data migration Magento 2 needs: products, orders, customers, CMS.',
      'Custom extension rebuild or M2 equivalent sourcing.',
      'Theme rebuild in Luma or Hyvä.',
      'Third-party integration re-wiring (ERP, CRM, shipping).',
      'Performance optimization: FPC, Varnish, Redis.',
      'UAT support and cutover planning.',
      '30-day post-launch support.',
    ],
    cta: { label: 'Get a Migration Quote', modal: true, region: 'us' },
    popular: true,
  },
  {
    name: 'Full Store Build',
    priceRange: 'Talk to the founder',
    description:
      'A new Magento 2 store engineered for enterprise scale. We build custom themes, configure complex catalogs, and set up payment gateways. We integrate ERP systems and technical SEO foundations.',
    features: [
      'Magento 2 Open Source or Adobe Commerce setup.',
      'Custom theme on Hyvä or Luma.',
      'Full catalog configuration, attributes, facets, pricing rules.',
      'Multi-store or multi-currency setup if needed.',
      'Payment gateway + shipping carrier integration.',
      'ERP / CRM / 3PL integration.',
      'Full technical SEO, sitemap, schema, canonical, hreflang.',
      '30-day post-launch support.',
    ],
    cta: { label: 'Get a Store Build Quote', modal: true, region: 'us' },
  },
] as const;

/* ─-- FAQ Categories ----------------------------------------------------─-- */
const FAQ_CATEGORIES = [
  { key: 'platform',    label: 'Platform & Technology' },
  { key: 'migration',   label: 'Magento Migration' },
  { key: 'development', label: 'Development Work' },
  { key: 'cost',        label: 'Cost & Pricing' },
  { key: 'factoryjet',  label: 'Working with FactoryJet' },
];

const FAQ_ITEMS = [
  // -- Platform & Technology ----------------------------------------------
  {
    question: 'What is the difference between Magento Open Source and Adobe Commerce?',
    answer: `Magento Open Source is the free self-hosted edition. Adobe Commerce adds advanced B2B features, customer groups, and visual catalog tools. Adobe Commerce also includes cloud hosting options. Most mid-market brands run successfully on Magento Open Source. Adobe Commerce is justified for large stores with complex wholesale rules.`,
    category: 'platform',
  },
  {
    question: 'Is Magento 2 good for large product catalogs?',
    answer: `Yes, Magento 2 excels at managing large product catalogs. It handles hundreds of thousands of SKUs with complex attributes. It supports advanced faceted filters and custom variants. When paired with Elasticsearch, Redis, and Varnish, it delivers fast search results. It outperforms other platforms on catalog scale.`,
    category: 'platform',
  },
  {
    question: 'What is Hyvä and should I use it for my Magento 2 store?',
    answer: `Hyvä is a modern frontend framework for Magento 2. It replaces the default Luma theme. It removes heavy legacy scripts like RequireJS and Knockout.js. Instead, it uses Alpine.js and Tailwind CSS. This speeds up page load times dramatically. For new builds, Hyvä is usually the best choice.`,
    category: 'platform',
  },
  {
    question: 'Does Magento work with B2B e-commerce?',
    answer: `Yes, B2B commerce is a major strength of Magento. Adobe Commerce includes native company accounts and custom price catalogs. It provides approval workflows, requisition lists, and quick SKU ordering. Magento Open Source also supports B2B through custom modules. Our Magento B2B store development work builds portals around your own wholesale workflows.`,
    category: 'platform',
  },
  {
    question: 'Can Magento handle multiple stores and currencies?',
    answer: `Yes, Magento has outstanding multi-store architecture. A single backend can run multiple storefronts across different domains. Each storefront can have unique themes, catalogs, and pricing rules. Native multi-currency and multi-language support are built in. It is ideal for international and multi-brand operations.`,
    category: 'platform',
  },
  {
    question: 'What are the main Magento alternatives?',
    answer: `FactoryJet also builds on Shopify, BigCommerce and WooCommerce, so we compare them against your catalog and rules. Magento vs BigCommerce: BigCommerce is hosted like Shopify, with open APIs and native B2B. Magento vs WooCommerce: WooCommerce core is free and open source and runs on WordPress, so Magento vs WordPress is the same choice. Magento stays strongest for catalogs with hundreds of thousands of SKUs, multi-store setups and complex B2B pricing.`,
    answerContent: (
      <>
        {'FactoryJet also builds on '}
        <Link href="/services/shopify-development" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify</Link>
        {', '}
        <Link href="/bigcommerce-development" className="text-[#B23E13] font-medium underline underline-offset-2">BigCommerce</Link>
        {' and '}
        <Link href="/services/woocommerce-development" className="text-[#B23E13] font-medium underline underline-offset-2">WooCommerce</Link>
        {', so we compare them against your catalog and rules. Magento vs BigCommerce: BigCommerce is hosted like Shopify, with open APIs and native B2B. Magento vs WooCommerce: WooCommerce core is free and open source and runs on WordPress, so Magento vs WordPress is the same choice. Magento stays strongest for catalogs with hundreds of thousands of SKUs, multi-store setups and complex B2B pricing.'}
      </>
    ),
    category: 'platform',
  },

  // -- Magento Migration --------------------------------------------------
  {
    question: 'Is Magento 1 still safe to use in 2027?',
    answer: `No, Magento 1 reached end of life in 2020. Adobe no longer provides security patches. Running Magento 1 exposes your business to automated malware attacks. Credit card compliance is difficult to maintain on unsupported software. Stores still running Magento 1 migrate to Magento 2 or move to another platform.`,
    category: 'migration',
  },
  {
    question: 'What data migrates from Magento 1 to Magento 2?',
    answer: `We migrate product catalogs, categories, and custom attribute sets. We also transfer customer accounts and historical order data. CMS pages, blocks, and URL rewrites transfer smoothly. Custom legacy extensions must be rebuilt or replaced. Store themes must also be redesigned for Magento 2.`,
    category: 'migration',
  },
  {
    question: 'Can I migrate from Magento 1 to Shopify instead of Magento 2?',
    answer: `Yes, for some stores. Choosing Magento or Shopify comes down to your catalog and your rules. Shopify suits simpler catalogs and needs no server maintenance on your side. Magento 2 stays the better fit for deep B2B pricing or large catalogs. We weigh both options during discovery.`,
    category: 'migration',
  },
  {
    question: 'Will my SEO rankings survive a Magento migration?',
    answer: `Yes, your rankings can survive intact with proper planning. We implement 301 redirects for every legacy URL. We preserve URL paths and migrate all metadata and schema markup. We also submit clean XML sitemaps after launch. Careful planning protects your organic traffic.`,
    category: 'migration',
  },
  {
    question: 'Can Magento 2 migrate database records from Magento 1 on its own?',
    answer: `Partly. Adobe's open-source Data Migration Tool moves products, customers, order data, store configurations and promotions from Magento 1 into Magento 2. It does not carry over your theme or custom extensions, and that is where most of the work sits. We run the tool on a staging copy, check the migrated records, then rebuild or replace each extension.`,
    category: 'migration',
  },
  {
    question: 'How long does a Magento 1 to Magento 2 migration take?',
    answer: `Standard migrations take 8 to 12 weeks. Complex stores with many custom extensions take 12 to 20 weeks. The longest phases involve custom extension development and user testing. We provide a firm timeline after auditing your store.`,
    category: 'migration',
  },
  {
    question: 'How long does a Magento to Shopify migration take?',
    answer: `FactoryJet plans a Magento to Shopify migration at 5 to 8 weeks, or 8 to 14 weeks for a headless or custom rebuild. Published agency ranges run longer: 1Digital lists 8 to 10 weeks for a small store under 1,000 SKUs and 16 to 20 weeks for larger catalogs, several storefronts or B2B price lists. Product data clean-up, the number of extensions to replace and ERP links decide where you land. Our Magento to Shopify migration guide has the full runbook.`,
    answerContent: (
      <>
        {'FactoryJet plans a Magento to Shopify migration at 5 to 8 weeks, or 8 to 14 weeks for a headless or custom rebuild. Published agency ranges run longer: 1Digital lists 8 to 10 weeks for a small store under 1,000 SKUs and 16 to 20 weeks for larger catalogs, several storefronts or B2B price lists. Product data clean-up, the number of extensions to replace and ERP links decide where you land. Our '}
        <Link href="/replatforming/magento-to-shopify" className="text-[#B23E13] font-medium underline underline-offset-2">Magento to Shopify migration guide</Link>
        {' has the full runbook.'}
      </>
    ),
    category: 'migration',
  },
  {
    question: 'Who should I hire to migrate from Magento to Shopify Plus?',
    answer: `Hire a team that maps every old URL to a 301 redirect, checks every customer and order record before go-live, and rebuilds Magento extensions as Shopify Functions or apps. FactoryJet migrates Magento and Adobe Commerce stores to Shopify Plus, including B2B pricing and the ERP connection. Our list of Magento to Shopify Plus migration agencies compares FactoryJet with 11 other firms.`,
    answerContent: (
      <>
        {'Hire a team that maps every old URL to a 301 redirect, checks every customer and order record before go-live, and rebuilds Magento extensions as Shopify Functions or apps. FactoryJet migrates Magento and Adobe Commerce stores to Shopify Plus, including B2B pricing and the ERP connection. Our '}
        <Link href="/blog/best-magento-to-shopify-plus-migration-agencies-2026" className="text-[#B23E13] font-medium underline underline-offset-2">list of Magento to Shopify Plus migration agencies</Link>
        {' compares FactoryJet with 11 other firms.'}
      </>
    ),
    category: 'migration',
  },
  {
    question: 'Which ecommerce agencies are good at replatforming from Salesforce Commerce Cloud or Magento to Shopify Plus for mid-market brands?',
    answer: `FactoryJet replatforms Magento and Salesforce Commerce Cloud stores to Shopify Plus for mid-market brands, with redirects, data checks and ERP links in one fixed-price plan. Our guide to Shopify migration agencies compares FactoryJet with 9 other firms by source platform, and our Salesforce Commerce Cloud to Shopify Plus page covers that move step by step.`,
    answerContent: (
      <>
        {'FactoryJet replatforms Magento and Salesforce Commerce Cloud stores to Shopify Plus for mid-market brands, with redirects, data checks and ERP links in one fixed-price plan. Our '}
        <Link href="/blog/best-shopify-migration-agencies-2026" className="text-[#B23E13] font-medium underline underline-offset-2">guide to Shopify migration agencies</Link>
        {' compares FactoryJet with 9 other firms by source platform, and our '}
        <Link href="/replatforming/salesforce-commerce-cloud-to-shopify-plus" className="text-[#B23E13] font-medium underline underline-offset-2">Salesforce Commerce Cloud to Shopify Plus</Link>
        {' page covers that move step by step.'}
      </>
    ),
    category: 'migration',
  },

  // -- Development Work --------------------------------------------------─
  {
    question: 'What is a Magento custom module or extension?',
    answer: `A custom module is a package of code that extends Magento. Modules add custom features without altering core files. Examples include custom shipping calculators, product configurators, and ERP connectors. Modules use standard plugins and observers. They install via Composer and survive system updates. Magento extension development follows the same rules, packaged for reuse or the Magento Marketplace.`,
    category: 'development',
  },
  {
    question: 'How does a Magento ERP integration work?',
    answer: `ERP integrations sync data between Magento and your back-office software. Orders flow from Magento into your ERP. Stock counts and prices come back from the ERP system Magento is connected to. We build integrations on REST and GraphQL APIs or through middleware such as Celigo. See how we scope this on our ecommerce ERP integration page.`,
    answerContent: (
      <>
        {'ERP integrations sync data between Magento and your back-office software. Orders flow from Magento into your ERP. Stock counts and prices come back from the ERP system Magento is connected to. We build integrations on REST and GraphQL APIs or through middleware such as Celigo. See how we scope this on our '}
        <Link href="/services/ecommerce-erp-integration" className="text-[#B23E13] font-medium underline underline-offset-2">ecommerce ERP integration</Link>
        {' page.'}
      </>
    ),
    category: 'development',
  },
  {
    question: 'Can you fix or optimize an existing Magento 2 store?',
    answer: `Yes, we frequently optimize and repair existing Magento stores. Common tasks include fixing slow database queries and configuring Varnish cache. We also resolve buggy third-party extensions and patch security holes. We conduct a technical audit first and provide a fixed-price proposal.`,
    category: 'development',
  },
  {
    question: 'What Magento integration services do you offer?',
    answer: `We integrate ERP systems like NetSuite, SAP, Sage, and QuickBooks. A NetSuite Magento integration runs either on a direct API build or on a NetSuite Magento connector such as Celigo. A Salesforce Magento integration sends customers and orders to your CRM, and HubSpot works the same way. We also wire Stripe, PayPal, ShipStation, FedEx and Akeneo PIM.`,
    category: 'development',
  },
  {
    question: 'Do you follow Magento coding standards?',
    answer: `Yes, all FactoryJet developers follow official Magento standards. We never edit core files. We write clean code using plugins, observers, and service contracts. We adhere to PSR-2 code standards and write inline documentation. This ensures your store remains upgrade-safe and stable.`,
    category: 'development',
  },

  // -- Cost & Pricing ----------------------------------------------------─
  {
    question: 'Why is Magento development so expensive in the US?',
    answer: `Magento requires deep specialized engineering skills. Traditional agencies bill high hourly rates for senior Magento developers. A single complex module can lead to massive invoices. FactoryJet uses fixed-price proposals with lean senior teams. You get top-tier expertise without open-ended hourly bills.`,
    category: 'cost',
  },
  {
    question: 'Do you charge hourly or fixed price for Magento development?',
    answer: `We charge fixed prices for Magento projects. Fixed pricing eliminates budget risk and ensures clear milestones. For ongoing support, we provide monthly retainer packages with defined hours. You always know project costs before development starts.`,
    category: 'cost',
  },
  {
    question: 'How much does a Magento performance optimization project cost?',
    answer: `Performance tuning is a fixed-price project scoped to your store. We audit slow database queries, caching layers, and extension code. We configure Varnish, Redis, and Elasticsearch. We also optimize frontend assets. We deliver a clear scope and price after our initial audit.`,
    category: 'cost',
  },
  {
    question: 'Magento vs Shopify: which costs more to run?',
    answer: `Magento Open Source has zero software licensing fees. However, it requires dedicated cloud hosting. Adobe Commerce adds an annual enterprise license fee. Shopify charges monthly plan fees and transaction cuts. For high-volume stores, Magento often costs less overall than enterprise SaaS.`,
    category: 'cost',
  },

  // -- Working with FactoryJet --------------------------------------------─
  {
    question: 'What happens during the Magento technical consultation?',
    answer: `The consultation is a 30 to 45 minute technical review. We discuss your current store setup, project goals, and timeline. For existing stores, we review admin and server configurations. We provide a detailed fixed-price proposal within 3 business days. There is zero sales pressure.`,
    category: 'factoryjet',
  },
  {
    question: 'Do you offer Magento support and maintenance?',
    answer: `Yes. Our Magento support services run on monthly retainers, and the same team that built or migrated the store does the work. Magento website maintenance covers security patches, version upgrades, extension updates and uptime monitoring, plus developer hours for small changes. Every project includes 30 days of post-launch support at no extra cost.`,
    category: 'factoryjet',
  },
  {
    question: 'Have you worked on Magento projects for US businesses before?',
    answer: `Yes. FactoryJet has delivered 500+ ecommerce projects since 2014, including B2B portals, retail stores and ERP sync systems. We walk through relevant Magento work on the discovery call, under the confidentiality terms we hold with each client. Published projects sit on our portfolio page.`,
    category: 'factoryjet',
  },
  {
    question: 'Can I see examples of your Magento work?',
    answer: `Yes, we share relevant project examples during consultation calls. We keep certain client details confidential under agreements. However, we walk through architecture and code patterns for similar projects. You can also review published projects on our portfolio page.`,
    category: 'factoryjet',
  },
  {
    question: 'How do you report progress on a Magento project?',
    answer: `We send daily progress updates by Slack or email. You review every change on a staging store before it reaches production. Each phase has a fixed price agreed in writing, and you pay in milestones as phases are signed off. For a store-down emergency, we move fast to get the store back online.`,
    category: 'factoryjet',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

// HowTo steps come from JOURNEY_STAGES (the visible 5-stage process), so the schema
// cannot drift from the page. Replaced a copied 7-day website-build HowTo on 2026-12-04.
const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How FactoryJet runs a Magento development project',
  description: 'The five stages FactoryJet follows on Magento builds, modules and migrations for US businesses.',
  step: JOURNEY_STAGES.map((stage, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: stage.title.replace(/\.$/, ''),
    text: stage.description,
  })),
};

/* ----------------------------------------------------------------------------─
   Page
--------------------------------------------------------------------------─-- */

export default function MagentoDevelopmentPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script id="service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script id="howto-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <SiteHeader
        navLinks={[
          { label: 'Web Design', href: '/services/web-design' },
          { label: 'E-Commerce', href: '/services/ecommerce-development' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'FAQ', href: '#faq' },
        ]}
        cta={{ label: 'Get a Free Quote', modal: true, region: 'us' }}
      />

      <main>
        <Breadcrumbs items={BREADCRUMB_ITEMS} />

        {/* -- 1. HERO -------------------------------------------------------- */}
        <Hero
        formSlot={<HeroInlineForm region="us" source="us_services_magento_development_hero" />}
          eyebrow="MAGENTO DEVELOPMENT SERVICES"
          headline="Magento development company for US brands."
          lead="FactoryJet is a Magento development company for US ecommerce and B2B brands. We build Magento 2 and Adobe Commerce stores, custom modules, Magento migrations and ERP integrations, and we tune server performance. Every project runs at a fixed price per phase, agreed in writing before work starts."
          secondaryCta={{ label: 'View Our Work', href: '/portfolio' }}
          rightSlot={
            <div className="w-full rounded-2xl border border-fj-neutral-200 bg-white p-5 shadow-sm sm:p-7">
              <p className="font-fj-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fj-neutral-400">
                {'// a magento store, layer by layer'}
              </p>
              <ol className="mt-3 grid list-none gap-1.5 p-0">
                {MAGENTO_STACK.map((layer) => (
                  <li
                    key={layer.t}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 rounded-[10px] border border-fj-neutral-200 border-l-[3px] border-l-[#F05A28] px-3.5 py-2.5"
                  >
                    <span className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{layer.t}</span>
                    <span className="font-fj-mono text-[11px] text-fj-neutral-400">{layer.d}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 border-t border-fj-neutral-100 pt-4 font-fj-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#B23E13]">
                {'// migration magento 1 to magento 2'}
              </p>
              <ul className="mt-1 list-none p-0">
                {MIGRATION_TIMELINES.map((row) => (
                  <li key={row.t} className="pt-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">
                        {row.t}
                        <span className="mt-0.5 block text-[0.8125rem] font-normal text-fj-neutral-400">{row.d}</span>
                      </span>
                      <span className="shrink-0 font-fj-body text-[0.9375rem] font-bold tabular-nums text-[#B23E13]">{row.w}</span>
                    </div>
                    <span aria-hidden="true" className="relative mt-2 block h-[5px] rounded-full bg-fj-neutral-100">
                      <span
                        className="absolute inset-y-0 rounded-full bg-[#F05A28]"
                        style={{ left: `${(row.from / 20) * 100}%`, width: `${((row.to - row.from) / 20) * 100}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="mt-1.5 flex justify-between font-fj-mono text-[11px] tabular-nums text-fj-neutral-400">
                <span>Week 0</span>
                <span>10</span>
                <span>20</span>
              </div>
            </div>
          }
        />

        {/* -- 2. LOGO BAR ---------------------------------------------------- */}
        <LogoBar tagline="500+ e-commerce businesses trust FactoryJet, from custom modules to full Magento migrations." />

        {/* -- 3. TRUST BLOCK ----------------------------------------------─-- */}
        <BigThreeTrustBlock
          eyebrow="WHY FACTORYJET FOR MAGENTO"
          headline="Senior Magento engineers. A fixed price per phase, paid in milestones."
        />

        {/* -- 4. WHAT WE BUILD --------------------------------------------─-- */}
        <ServiceExplanation
          eyebrow="WHAT WE BUILD"
          headline="Magento 2 development, from custom modules to Adobe Commerce builds."
          lead="Our Magento custom development services cover Magento Open Source and Adobe Commerce development, start to finish. Three kinds of work make up most projects: modules, migrations and performance."
          body={
            <>
              <p>
                Most clients first hire us as a Magento module development company. We build custom pricing engines and product configurators. We create wholesale ordering workflows and live ERP sync tools. Modules extend Magento cleanly without touching core files. Your custom features survive security patches and version updates.
              </p>

              <p>
                Magento 1 to Magento 2 migration requires careful execution. Flawed migrations cause organic ranking drops and broken integrations. We protect SEO rankings with precise 301 redirect mapping. We transfer all catalog data and rebuild necessary extensions. We deploy modern Hyvä or Luma themes. They load fast under high traffic. Planning to leave Magento instead? See{' '}
                <Link href="/replatforming/magento-to-shopify#magento-end-of-support" className="text-[#B23E13] font-medium underline underline-offset-2">Adobe Commerce end-of-support dates and Magento to Shopify Plus migration costs</Link>, or weigh the two platforms side by side in{' '}
                <Link href="/comparisons/shopify-plus-vs-magento" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify Plus vs Magento</Link>.
              </p>

              <div className="overflow-hidden rounded-xl border border-fj-neutral-200 bg-white shadow-sm">
                <div className="border-b border-fj-neutral-100 px-6 py-3">
                  <p
                    className="font-fj-mono font-medium uppercase text-fj-neutral-400"
                    style={{ fontSize: '10px', letterSpacing: '0.12em' }}
                  >
                    Magento Development Capabilities.
                  </p>
                </div>
                <div className="divide-y divide-fj-neutral-100">
                  {[
                    { area: 'Custom modules.', detail: 'Plugins, observers, preferences, service contracts.' },
                    { area: 'Theme development.', detail: 'Hyvä, Luma, custom frontend components.' },
                    { area: 'Magento 1 to Magento 2.', detail: 'Data, extensions, theme, integrations, SEO.' },
                    { area: 'API integrations.', detail: 'REST, GraphQL, third-party webhooks.' },
                    { area: 'Performance tuning.', detail: 'Varnish, Redis, Elasticsearch, image optimization.' },
                    { area: 'B2B development.', detail: 'Company accounts, custom pricing, approval workflows.' },
                  ].map(({ area, detail }) => (
                    <div key={area} className="grid grid-cols-2 gap-4 px-6 py-2.5">
                      <p className="font-fj-body text-[0.8125rem] font-semibold text-fj-ink">{area}</p>
                      <p className="font-fj-body text-[0.8125rem] text-fj-neutral-400">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p>
                Performance optimization is our third core focus. Misconfigured cache backends and unindexed tables slow down stores. Missing Varnish cache or Elasticsearch setups causes high server load. We audit your full hosting infrastructure. We fix speed bottlenecks at the root cause.
              </p>

              <p>
                Magento upgrades and security patches keep a store supported. Adobe gives each Adobe Commerce version three years of standard support from its release date. Version 2.4.6 left standard support on August 11, 2026, and 2.4.9, released May 12, 2026, is supported until May 31, 2029. We test every Magento upgrade on staging before it touches your live store.
              </p>
            </>
          }
          rightSlot={
            <div className="w-full overflow-hidden rounded-2xl border border-fj-neutral-200 bg-white shadow-sm">
              <div className="border-b border-fj-neutral-100 px-7 py-4">
                <p
                  className="font-fj-mono font-medium uppercase text-fj-neutral-400"
                  style={{ fontSize: '11px', letterSpacing: '0.14em' }}
                >
                  Common Magento Problems We Fix.
                </p>
              </div>
              <div className="divide-y divide-fj-neutral-100 px-7">
                {[
                  { problem: 'Still on Magento 1.', risk: 'Active security vulnerabilities, PCI issues.' },
                  { problem: 'Slow store (5s+ load).', risk: 'Lost conversions, Google ranking penalty.' },
                  { problem: 'Broken extensions.', risk: 'Checkout failures, data corruption.' },
                  { problem: 'No ERP sync.', risk: 'Manual inventory errors, overselling.' },
                  { problem: 'Unpatched security.', risk: 'Skimmer attacks, payment data theft.' },
                ].map(({ problem, risk }) => (
                  <div key={problem} className="py-3.5">
                    <p className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{problem}</p>
                    <p className="font-fj-mono text-[0.75rem] text-fj-neutral-400 mt-1">Risk: {risk}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-fj-neutral-100 bg-fj-neutral-50 px-7 py-5">
                <div className="mb-2 h-[3px] w-8 rounded-full bg-[#F05A28]" aria-hidden />
                <p
                  className="font-fj-display font-semibold text-fj-ink"
                  style={{ fontSize: '1rem', lineHeight: 1.3, letterSpacing: '-0.02em' }}
                >
                  Technical audit first. Fixed-price proposal second. No surprises.
                </p>
              </div>
            </div>
          }
        />

        {/* -- 4b. MAGENTO 2 MIGRATION SERVICE (2026-12-04) ------------------
             Facts reuse this page's migration FAQs, pricing tier and risk section. */}
        <section className="py-14 md:py-20 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="font-fj-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B23E13] mb-3">MAGENTO MIGRATION SERVICE</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F0F12] mb-6 max-w-3xl">Magento 2 migration service for stores still on Magento 1.</h2>
            <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
              <div className="text-[#3A3A40] leading-relaxed space-y-4">
                <p>
                  A Magento 1 migration to Magento 2 is a rebuild with your data carried across. Magento 1 reached end of life in 2020 and gets no security patches, so every month on it adds risk to your checkout. The two parts that usually run over are custom extensions and SEO redirects. We audit both before we quote.
                </p>
                <p>
                  Teams that migrate Magento 1 to Magento 2 with us start with a Magento data migration on a staging copy. Products, customers, orders and CMS pages move first. Then we rebuild extensions, the theme and every integration. A migration from Magento 1 to Magento 2 goes live only after redirects, checkout and load tests pass.
                </p>
                <p>
                  Migrating from Magento 1 to Magento 2 and moving from Magento Open Source to Adobe Commerce follow the same audit-first plan. A standard migration takes 8 to 12 weeks; stores with many custom extensions take 12 to 20.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6 md:p-7">
                <p className="font-fj-mono text-[11px] font-medium uppercase tracking-[0.12em] text-fj-neutral-400">{'// magento 1 magento 2 migration'}</p>
                <h3 className="mt-2 text-xl font-bold text-[#0F0F12]">Magento 2 migration checklist</h3>
                <p className="mt-2 text-[15px] text-[#3A3A40]">What it takes to migrate from Magento 1 to Magento 2, in order:</p>
                <ol className="mt-4 space-y-2.5 text-[15px] text-[#3A3A40]">
                  {MIGRATION_CHECKLIST.map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="w-5 shrink-0 font-fj-mono text-[12px] font-semibold leading-6 text-[#B23E13]">{String(i + 1).padStart(2, '0')}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* -- 5. INDUSTRIES -------------------------------------------------- */}
        <IndustriesGrid
          eyebrow="INDUSTRIES WE SERVE"
          headline="Magento Development for US E-Commerce Businesses in Every Industry."
        />

        {/* -- 6. WHY MAGENTO MIGRATIONS FAIL -------------------------------- */}
        <StrategicDarkSection
          eyebrow="WHERE MAGENTO PROJECTS GO WRONG"
          headline="Three Reasons Magento Projects Go Over Budget and Miss Deadlines."
          lead="Magento is a powerful platform. Teams that lack depth face costly delays. Here is what causes most project failures, and how FactoryJet prevents them."
          pillars={[
            {
              title: 'Overlooking custom extension rebuild scope.',
              body: `Most older stores run 10 to 30 installed extensions. Some have modern equivalents available for purchase. Other extensions require custom rebuilds from scratch. Agencies that skip pre-migration audits often miss scope by 40 percent. FactoryJet audits every extension before quoting. We map exact requirements before writing code.`,
            },
            {
              title: 'Core file modifications that break on every patch.',
              body: `Editing core Magento files creates deep technical debt. Core edits get wiped out whenever you apply a security patch. This breaks checkout and forces expensive manual fixes. FactoryJet uses plugins, observers, and preferences exclusively. Your store stays secure and patches install cleanly.`,
            },
            {
              title: 'SEO ranking loss from poor migration planning.',
              body: `Careless migrations can lose 40 percent of organic traffic within 60 days. Missing 301 redirects confuse search crawlers. FactoryJet includes an exhaustive SEO migration checklist. We map every legacy URL, migrate metadata, and rebuild structured data schemas. We monitor Google Search Console closely after launch.`,
            },
          ]}
        />

        {/* -- 7. COMPARISON TABLE -------------------------------------------- */}
        <ComparisonTable
          eyebrow="HOW YOUR OPTIONS COMPARE"
          headline="Choosing a Magento development agency: FactoryJet vs freelancers, agencies and budget shops."
          lead="Not all Magento developers are equal. Compare senior Magento expertise against alternatives. Choose the model that fits your operational needs."
          pullQuote={{
            stat: '97%',
            caption: 'of FactoryJet projects delivered on time or early, each at a fixed price per phase agreed in writing.',
          }}
          columns={COMPARISON_COLUMNS}
          rows={COMPARISON_ROWS}
        />

        {/* -- 8. STATS ----------------------------------------------------─-- */}
        <div className="bg-fj-neutral-50">
          <BoringStatsRow stats={STATS} align="center" />
        </div>

        {/* -- 9. HOW WE WORK ----------------------------------------------─-- */}
        <ServiceExplanation
          eyebrow="OUR ENGINEERING APPROACH"
          headline="Fixed Prices. Senior Engineers. Magento Standards. Full Documentation."
          lead="Magento projects fail when teams lack platform depth. Our development practices prevent the delays and bugs that merchants often face."
          reverseOnDesktop
          body={
            <>
              <p>
                Every FactoryJet project is led by senior Magento engineers. We do not assign generalist web developers to Magento codebases. Magento architecture demands deep expertise. We know how to optimize tables, indexers, and caching layers. That depth keeps your store fast.
              </p>

              <p>
                We follow strict coding standards on every project. We never modify core files. We write clean composer modules and PSR-2 compliant code. We document all architecture thoroughly. Any skilled developer can maintain your code with ease.
              </p>

              <div className="border-l-2 border-[#F05A28] py-1 pl-5" aria-hidden>
                <p
                  className="font-fj-display font-semibold text-fj-ink"
                  style={{ fontSize: '1.125rem', lineHeight: 1.35, letterSpacing: '-0.02em' }}
                >
                  Magento expertise you can verify. Fixed prices you can plan around. Code you'll still be able to maintain in 5 years.
                </p>
              </div>

              <p>
                Fixed-price proposals protect your budget. We scope technical requirements accurately before coding. If a migration requires extra development hours, we absorb the cost. We never bill overrun invoices. We audit first so our numbers remain firm.
              </p>
            </>
          }
          rightSlot={
            <div className="w-full overflow-hidden rounded-2xl border border-fj-neutral-200 bg-white shadow-sm">
              <div className="border-b border-fj-neutral-100 px-7 py-4">
                <p
                  className="font-fj-mono font-medium uppercase text-fj-neutral-400"
                  style={{ fontSize: '11px', letterSpacing: '0.14em' }}
                >
                  Our Magento Engineering Standards.
                </p>
              </div>
              <div className="divide-y divide-fj-neutral-100">
                {[
                  { standard: 'No core file modifications.', detail: 'Plugins and preferences only, upgrade-safe.' },
                  { standard: 'PSR-2 code style.', detail: 'Consistent, readable, maintainable code.' },
                  { standard: 'Composer-managed deps.', detail: 'Proper version control for all packages.' },
                  { standard: 'Unit + integration tests.', detail: 'Automated test coverage before delivery.' },
                  { standard: 'Full code documentation.', detail: 'Every module ships with usage docs.' },
                  { standard: 'Staging → production.', detail: 'No direct-to-prod deploys, ever.' },
                  { standard: 'Performance verification.', detail: 'Load testing before launch clearance.' },
                ].map(({ standard, detail }) => (
                  <div key={standard} className="flex items-center gap-4 px-7 py-3.5">
                    <div className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" aria-hidden />
                    <div>
                      <p className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{standard}</p>
                      <p className="font-fj-body text-[0.8125rem] text-fj-neutral-400">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
        />

        {/* -- 10. HOW IT WORKS --------------------------------------------─-- */}
        <ServiceJourneyRow
          eyebrow="HOW IT WORKS"
          headline="From Technical Discovery to Production, 5 Stages."
          lead="Every project follows a disciplined process. There are no mid-project surprises. We eliminate scope debates. You get a clear path to a working system in production."
          stages={JOURNEY_STAGES}
        />

        {/* -- 11. PRICING ---------------------------------------------------- */}
        <PricingTiers
          eyebrow="PRICING"
          headline="Magento development services, each quoted at one fixed price."
          lead="Three common Magento projects. Each gets a fixed price per phase after discovery, agreed in writing before work starts. Scope drives price, so we audit technical requirements first."
          tiers={PRICING_TIERS}
        />

        {/* -- 12. TESTIMONIALS --------------------------------------------─-- */}
        <TestimonialsSection
          region="us"
          eyebrow="WHAT CLIENTS SAY"
          headline="4.9/5 on Google across 500+ projects. Real results from real businesses."
        />

        {/* -- 12b. HIRE MAGENTO DEVELOPERS. ----------------------------------- */}
        <section className="py-14 md:py-20 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">HIRE MAGENTO DEVELOPERS</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F0F12] mb-5 max-w-3xl">Hire Magento developers for Magento 2 and Adobe Commerce</h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="text-[#3A3A40] leading-relaxed space-y-4">
                <p>
                  Magento architecture demands careful execution. Bad technical decisions compound over time. When you{' '}
                  <strong>hire Magento developers</strong> through FactoryJet, you work directly with senior engineers. As a Magento enterprise development company, we deploy Magento 2 and Adobe Commerce stores at scale. We never assign junior generalists to your budget. Our dedicated team owns architecture, code, and speed end to end.
                </p>
                <p>
                  For ongoing capacity, hire a dedicated Magento expert on a monthly retainer. We handle module development, version upgrades, and performance tuning. For broader project requirements, review our{' '}
                  <Link href="/services/ecommerce-development" className="text-[#B23E13] font-medium underline underline-offset-2">ecommerce development services</Link>.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E0] bg-white p-7">
                <h3 className="text-xl font-bold text-[#0F0F12] mb-3">When US teams hire a Magento developer.</h3>
                <ul className="space-y-2.5 text-[#3A3A40] text-[15px]">
                  <li>• Building or replatforming on Magento 2 / Adobe Commerce.</li>
                  <li>• Migrating from Magento 1 before it costs you sales.</li>
                  <li>• Custom module &amp; B2B workflow development.</li>
                  <li>• Performance, security &amp; Core Web Vitals rescue.</li>
                </ul>
                <Link
                  href="https://calendly.com/bhavesh-factoryjet/30min"
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-[#B23E13] px-6 py-3 text-white font-semibold hover:bg-[#d94d20] transition-colors"
                >
                  Talk to the Founder →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* -- 13. FAQ -------------------------------------------------------- */}
        <FAQ
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          headline="Everything US Businesses Ask About Magento Development."
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        {/* Related Reading, internal linking to blog posts */}
        <section className="py-10 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">Related Reading</p>
            <h2 className="text-2xl font-bold text-[#0F0F12] mb-6">Keep learning before you commit</h2>
            <div className="grid grid-cols-1">
              <a href="/blog/shopify-vs-woocommerce-us-small-business-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Shopify vs WooCommerce for US small businesses.</p>
              </a>
            </div>
          </div>
        </section>

        {/* -- 14. FINAL CTA -------------------------------------------------- */}
        <FinalCTA
          variant="dark"
          eyebrow="GET STARTED"
          headline="Ready to talk Magento?"
          sub="Book a 30 to 45 minute technical consultation. We review your architecture and audit technical requirements. You receive a fixed-price proposal within 3 business days. There is zero obligation."
          primaryCta={{ label: 'Book Your Free Technical Consultation', modal: true, region: 'us' }}
          secondaryCta={{ label: 'View Our E-Commerce Work', href: '/portfolio' }}
          objectionHandler="No commitment required. Fixed-price proposal delivered within 3 business days."
        />
      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
