import type { Metadata } from 'next';
import Link from 'next/link';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import { twinAlternates } from '@/data/hreflangMap';

import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import Hero from '@/components/v2/Hero';
import HeroInlineForm from '@/components/HeroInlineForm';
import LogoBar from '@/components/v2/LogoBar';
import ServiceExplanation from '@/components/v2/ServiceExplanation';
import StrategicDarkSection from '@/components/v2/StrategicDarkSection';
import IndustriesGrid from '@/components/v2/IndustriesGrid';
import ServiceJourneyRow, { type ServiceJourneyStage } from '@/components/v2/ServiceJourneyRow';
import BoringStatsRow from '@/components/v2/BoringStatsRow';
import ComparisonTable, { CompareIcon } from '@/components/v2/ComparisonTable';
import PricingTiers from '@/components/v2/PricingTiers';
import FAQ from '@/components/v2/FAQ';
import FinalCTA from '@/components/v2/FinalCTA';
import MidPageCTA from '@/components/v2/MidPageCTA';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

/* ----------------------------------------------------------------------------─
   SEO / Metadata (US volumes from the Dec 2026 research, all-terms-scored.csv)
   Primary:   "woocommerce developer" (260/mo)
              "woocommerce development services" (210/mo)
              "woocommerce development company" (170/mo)
   Secondary: "hire woocommerce developer" · "woocommerce development agency"
              "woocommerce agency" · "woocommerce web design" · "woocommerce experts"
              "woocommerce netsuite integration" · "woocommerce checkout customization"
   Search Console phrases kept in title/H2s: "woocommerce development agency usa",
              "woocommerce website developers in usa", "custom woocommerce development in usa"
--------------------------------------------------------------------------─-- */

const PAGE_TITLE = 'WooCommerce Development Agency USA: Custom Stores | FactoryJet';
const PAGE_DESCRIPTION =
  'WooCommerce development services for US stores: custom builds, B2B wholesale pricing, plugins and ERP sync. Most go live in 3 to 5 weeks, fixed quote upfront.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://factoryjet.com/services/woocommerce-development',
    images: [
      {
        url: 'https://factoryjet.com/og-default.png',
        width: 1200,
        height: 630,
        alt: 'WooCommerce Development Services: FactoryJet',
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
    canonical: 'https://factoryjet.com/services/woocommerce-development',
    languages: twinAlternates['woocommerce'],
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
  '@id': 'https://factoryjet.com/services/woocommerce-development#webpage',
  url: 'https://factoryjet.com/services/woocommerce-development',
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'WooCommerce Development Services',
  description:
    'Custom WooCommerce store development, plugin development, theme customization, and integrations for US e-commerce businesses. Fixed-price projects, senior developers.',
  provider: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
  areaServed: [{ '@type': 'Country', name: 'United States' }],
  serviceType: 'WooCommerce Development',
};

/** Single source of truth for the breadcrumb trail. Feeds BOTH the visible
 *  <Breadcrumbs> component and the BreadcrumbList JSON-LD below, so the two
 *  can never drift into showing a different path than the schema claims. */
const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: 'https://factoryjet.com' },
  { name: 'Services', url: 'https://factoryjet.com/services' },
  { name: 'WooCommerce Development', url: 'https://factoryjet.com/services/woocommerce-development' },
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
    title: 'Discovery Call',
    description:
      'A 30-minute call to review your store requirements. We discuss catalog size, third-party integrations, and revenue goals. You receive a fixed-price proposal before committing.',
  },
  {
    number: '02',
    title: 'Design & Architecture',
    description:
      'We design the theme and user experience first. You approve wireframes and design before coding begins. For plugin development, we document data models and hook architecture up front. This prevents surprises mid-build.',
  },
  {
    number: '03',
    title: 'Development & Integration',
    description:
      'Senior developers build your store on a private staging server. We integrate payment gateways and shipping APIs. We build custom checkout flows and test every integration in isolation.',
  },
  {
    number: '04',
    title: 'QA & Performance Testing',
    description:
      'We test every checkout step on desktop and mobile. We test edge cases like variable products, backorders, and partial fulfillment. We run Core Web Vitals audits before launch clearance.',
  },
  {
    number: '05',
    title: 'Launch + 30-Day Support',
    description:
      'We deploy to production and verify live payment processing. We monitor server logs and orders for 48 hours. Every build includes 30 days of direct developer support. You reach the team that built your store directly.',
  },
];

/* Only published, verified case studies from src/data/case-studies. Both run on
   Commerceflo, not WooCommerce, and the cards say so. */
const PROOF_CASES = [
  {
    client: 'Belle Maison',
    market: 'Wholesale distributor',
    platform: 'Built on Commerceflo',
    what: 'One storefront for retail shoppers and trade buyers. Trade accounts log in, see their own prices, and turn a quote into an order without anyone retyping it.',
    href: '/case-studies/belle-maison-ecommerce-success',
  },
  {
    client: 'GPSUK',
    market: 'Promotional products supplier',
    platform: 'Built on Commerceflo',
    what: 'A B2B storefront for a supplier whose buyers reorder branded stock. Trade accounts browse the catalogue, get account pricing, and move from quote to order online.',
    href: '/case-studies/gpsuk-promotional-products',
  },
] as const;

/* Who we build WooCommerce stores for. Replaces IndustriesGrid's default
   showcase, which renders unverified "+38% / +52%" result stats on a dark band. */
const WOO_SECTORS = [
  { name: 'Content-led brands', description: 'You already publish recipes, guides or reviews on WordPress and want the shop on the same site, so content and products share one login and one SEO footprint.' },
  { name: 'WooCommerce B2B and wholesale stores', description: 'Role-based pricing, hidden retail prices, bulk order forms, purchase orders and net terms, built with hooks and filters so updates never undo them.' },
  { name: 'Subscription businesses', description: 'Replenishment products, boxes and memberships on WooCommerce Subscriptions, with pause, skip and upgrade flows your customers can run themselves.' },
  { name: 'Makers with complex products', description: 'Furniture, apparel and made-to-order goods with configurators, conditional options and pricing that changes with every choice.' },
  { name: 'Stores leaving Shopify', description: 'A Shopify to WooCommerce migration moves products, customers, orders and every old URL over with 301 redirects, and replaces Shopify apps with plugins or custom code.' },
  { name: 'Slow or broken stores', description: 'An audit of hosting, caching, plugins and checkout, then a fixed-price list of fixes. Often cheaper than a rebuild.' },
] as const;

/* Hero card data (2026-12-04). Every fact is already on this page: build times
   from the short-answer paragraph, the ERP list and sync direction from the ERP
   FAQ, the B2B features from the B2B FAQs. No new claims. */
const HERO_TIMELINES = [
  { scope: 'Custom-theme store', weeks: '3-5 weeks', from: 3, to: 5 },
  { scope: 'Subscriptions, B2B pricing or a migration', weeks: '5-8 weeks', from: 5, to: 8 },
  { scope: 'Fully custom or headless', weeks: '8-14 weeks', from: 8, to: 14 },
] as const;

const HERO_STORE_FEATURES = ['Prices by user role', 'Quote request forms', 'Net payment terms'] as const;
const HERO_ERP_SYSTEMS = ['QuickBooks Online', 'NetSuite', 'Xero', 'Sage'] as const;

const STATS = [
  {
    value: '3-5 weeks',
    label: 'for a custom-theme WooCommerce store.',
    microcopy: '5-8 weeks with subscriptions, B2B pricing or a migration.',
    categoryLabel: 'TIMELINE.',
  },
  {
    value: '500+',
    label: 'projects delivered since 2014.',
    microcopy: 'Fixed price per phase, paid in milestones, and you own the code.',
    categoryLabel: 'TRACK RECORD.',
  },
  {
    value: '97%',
    label: 'of projects delivered on time or early.',
    microcopy: '4.9 average client rating.',
    categoryLabel: 'ON-TIME DELIVERY.',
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
    feature: 'Senior WooCommerce developers.',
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
    feature: 'Custom theme design (not a template).',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="no" />,
    ],
  },
  {
    feature: 'Core Web Vitals / performance optimization.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="no" />,
    ],
  },
  {
    feature: 'Payment & shipping integrations.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="yes" />,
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
    feature: 'fixed price, confirmed before any work starts.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="no" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
  {
    feature: 'Full code ownership, no lock-in.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="yes" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="off" kind="partial" />,
    ],
  },
  {
    feature: 'WooCommerce hooks/filters (no core edits).',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="off" kind="no" />,
    ],
  },
];

const PRICING_TIERS = [
  {
    name: 'Custom Store',
    priceRange: 'Get a quote',
    description:
      'A WooCommerce store built on a custom theme. We do not use generic templates. We design for your products and customers. We configure servers for speed and high order volume.',
    features: [
      'Custom theme design, not a premium template.',
      'Your product catalog configured and uploaded.',
      'Payment gateway setup (Stripe, PayPal, Authorize.Net).',
      'Shipping carrier integration (UPS, USPS, FedEx).',
      'Mobile-first design, Core Web Vitals optimized.',
      'WooCommerce SEO, product schema, sitemaps, canonical.',
      '30-day post-launch support.',
    ],
    cta: { label: 'Get a Free Quote', modal: true, region: 'us' },
  },
  {
    name: 'Custom Plugin',
    priceRange: 'Get a quote',
    description:
      `A custom plugin built for your business. We add features that existing extensions cannot provide. We use standard hooks and filters. We never edit core WordPress files.`,
    features: [
      'Custom WooCommerce plugin architecture.',
      'Proper use of WooCommerce hooks and filters.',
      'Admin settings UI if needed.',
      'Compatibility testing across WooCommerce versions.',
      'PHPDoc inline documentation.',
      'Works with existing plugins, no conflicts.',
      'WordPress.org submission-ready if needed.',
      '30-day post-launch support.',
    ],
    cta: { label: 'Get a Plugin Quote', modal: true, region: 'us' },
    popular: true,
  },
  {
    name: 'Enterprise or B2B Store',
    priceRange: 'Talk to the founder',
    description:
      'Enterprise WooCommerce development for stores with advanced commerce workflows. We build custom checkout flows, B2B wholesale pricing, and recurring subscriptions. We connect ERP and warehouse systems for live sync.',
    features: [
      'Custom checkout flow and order management.',
      'B2B pricing rules and wholesale user roles.',
      'Subscription or membership functionality.',
      'ERP / CRM / inventory system integration.',
      'Custom product types or configurators.',
      'Advanced shipping rules and rate calculation.',
      'High-performance hosting configuration.',
      '30-day post-launch support.',
    ],
    cta: { label: 'Get a Custom Quote', modal: true, region: 'us' },
  },
] as const;

/* ─-- FAQ Categories ----------------------------------------------------─-- */
const FAQ_CATEGORIES = [
  { key: 'platform',    label: 'Platform & Technology' },
  { key: 'development', label: 'Development Work' },
  { key: 'performance', label: 'Performance & SEO' },
  { key: 'cost',        label: 'Cost & Pricing' },
  { key: 'factoryjet',  label: 'Working with FactoryJet' },
];

const FAQ_ITEMS = [
  // -- Platform & Technology ----------------------------------------------
  {
    question: 'Is WooCommerce free, and how much does WooCommerce cost to run?',
    answer: `WooCommerce core is free and open source, so WooCommerce pricing for the software itself is zero. Your running costs come from hosting, domain registration, and any premium plugins. A basic store runs on a modest annual hosting budget. Custom store builds are fixed-price projects quoted up front. You pay hosting directly to your provider.`,
    category: 'platform',
  },
  {
    question: 'What is the difference between WooCommerce and Shopify?',
    answer: `WooCommerce runs on WordPress. You control your hosting, your customer data, and your code. There are zero platform transaction fees. Shopify is a hosted SaaS platform with lower technical maintenance. However, Shopify charges monthly subscription fees plus transaction fees. WooCommerce gives you full ownership. Shopify provides hosted simplicity.`,
    category: 'platform',
  },
  {
    question: 'WooCommerce or Shopify for a growing direct-to-consumer brand?',
    answer: 'For most growing consumer brands, Shopify, because hosting and platform updates are handled for you. WooCommerce is the better choice when your shop sits inside a content-heavy WordPress site, when you must host data on your own servers, or when you have a WordPress developer on staff. FactoryJet builds on both, so we recommend the one that fits. Our Shopify vs WooCommerce comparison covers fees, speed and B2B side by side.',
    answerContent: (
      <>
        {'For most growing consumer brands, Shopify, because hosting and platform updates are handled for you. WooCommerce is the better choice when your shop sits inside a content-heavy WordPress site, when you must host data on your own servers, or when you have a WordPress developer on staff. FactoryJet builds on both, so we recommend the one that fits. Our '}
        <Link href="/comparisons/shopify-vs-woocommerce" className="font-medium text-[#B23E13] underline underline-offset-2">Shopify vs WooCommerce comparison</Link>
        {' covers fees, speed and B2B side by side.'}
      </>
    ),
    category: 'platform',
  },
  {
    question: 'What hosting does WooCommerce need?',
    answer: `WooCommerce requires dedicated server resources. We recommend at least 2GB of RAM and PHP 8.1+ with OPcache. For most stores, managed hosts like WP Engine, Kinsta, or SiteGround work well. High-volume stores benefit from VPS setups with Redis object caching. Cheap shared hosting is too slow for commerce.`,
    category: 'platform',
  },
  {
    question: 'Can WooCommerce handle subscriptions and recurring billing?',
    answer: `Yes, WooCommerce Subscriptions adds recurring billing and subscription product types. It manages customer renewals, prorated upgrades, and payment retries. It supports Stripe, PayPal, and Authorize.Net. We also build custom subscription plugins for usage-based billing and hybrid product boxes.`,
    category: 'platform',
  },
  {
    question: 'Is WooCommerce good for B2B e-commerce?',
    answer: `WooCommerce handles B2B commerce well with the right extensions or custom code. Common setups include wholesale pricing tiers by user role, set with a tiered pricing plugin, a dynamic pricing plugin or custom code, and hidden retail prices. We build custom quote request forms and net payment terms. We also configure minimum order quantities and company accounts. We write custom code to match your exact sales rules.`,
    category: 'platform',
  },

  // -- Development Work --------------------------------------------------─
  {
    question: 'What is a WooCommerce custom plugin?',
    answer: `A custom plugin adds unique features without modifying core files. Plugins create new product types, custom checkout fields, and wholesale pricing rules. They also calculate custom shipping rates and connect external APIs. Custom plugins use official hooks and filters. They survive WordPress core updates without breaking.`,
    category: 'development',
  },
  {
    question: 'Can you integrate WooCommerce with my ERP or accounting system?',
    answer: `Yes, WooCommerce ERP integration is core to our work. Common jobs include a WooCommerce QuickBooks Online integration and a WooCommerce NetSuite integration, and we also connect Xero and Sage. Integrations sync orders from WooCommerce to your ERP. They sync inventory levels and pricing back to your store. We build direct REST API and webhook integrations.`,
    category: 'development',
  },
  {
    question: 'Can you customize the WooCommerce checkout?',
    answer: `Yes, WooCommerce checkout customization is a frequent request. We remove unnecessary checkout fields to reduce cart friction. We add one-step checkout flows, address autocomplete, and order notes. We also integrate buy-now-pay-later options like Klarna and Affirm. All changes use standard WooCommerce hooks.`,
    category: 'development',
  },
  {
    question: 'Which WooCommerce developers are good with product configurators and complex variations?',
    answer: `FactoryJet builds both. Variable products are native to WooCommerce, and for complex catalogs we build custom product configurators that handle hundreds of color, size and material combinations, with conditional variant logic and custom swatch pickers. We have also rebuilt a WooCommerce quote catalog where buyers choose a color and a branding method, enter a quantity and add the item to a quote list. This suits apparel, furniture and custom manufacturing.`,
    category: 'development',
  },
  {
    question: 'Can you add wholesale or B2B pricing to an existing WooCommerce store?',
    answer: `Yes, we frequently add B2B pricing to existing stores. For simple needs, user-role pricing plugins handle the rules. For complex needs, we write custom plugins. These support customer-specific contract prices and tiered volume discounts. We audit your catalog and propose the right technical approach.`,
    category: 'development',
  },
  {
    question: 'Which agency builds custom WooCommerce stores with wholesale pricing and ERP integration?',
    answer: 'FactoryJet builds custom WooCommerce stores with wholesale pricing and ERP integration as one project. We set prices by user role, add customer-specific contract prices, hide retail prices, and build quote request forms and net payment terms. The store sends orders to QuickBooks Online, Xero, NetSuite or Sage and pulls stock levels and prices back. A store with B2B pricing takes 5 to 8 weeks, at one fixed price. See our ecommerce ERP integration service for the systems we connect.',
    answerContent: (
      <>
        {'FactoryJet builds custom WooCommerce stores with wholesale pricing and ERP integration as one project. We set prices by user role, add customer-specific contract prices, hide retail prices, and build quote request forms and net payment terms. The store sends orders to QuickBooks Online, Xero, NetSuite or Sage and pulls stock levels and prices back. A store with B2B pricing takes 5 to 8 weeks, at one fixed price. See our '}
        <Link href="/services/ecommerce-erp-integration" className="font-medium text-[#B23E13] underline underline-offset-2">ecommerce ERP integration service</Link>
        {' for the systems we connect.'}
      </>
    ),
    category: 'development',
  },

  // -- Performance & SEO ------------------------------------------------─
  {
    question: 'Why is my WooCommerce store slow?',
    answer: `WooCommerce stores slow down for several common reasons. Cheap shared hosting lacks required RAM. Missing Redis object caching causes redundant database queries. Bloated plugins and unoptimized product images add heavy load. Our WooCommerce speed audit pinpoints exact bottlenecks. We fix them through server tuning, caching, and code cleanup.`,
    category: 'performance',
  },
  {
    question: 'Does WooCommerce have good SEO?',
    answer: `WooCommerce has strong organic SEO foundations. It provides clean URLs, category taxonomy, and XML sitemaps. The WordPress blogging engine offers a major content advantage over Shopify. We configure product schema markup, canonical tags, and clean pagination. This prevents duplicate content across product variants.`,
    category: 'performance',
  },
  {
    question: 'Can you improve the Core Web Vitals of my WooCommerce store?',
    answer: `Yes, Core Web Vitals optimization is standard in our builds. We fix Largest Contentful Paint by optimizing hero images and deferring scripts. We eliminate layout shift by reserving space for dynamic content. We improve interaction speed by trimming heavy plugin scripts. We verify improvements with before and after Lighthouse scores.`,
    category: 'performance',
  },
  {
    question: 'Should I use a page builder like Elementor with WooCommerce?',
    answer: `Page builders like Elementor add significant JavaScript and CSS weight. That overhead can hurt page speed and Core Web Vitals. If design flexibility is your priority, Elementor can work with careful caching. If conversion speed is your top priority, custom themes perform much better. We build custom lightweight themes for performance-focused brands.`,
    category: 'performance',
  },

  // -- Cost & Pricing ----------------------------------------------------─
  {
    question: 'How much does WooCommerce development cost compared to Shopify development?',
    answer: `Agencies charge $3,000 to $100,000 for a WordPress or WooCommerce site, according to WebFX, and a fully custom Shopify store build typically costs $8,000 to $35,000, according to CartCoders. So upfront costs overlap for custom builds on either platform. The ongoing cost difference is where WooCommerce shines. WooCommerce requires only web hosting fees, with zero platform cuts. Shopify charges monthly subscription fees and platform transaction cuts. FactoryJet quotes all projects at a fixed price up front.`,
    category: 'cost',
  },
  {
    question: 'What plugins do I need to buy for a WooCommerce store?',
    answer: `Required plugins depend on your store features. Most stores need Stripe for payments and WooCommerce Shipping for carrier rates. Both are free. SEO plugins like Yoast or RankMath carry small annual fees. Optional extensions like Subscriptions or Bookings require annual licenses from Woo. We recommend only the extensions your store needs.`,
    category: 'cost',
  },
  {
    question: 'WooCommerce vs Shopify: how do the development and ongoing costs compare?',
    answer: `Initial development costs are comparable across both platforms. Both require thoughtful design, catalog setup, and custom testing. However, ongoing software costs diverge quickly. WooCommerce charges no platform commission fees. Shopify charges monthly tier fees and third-party app subscriptions. High-volume merchants save thousands each year on WooCommerce.`,
    category: 'cost',
  },
  {
    question: 'How much does a custom WooCommerce B2B store cost to build?',
    answer: 'Published 2026 agency guides give three bands. A plugin-based wholesale setup costs about $13,000 to $33,000, according to Kolonell. A custom WooCommerce B2B build costs $50,000 to $100,000 in the CMSMinds 2026 cost guide. ERP integration adds about $5,000 to $15,000, per Elsner. These are market ranges, not FactoryJet prices. Our WooCommerce B2B store cost guide gives the source for every number.',
    answerContent: (
      <>
        {'Published 2026 agency guides give three bands. A plugin-based wholesale setup costs about $13,000 to $33,000, according to Kolonell. A custom WooCommerce B2B build costs $50,000 to $100,000 in the CMSMinds 2026 cost guide. ERP integration adds about $5,000 to $15,000, per Elsner. These are market ranges, not FactoryJet prices. Our '}
        <Link href="/blog/woocommerce-b2b-store-cost-2026" className="font-medium text-[#B23E13] underline underline-offset-2">WooCommerce B2B store cost guide</Link>
        {' gives the source for every number.'}
      </>
    ),
    category: 'cost',
  },

  // -- Working with FactoryJet --------------------------------------------─
  {
    question: 'Do you work with existing WooCommerce stores or only new builds?',
    answer: `We handle both new store builds and existing store enhancements. Much of our work involves speeding up slow stores and fixing buggy plugins. We also add B2B pricing, new payment gateways, and ERP integrations. We start with a technical audit and deliver a fixed-price proposal before starting.`,
    category: 'factoryjet',
  },
  {
    question: 'Can you migrate my store from Shopify to WooCommerce?',
    answer: `Yes, a migration from Shopify to WooCommerce is a frequent project. We export products, customer accounts, and past order history. We configure 301 redirects for every old URL to protect organic search rankings. We rebuild your storefront theme on WordPress and replace Shopify apps with native plugins. We provide a complete fixed price before work begins.`,
    category: 'factoryjet',
  },
  {
    question: 'Who can migrate a WooCommerce store to Shopify without losing SEO rankings?',
    answer: 'FactoryJet does this as a registered Shopify Partner that also builds WooCommerce stores. We show you a full URL-by-URL redirect map before launch, keep your Yoast or Rank Math titles, move reviews and customer accounts, and watch Search Console after DNS moves. Ask any agency to show you its redirect sheet first. Our WooCommerce to Shopify migration page covers the full process.',
    answerContent: (
      <>
        {'FactoryJet does this as a registered Shopify Partner that also builds WooCommerce stores. We show you a full URL-by-URL redirect map before launch, keep your Yoast or Rank Math titles, move reviews and customer accounts, and watch Search Console after DNS moves. Ask any agency to show you its redirect sheet first. Our '}
        <Link href="/replatforming/woocommerce-to-shopify" className="font-medium text-[#B23E13] underline underline-offset-2">WooCommerce to Shopify migration page</Link>
        {' covers the full process.'}
      </>
    ),
    category: 'factoryjet',
  },
  {
    question: 'Will I be able to manage my WooCommerce store myself after launch?',
    answer: `Yes, the WooCommerce admin dashboard is simple and intuitive. You can add new products, update prices, and process customer orders easily. You can issue refunds, create coupons, and publish blog articles without writing code. We provide full team training after launch so you feel confident managing operations.`,
    category: 'factoryjet',
  },
  {
    question: 'Do you offer WooCommerce maintenance and support packages?',
    answer: `Yes, we provide monthly maintenance retainers. Our retainers cover core WordPress updates, WooCommerce updates, and plugin compatibility testing. We run daily off-site backups with tested restore procedures. We also monitor uptime and conduct regular security scans. Every build includes 30 days of complimentary post-launch support.`,
    category: 'factoryjet',
  },
  {
    question: 'How do I get started with FactoryJet WooCommerce development?',
    answer: `Book a 30-minute discovery call with our founder. We review your catalog size, required integrations, and project timeline. For existing stores, we run a quick technical audit. We follow up with a detailed, fixed-price proposal within 48 hours. There is zero sales pressure. We simply determine if our team is the right fit.`,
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

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How FactoryJet builds your WooCommerce store',
  description: 'Our process for delivering custom WooCommerce stores, typically 3 to 14 weeks depending on scope.',
  totalTime: 'P98D',
  // Derived from JOURNEY_STAGES (the visible process section) so schema and page
  // cannot drift. The old steps described a 7-day Next.js website build.
  step: JOURNEY_STAGES.map((stage, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: stage.title,
    text: stage.description,
  })),
};

/* ----------------------------------------------------------------------------─
   Page
--------------------------------------------------------------------------─-- */

export default function WoocommerceDevelopmentPage() {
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
        formSlot={<HeroInlineForm region="us" source="us_services_woocommerce_development_hero" />}
          eyebrow="CUSTOM STORES · B2B · PLUGINS · ERP SYNC"
          headline="WooCommerce development agency for US stores and B2B wholesalers."
          lead="FactoryJet is a WooCommerce development company for US businesses that need custom stores, wholesale pricing, plugins and ERP sync. Most custom stores go live in 3 to 5 weeks. You get a fixed quote before work starts, you own every line of code, and the team that built your store supports it after launch."
          secondaryCta={{ label: 'See case studies', href: '/case-studies' }}
          trustItems={[
            'Fixed quote before work starts',
            '97% delivered on time or early',
            '30 days of support included',
          ]}
          rightSlot={
            /* Store-to-ERP card (2026-12-04). One bright element: a wholesale
               WooCommerce store and the ERP it syncs with, then the three build
               times on one 0 to 14 week scale. Facts from HERO_* above; lines and
               bars are aria-hidden, every label stays as text. */
            <div className="w-full rounded-2xl border border-fj-neutral-200 bg-white p-5 sm:p-7">
              <p
                className="font-fj-mono font-medium uppercase text-[#B23E13]"
                style={{ fontSize: '11px', letterSpacing: '0.14em' }}
              >
                A WHOLESALE WOOCOMMERCE BUILD
              </p>
              <p className="mt-3 font-fj-display text-[1.375rem] font-bold leading-[1.2] tracking-[-0.02em] text-fj-ink">
                Your store and your ERP, kept in sync.
              </p>

              <div className="mt-5 grid grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)]">
                <div className="rounded-xl border border-fj-neutral-200 bg-fj-cream min-w-0 p-2.5 sm:p-3">
                  <p className="font-fj-body text-[0.75rem] font-semibold leading-snug text-fj-ink sm:text-[0.8125rem]">WooCommerce store</p>
                  <ul className="mt-2 space-y-1">
                    {HERO_STORE_FEATURES.map((f) => (
                      <li key={f} className="font-fj-body text-[11px] leading-snug text-fj-neutral-600 sm:text-[0.75rem]">{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-center font-fj-mono text-[11px] text-fj-neutral-600">Orders</p>
                    <span aria-hidden="true" className="relative mt-1 block h-[2px] bg-[#F05A28]">
                      <span className="absolute -right-[1px] -top-[4px] h-0 w-0 border-y-[5px] border-l-[7px] border-y-transparent border-l-[#F05A28]" />
                    </span>
                  </div>
                  <div>
                    <span aria-hidden="true" className="relative block h-[2px] bg-fj-neutral-400">
                      <span className="absolute -left-[1px] -top-[4px] h-0 w-0 border-y-[5px] border-r-[7px] border-y-transparent border-r-fj-neutral-400" />
                    </span>
                    <p className="mt-1 text-center font-fj-mono text-[11px] leading-tight text-fj-neutral-600">Stock and prices</p>
                  </div>
                </div>
                <div className="rounded-xl border border-fj-neutral-200 bg-white min-w-0 p-2.5 sm:p-3">
                  <p className="font-fj-body text-[0.75rem] font-semibold leading-snug text-fj-ink sm:text-[0.8125rem]">ERP or accounting</p>
                  <ul className="mt-2 space-y-1">
                    {HERO_ERP_SYSTEMS.map((f) => (
                      <li key={f} className="font-fj-body text-[11px] leading-snug text-fj-neutral-600 sm:text-[0.75rem]">{f}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 font-fj-body text-[0.8125rem] font-semibold text-fj-ink">How long a build takes</p>
              <ul className="mt-1 divide-y divide-fj-neutral-100 border-y border-fj-neutral-100">
                {HERO_TIMELINES.map((row) => (
                  <li key={row.scope} className="py-2.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="min-w-0 font-fj-body text-[0.8125rem] text-fj-neutral-600">{row.scope}</p>
                      <p className="shrink-0 font-fj-display text-[0.9375rem] font-bold tabular-nums tracking-[-0.02em] text-[#B23E13]">
                        {row.weeks}
                      </p>
                    </div>
                    <span aria-hidden="true" className="relative mt-1.5 block h-[5px] rounded-full bg-fj-neutral-100">
                      <span
                        className="absolute inset-y-0 rounded-full bg-[#F05A28]"
                        style={{ left: `${(row.from / 14) * 100}%`, width: `${((row.to - row.from) / 14) * 100}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="mt-1.5 flex justify-between font-fj-mono text-[11px] tabular-nums text-fj-neutral-600">
                <span>Week 0</span>
                <span>7</span>
                <span>14</span>
              </div>
              <p className="mt-4 font-fj-body text-[0.8125rem] leading-relaxed text-fj-neutral-600">
                Every customization uses WooCommerce hooks and filters, so updates do not break it.
              </p>
            </div>
          }
        />

        {/* -- 2. LOGO BAR ---------------------------------------------------- */}
        <LogoBar tagline="500+ projects delivered since 2014" />

        {/* ── 2. SHORT ANSWER + PROOF ──────────────────────────────────────── */}
        {/* Replaces the hero image band and BigThreeTrustBlock (whose showcase
            variant hardcodes "7-day delivery", contradicting the 3-5 week store
            timeline). Proof is only published case studies plus a verbatim quote,
            and it says plainly that those stores run on Commerceflo, not WooCommerce. */}
        <section className="border-y border-fj-neutral-200 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1120px] px-6 md:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="fj-eyebrow">THE SHORT ANSWER</p>
                <h2 className="mt-3 font-fj-display text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em] text-fj-ink">
                  WooCommerce website developers in USA: what you get
                </h2>
                <p
                  data-speakable
                  className="mt-5 font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600"
                >
                  As a WooCommerce agency, FactoryJet designs, builds and supports custom WooCommerce stores and plugins for US businesses. A custom-theme store takes 3 to 5 weeks. A store with subscriptions, B2B pricing or a migration takes 5 to 8 weeks. Fully custom or headless builds take 8 to 14 weeks. Every customization uses WooCommerce hooks and filters, so updates do not break it. You get one fixed price after a free call, and every build includes 30 days of support from the developers who built it.
                </p>
                <p className="mt-4 font-fj-body text-[1rem] leading-[1.7] text-fj-neutral-600">
                  Still deciding on a platform? Read{' '}
                  <Link href="/blog/shopify-vs-woocommerce-us-small-business-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                    Shopify vs WooCommerce for US small businesses
                  </Link>
                  , our{' '}
                  <Link href="/comparisons/shopify-vs-woocommerce" className="font-medium text-[#B23E13] underline underline-offset-2">
                    Shopify vs WooCommerce platform comparison
                  </Link>
                  , or compare{' '}
                  <Link href="/services/shopify-development" className="font-medium text-[#B23E13] underline underline-offset-2">
                    Shopify development
                  </Link>
                  . Moving an existing store? See{' '}
                  <Link href="/replatforming/woocommerce-to-shopify" className="font-medium text-[#B23E13] underline underline-offset-2">
                    WooCommerce to Shopify migration
                  </Link>
                  . For a WooCommerce SEO agency after launch, with WooCommerce SEO experts who know the store's templates, see{' '}
                  <Link href="/services/ecommerce-seo" className="font-medium text-[#B23E13] underline underline-offset-2">
                    ecommerce SEO
                  </Link>
                  , which covers WooCommerce product and category pages. For WooCommerce ERP integration with NetSuite, SAP, Dynamics 365 or Odoo, see{' '}
                  <Link href="/services/ecommerce-erp-integration" className="font-medium text-[#B23E13] underline underline-offset-2">
                    ecommerce ERP integration
                  </Link>
                  .
                </p>

                <figure className="mt-8 rounded-2xl border border-fj-neutral-200 bg-fj-cream p-6 md:p-7">
                  <blockquote className="font-fj-display text-[1.125rem] font-semibold leading-[1.45] tracking-[-0.01em] text-fj-ink">
                    &ldquo;We were live in 6 days, I genuinely did not believe that was possible. The design is stunning, the WhatsApp integration brings in inquiries every day, and the site has stayed lightning fast.&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <img
                      src="/images/testimonials/ricky-belle-maison-128.webp"
                      alt="Ricky B., founder of Belle Maison"
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    <span className="font-fj-body text-[0.875rem] leading-snug text-fj-neutral-600">
                      <strong className="font-semibold text-fj-ink">Ricky B.</strong>, Founder, Belle Maison
                      <br />
                      Store built by FactoryJet on Commerceflo, not WooCommerce.
                    </span>
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-5">
                <p className="fj-eyebrow">COMMERCE WORK WE HAVE PUBLISHED</p>
                <div className="mt-4 space-y-4">
                  {PROOF_CASES.map((c) => (
                    <Link
                      key={c.client}
                      href={c.href}
                      className="block rounded-2xl border border-fj-neutral-200 bg-fj-cream p-6 transition-colors hover:border-[#F05A28]"
                    >
                      <p className="font-fj-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#B23E13]">
                        {c.market}
                      </p>
                      <p className="mt-2 font-fj-display text-[1.25rem] font-bold tracking-[-0.02em] text-fj-ink">
                        {c.client}
                      </p>
                      <p className="mt-2 font-fj-body text-[0.9375rem] leading-relaxed text-fj-neutral-600">{c.what}</p>
                      <p className="mt-3 font-fj-body text-[0.8125rem] font-semibold text-fj-ink">
                        {c.platform} &middot; Read the case study <span aria-hidden="true">&rarr;</span>
                      </p>
                    </Link>
                  ))}
                </div>
                <p className="mt-5 font-fj-body text-[0.875rem] leading-relaxed text-fj-neutral-600">
                  500+ projects delivered since 2014<ClutchRatingLink prefix=". " />.{' '}
                  <Link href="/case-studies" className="font-medium text-[#B23E13] underline underline-offset-2">
                    See all case studies
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* -- 4. WHAT WE BUILD --------------------------------------------─-- */}
        <ServiceExplanation
          eyebrow="WHAT WE BUILD"
          headline="Custom WooCommerce development in USA, for stores that outgrow plugins"
          lead="Most stores outgrow off-the-shelf plugins. Generic extensions solve part of the problem, leaving awkward workarounds. Custom engineering closes that gap. Here is what we build."
          body={
            <>
              <p>
                Custom WooCommerce theme development comes first. We design and build every theme from scratch. We never use generic templates that look like competitors. Your theme is purpose-built for your product catalog and conversion goals. It is mobile-first, fast, and ready for high traffic.
              </p>

              <p>
                WooCommerce plugin development handles unique business logic. We build custom shipping rate calculators and dynamic product configurators. We create wholesale pricing engines with customer-specific contract rates, which is dynamic pricing for WooCommerce done in code instead of stacked plugins. We also build ERP sync plugins to keep stock levels accurate. All plugins use standard hooks and filters so updates never break your store.
              </p>

              <div className="overflow-hidden rounded-xl border border-fj-neutral-200 bg-white shadow-sm">
                <div className="border-b border-fj-neutral-100 px-6 py-3">
                  <p
                    className="font-fj-mono font-medium uppercase text-fj-neutral-400"
                    style={{ fontSize: '10px', letterSpacing: '0.12em' }}
                  >
                    Common Custom WooCommerce Projects
                  </p>
                </div>
                <div className="divide-y divide-fj-neutral-100">
                  {[
                    { project: 'Custom checkout flow.', detail: 'Fewer fields, higher conversion, BNPL options.' },
                    { project: 'B2B pricing engine.', detail: 'User-role pricing, volume tiers, net terms.' },
                    { project: 'Product configurator.', detail: 'Dynamic pricing from custom option selections.' },
                    { project: 'ERP sync plugin.', detail: 'Bidirectional order and inventory sync.' },
                    { project: 'Subscription system.', detail: 'Custom billing intervals, pausing, upgrades.' },
                    { project: 'Wholesale portal.', detail: 'Hidden retail prices, bulk order forms, POs.' },
                  ].map(({ project, detail }) => (
                    <div key={project} className="grid grid-cols-2 gap-4 px-6 py-2.5">
                      <p className="font-fj-body text-[0.8125rem] font-semibold text-fj-ink">{project}</p>
                      <p className="font-fj-body text-[0.8125rem] text-fj-neutral-400">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <p>
                WooCommerce speed work is our third core service. Slow WooCommerce stores hurt sales. Common causes include poor hosting, missing object caching, and heavy plugins. We audit your full stack and fix root causes directly.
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
                  WooCommerce Problems We Fix.
                </p>
              </div>
              <div className="divide-y divide-fj-neutral-100 px-7">
                {[
                  { problem: 'Slow store (5s+ load).', fix: 'Caching, hosting, image optimization.' },
                  { problem: 'Checkout abandonment.', fix: 'Custom flow, fewer fields, BNPL.' },
                  { problem: 'No wholesale pricing.', fix: 'Custom B2B plugin or role-based pricing.' },
                  { problem: 'Broken plugin conflicts.', fix: 'Plugin audit, conflict resolution.' },
                  { problem: 'Inventory sync errors.', fix: 'Custom ERP integration plugin.' },
                ].map(({ problem, fix }) => (
                  <div key={problem} className="py-3.5">
                    <p className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{problem}</p>
                    <p className="font-fj-mono text-[0.75rem] text-fj-neutral-400 mt-1">Fix: {fix}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-fj-neutral-100 bg-fj-neutral-50 px-7 py-5">
                <div className="mb-2 h-[3px] w-8 rounded-full bg-[#F05A28]" aria-hidden />
                <p
                  className="font-fj-display font-semibold text-fj-ink"
                  style={{ fontSize: '1rem', lineHeight: 1.3, letterSpacing: '-0.02em' }}
                >
                  We audit before we quote. Fixed price before we start.
                </p>
              </div>
            </div>
          }
        />

        {/* -- 5. INDUSTRIES -------------------------------------------------- */}
        <IndustriesGrid
          variant="cards"
          eyebrow="WHO WE BUILD FOR"
          headline="Who our WooCommerce development company builds for"
          lead="WooCommerce is the right choice when you want full control of your code, your hosting and your customer data. As a WooCommerce website development company, these are the stores we build most."
          sectors={WOO_SECTORS}
        />

        {/* -- 5b. MID-PAGE CTA ---------------------------------------------- */}
        <MidPageCTA
          headline="Get a fixed quote for your WooCommerce store"
          sub="Tell us what you sell, what your store needs to do and whether you are on WooCommerce today. We reply with a scope, a fixed price and a launch date. No hourly billing, no obligation."
          label="Get my WooCommerce quote"
          note="Bhavesh, our founder, reads every request and replies within one business day."
        />

        {/* -- 6. WHAT GOES WRONG (the page's only dark section) ------------------------------------------─-- */}
        <StrategicDarkSection
          eyebrow="WHAT GOES WRONG"
          headline="Three WooCommerce Development Mistakes That Cost Businesses Money"
          lead="Most WooCommerce problems aren't WooCommerce problems. They're implementation problems. Here's what happens when WooCommerce development isn't done by people who know the platform deeply."
          pillars={[
            {
              title: 'Core file edits that break on every update',
              body: `Untrained developers often edit core WooCommerce files directly. That is a major mistake. Core file changes get overwritten during regular WooCommerce releases. If your store breaks after updates, it was built incorrectly. FactoryJet uses hooks and filters exclusively. Your customizations survive every WordPress and WooCommerce update.`,
            },
            {
              title: 'Plugin bloat that kills store performance',
              body: `Many stores run 30 or more plugins. Many plugins handle trivial tasks that belong in the theme. Each plugin adds extra database queries and script files. Removing the ones you do not need is often the quickest speed win. We audit your plugin stack and replace heavy plugins with clean custom code.`,
            },
            {
              title: `Checkout friction that leaks revenue`,
              body: `Default WooCommerce checkout forms contain too many fields. Most stores do not need separate address fields on initial orders. Every extra form field is one more reason to leave. We design clean checkout flows tailored to your actual buyers.`,
            },
          ]}
        />

        {/* -- 7. COMPARISON TABLE -------------------------------------------- */}
        <ComparisonTable
          eyebrow="HOW YOUR OPTIONS COMPARE"
          headline="Choosing a WooCommerce development agency in USA: FactoryJet, a freelancer or a dev shop"
          lead="Not all WooCommerce developers are equal. Here is how FactoryJet compares with a freelancer, a traditional agency and a budget dev shop on the points buyers check when they shortlist top WooCommerce developers."
          pullQuote={{
            stat: '3-5 weeks',
            caption: 'for a custom WooCommerce store with a custom theme, your product catalog and integrations, quoted at a fixed price before work starts.',
          }}
          columns={COMPARISON_COLUMNS}
          rows={COMPARISON_ROWS}
          footer="Comparisons reflect 2025 US market norms. Traditional agencies typically bill hourly for equivalent project scope, at a multiple of our fixed price."
        />

        {/* -- 8. STATS ----------------------------------------------------─-- */}
        <div className="bg-fj-neutral-50">
          <BoringStatsRow stats={STATS} align="center" />
        </div>

        {/* -- 9. HOW WE WORK ----------------------------------------------─-- */}
        <ServiceExplanation
          eyebrow="OUR APPROACH"
          headline="WooCommerce plugin development standards: hooks, filters and code you own"
          lead="WooCommerce built right should be maintainable by any WordPress developer, not just us. Here's how we build, and why it matters for your store's long-term health."
          reverseOnDesktop
          body={
            <>
              <p>
                We have built on WordPress and WooCommerce for years. We understand what architectures hold up over time. We know which shortcuts create technical debt two years later. We build for longevity and easy maintenance.
              </p>

              <p>
                Every custom plugin uses official WooCommerce hooks and filters. We never modify core files. We build custom child themes, use Composer for dependencies, and document all code. This ensures any WordPress developer can maintain your store.
              </p>

              <div className="border-l-2 border-[#F05A28] py-1 pl-5" aria-hidden>
                <p
                  className="font-fj-display font-semibold text-fj-ink"
                  style={{ fontSize: '1.125rem', lineHeight: 1.35, letterSpacing: '-0.02em' }}
                >
                  You own the code. Any WooCommerce developer can maintain it. That's by design.
                </p>
              </div>

              <p>
                We provide fixed-price proposals on every engagement. We scope technical requirements thoroughly before work starts. The price quoted after discovery is the final price you pay. We never bill surprise hours or scope-creep invoices.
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
                  Our WooCommerce Development Standards.
                </p>
              </div>
              <div className="divide-y divide-fj-neutral-100">
                {[
                  { standard: 'Hooks and filters only.', detail: 'No core edits, survives every update.' },
                  { standard: 'Child theme architecture.', detail: 'Customizations separate from parent theme.' },
                  { standard: 'Plugin conflict testing.', detail: 'Verified against your existing plugin stack.' },
                  { standard: 'Core Web Vitals passing.', detail: 'Performance measured, not assumed.' },
                  { standard: 'WooCommerce HPOS ready.', detail: 'High-performance order storage compatible.' },
                  { standard: 'Full code documentation.', detail: 'Every plugin shipped with inline docs.' },
                  { standard: 'Staging → production.', detail: 'No live site development, ever.' },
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
          headline="WooCommerce store development in 5 stages, from first call to live store"
          lead="Every WooCommerce project follows the same structured process. Clear scope before development starts. No surprises mid-project. Full testing before launch."
          stages={JOURNEY_STAGES}
        />

        {/* -- 11. PRICING ---------------------------------------------------- */}
        <PricingTiers
          eyebrow="PRICING"
          headline="WooCommerce development services, each quoted at one fixed price"
          lead="Three common types of WooCommerce website development services. Every project gets one fixed quote after a free discovery call, because scope drives price and we do not quote without understanding what you need."
          tiers={PRICING_TIERS}
        />

        {/* ── 11b. HOW PRICING WORKS ───────────────────────────────────────── */}
        {/* Replaces TestimonialsSection here: the same real quote now sits near the
            top, and that component's US stats carry an unverified "$50M+" figure and
            render a dark band (this page now keeps a single dark section). */}
        <section id="pricing-explained" className="scroll-mt-24 bg-fj-cream py-14 md:py-20">
          <div className="mx-auto max-w-[1120px] px-6 md:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="fj-eyebrow">WHAT IT COSTS</p>
                <h2 className="mt-3 font-fj-display text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em] text-fj-ink">
                  WooCommerce development cost: how pricing works
                </h2>
                <p className="mt-5 font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600">
                  We do not publish one price, because a 40-product WooCommerce store and a B2B store synced to NetSuite are different jobs. What we do promise: one fixed price for an agreed scope, written down before work starts, paid in milestones. Nothing is billed by the hour.
                </p>
                <ul className="mt-6 space-y-3 font-fj-body text-[1rem] leading-[1.6] text-fj-neutral-600">
                  <li><strong className="font-semibold text-fj-ink">Theme and plugins.</strong> A custom theme and custom plugins cost more than adjusting what you have, and last longer.</li>
                  <li><strong className="font-semibold text-fj-ink">Catalog size.</strong> More products, variants and custom fields mean more setup and testing.</li>
                  <li><strong className="font-semibold text-fj-ink">Migration.</strong> Moving products, customers, orders and SEO from an old store adds scope.</li>
                  <li><strong className="font-semibold text-fj-ink">Integrations.</strong> ERP, 3PL, subscriptions and B2B pricing each add work.</li>
                  <li><strong className="font-semibold text-fj-ink">Running costs.</strong> Hosting and premium plugin licences are paid by you directly to those providers. WooCommerce itself charges no platform fee.</li>
                </ul>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-fj-neutral-200 bg-white p-7">
                  <p className="font-fj-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#B23E13]">
                    SET A BUDGET FIRST
                  </p>
                  <p className="mt-3 font-fj-display text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-fj-ink">
                    Our cost guides show typical market ranges, with sources.
                  </p>
                  <ul className="mt-5 space-y-3 font-fj-body text-[0.9375rem]">
                    <li>
                      <Link href="/blog/woocommerce-b2b-store-cost-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                        What a WooCommerce B2B store costs in 2026
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog/ecommerce-website-cost-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                        What an ecommerce website costs in 2026
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog/shopify-development-cost-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                        Shopify development cost in 2026
                      </Link>
                    </li>
                    <li>
                      <Link href="/blog/website-running-cost-per-month-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                        What a website costs to run each month
                      </Link>
                    </li>
                    <li>
                      <Link href="/website-cost" className="font-medium text-[#B23E13] underline underline-offset-2">
                        How much a website costs in 2026
                      </Link>
                    </li>
                  </ul>
                  <p className="mt-5 border-t border-fj-neutral-100 pt-5 font-fj-body text-[0.875rem] leading-relaxed text-fj-neutral-600">
                    Want a number for your store? Fill in the form at the top of this page and we will send a fixed quote after a free 30-minute call.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -- 12b. HIRE WOOCOMMERCE DEVELOPERS ------------------------------- */}
        <section className="py-14 md:py-20 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="fj-eyebrow mb-3">HIRE WOOCOMMERCE DEVELOPERS</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F0F12] mb-5 max-w-3xl">Hire WooCommerce experts and developers, design and build under one roof</h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="text-[#3A3A40] leading-relaxed space-y-4">
                <p>
                  Most US store owners don&apos;t want to gamble on a marketplace listing, they want to{' '}
                  <strong>hire a WooCommerce developer</strong> who has shipped real stores and won&apos;t vanish
                  mid-project. FactoryJet gives you a dedicated WooCommerce web developer backed by a full team:
                  designer, developer, and QA, all owning your build end to end. As a WooCommerce website design
                  company, we pair design and development from the first call.
                </p>
                <p>
                  You can also hire dedicated WooCommerce developers on a monthly retainer instead of a one-off
                  build, for theme work, plugin development, performance, and store customization. For mobile storefronts,
                  explore our{' '}
                  <Link href="/services/ecommerce-app-development" className="text-[#B23E13] font-medium underline underline-offset-2">ecommerce app development</Link>, or
                  see our{' '}
                  <Link href="/services/ecommerce-development" className="text-[#B23E13] font-medium underline underline-offset-2">ecommerce development services</Link> and{' '}
                  <Link href="/blog/shopify-vs-woocommerce-us-small-business-2026" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify vs WooCommerce guide</Link>.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E0] bg-white p-7">
                <h3 className="text-xl font-bold text-[#0F0F12] mb-3">WooCommerce web design and store customization</h3>
                <ul className="space-y-2.5 text-[#3A3A40] text-[15px]">
                  {[
                    'Custom WooCommerce store design and theme builds.',
                    'Store customization on your existing site, no full rebuild.',
                    'Custom plugin development and integrations.',
                    'Speed, Core Web Vitals and checkout optimization.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" />
                      {item}
                    </li>
                  ))}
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
          headline="Questions US businesses ask a WooCommerce developer"
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        {/* Related Reading, internal linking to blog posts */}
        <section className="py-10 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">Related Reading</p>
            <h2 className="text-2xl font-bold text-[#0F0F12] mb-6">Keep learning before you commit</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="/blog/shopify-vs-woocommerce-us-small-business-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Shopify vs WooCommerce: which is right for your US business?</p>
              </a>
              <a href="/blog/custom-web-development-vs-wordpress-us-small-business-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Custom web development vs WordPress for US small businesses.</p>
              </a>
            </div>
          </div>
        </section>

        {/* -- 14. FINAL CTA -------------------------------------------------- */}
        <FinalCTA
          variant="light"
          eyebrow="GET STARTED"
          headline="Ready to build or improve your WooCommerce store?"
          sub="Book a 30-minute discovery call. We'll scope your project, answer your technical questions, and give you a fixed-price proposal within 24-48 hours. No obligation."
          primaryCta={{ label: 'Book Your Free Discovery Call', modal: true, region: 'us' }}
          secondaryCta={{ label: 'View Our E-Commerce Work', href: '/portfolio' }}
          objectionHandler="No commitment required. Fixed-price proposal within 24-48 hours."
        />
      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
