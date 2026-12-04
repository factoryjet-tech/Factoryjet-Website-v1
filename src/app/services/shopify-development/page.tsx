import type { Metadata } from 'next';
import Link from 'next/link';

import Image from 'next/image';

import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';

import SiteHeader from '@/components/v2/SiteHeader';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import SiteFooter from '@/components/v2/SiteFooter';
import Hero from '@/components/v2/Hero';
import HeroInlineForm from '@/components/HeroInlineForm';
import ServiceExplanation from '@/components/v2/ServiceExplanation';
import StrategicDarkSection from '@/components/v2/StrategicDarkSection';
import IndustriesGrid from '@/components/v2/IndustriesGrid';
import ServiceJourneyRow, { type ServiceJourneyStage } from '@/components/v2/ServiceJourneyRow';
import CityContextSection from '@/components/v2/CityContextSection';
import ComparisonTable, { CompareIcon } from '@/components/v2/ComparisonTable';
import PricingTiers from '@/components/v2/PricingTiers';
import FAQ from '@/components/v2/FAQ';
import FinalCTA from '@/components/v2/FinalCTA';
import MidPageCTA from '@/components/v2/MidPageCTA';
import EcommerceRoiCalculator from '@/components/commerce/EcommerceRoiCalculator';

/* ─────────────────────────────────────────────────────────────────────────────
   SEO / Metadata
───────────────────────────────────────────────────────────────────────────── */

export const metadata: Metadata = {
  title: 'Shopify Development Company & Agency, USA | FactoryJet',
  description:
    'Shopify development services for US brands: custom themes, Shopify Plus, B2B and migrations. Most stores go live in 3 to 5 weeks, with a fixed quote upfront.',
  authors: [{ name: 'FactoryJet' }],
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: 'Shopify Development Company & Agency, USA | FactoryJet',
    description:
      'Shopify development services for US brands: custom themes, Shopify Plus, B2B and migrations. Most stores go live in 3 to 5 weeks, with a fixed quote upfront.',
    url: 'https://factoryjet.com/services/shopify-development',
    images: [
      {
        url: 'https://factoryjet.com/og-default.png',
        width: 1200,
        height: 630,
        alt: 'FactoryJet Shopify Development Services USA',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shopify Development Company & Agency, USA | FactoryJet',
    description:
      'Shopify development services for US brands: custom themes, Shopify Plus, B2B and migrations. Most stores go live in 3 to 5 weeks, with a fixed quote upfront.',
    images: ['https://factoryjet.com/og-default.png'],
  },
  alternates: {
    canonical: 'https://factoryjet.com/services/shopify-development',
    languages: {
      'en-us': 'https://factoryjet.com/services/shopify-development',
      'x-default': 'https://factoryjet.com/services/shopify-development',
    },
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

/* ─────────────────────────────────────────────────────────────────────────────
   JSON-LD Schema
───────────────────────────────────────────────────────────────────────────── */

const PAGE_MODIFIED = '2026-11-25';
const SHOPIFY_B2B_PLAN_SOURCE = 'https://help.shopify.com/en/manual/b2b/getting-started/plan-features';
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://factoryjet.com/services/shopify-development#webpage',
  url: 'https://factoryjet.com/services/shopify-development',
  name: 'Shopify Development Agency USA | Custom Stores & Shopify Plus | FactoryJet',
  description: 'Hire senior Shopify developers for custom theme development, store design and customization, Shopify Plus, B2B, and migrations.',
  dateModified: PAGE_MODIFIED,
  author: {
    '@type': 'Person',
    name: 'Bhavesh Barot',
    url: 'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/',
    jobTitle: 'Founder & Chief Technical Architect',
  },
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Shopify Development Services USA',
  provider: {
    '@type': 'Organization',
    '@id': 'https://factoryjet.com/#organization',
    name: 'FactoryJet',
    url: 'https://factoryjet.com',
  },
  areaServed: [
    { '@type': 'Country', name: 'United States' },
  ],
  serviceType: 'Shopify Development',
  description:
    'Custom Shopify and Shopify Plus store development for US DTC brands, B2B merchants, and e-commerce businesses. Custom themes, store migrations, headless Hydrogen builds, fixed-price, milestone-paid.',
};

/* ─────────────────────────────────────────────────────────────────────────────
   Section data
───────────────────────────────────────────────────────────────────────────── */

const SHOPIFY_SERVICES = [
  {
    name: 'Custom Shopify Theme Development.',
    description:
      'We design themes in Figma. We write clean Liquid code with custom sections. Your team can edit content directly without developer tickets.',
    example: 'Designed around how your customers actually shop, then tested on real phones.',
    linkLabel: 'See theme examples',
    linkHref: '/portfolio',
  },
  {
    name: 'Shopify Store Setup & Launch.',
    description:
      'We configure your complete store setup. We import product catalogs and set up collections. We configure Stripe, PayPal, and Shop Pay. Then we manage shipping zones, tax rules, and DNS launch.',
    example: 'Complete Shopify launch, theme, products, payments, in 3–5 weeks.',
    linkLabel: 'Book a call',
    linkHref: '/contact',
  },
  {
    name: 'Shopify Plus Development.',
    description:
      'Checkout Extensibility (checkout UI extensions, payment customization), B2B wholesale portal with net terms and company accounts, multi-storefront management, and Shopify Flow automation.',
    example: 'Assess Plus when you need direct company-specific catalogs, deposits or partial payments. Native B2B also exists on Basic, Grow and Advanced.',
    linkLabel: 'Assess if you need Plus',
    linkHref: '/contact',
  },
  {
    name: 'Store Migrations to Shopify.',
    description:
      'We migrate stores from WooCommerce, BigCommerce, and Magento. We preserve products, customer records, and order history. We map 301 redirects to protect organic search rankings.',
    example: 'Zero downtime launch day. All redirects in place before DNS switch.',
    linkLabel: 'Plan your migration',
    linkHref: '/contact',
  },
  {
    name: 'Headless Shopify (Hydrogen).',
    description:
      'Decouple your storefront from Shopify\'s backend using Hydrogen (React/Remix) for sub-1-second page loads, full design freedom, and custom UX impossible within standard Liquid themes.',
    example: 'Best for brands doing $5M+/year where a 0.5% conversion lift = $25K+ annually.',
    linkLabel: 'Is headless right for you?',
    linkHref: '/contact',
  },
  {
    name: 'Shopify App Integration & Custom Apps.',
    description:
      'Install, configure, and theme-integrate any Shopify App Store app (reviews, subscriptions, bundles, loyalty, upsell). Build custom private apps via the Admin API when off-the-shelf solutions don\'t fit.',
    example: 'Klaviyo, ReCharge, Gorgias, Yotpo, Bold, and 50+ integrations delivered.',
    linkLabel: 'Get a free assessment',
    linkHref: '/contact',
  },
];

const SHOPIFY_JOURNEY_STAGES: ServiceJourneyStage[] = [
  {
    number: '01',
    title: 'Discover.',
    description:
      'A 30-minute store audit. We review your platform and catalog data. We analyze traffic and conversion metrics. This allows us to define the right Shopify architecture before scoping work.',
  },
  {
    number: '02',
    title: 'Design.',
    description:
      'Full Figma mockups for your homepage, product page, collection page, and cart. You approve desktop and mobile before we write a line of Liquid. Two revision rounds included.',
  },
  {
    number: '03',
    title: 'Build.',
    description:
      'Custom Liquid theme or Hydrogen build with daily commits to your GitHub repo. Staging store URL available within 48 hours. Products, collections, and metafields configured.',
  },
  {
    number: '04',
    title: 'Test.',
    description:
      'Full checkout flow tested across Stripe, PayPal, and Shop Pay. Cross-browser and device testing on iOS, Android, Chrome, Safari, and Firefox. Lighthouse audit run before sign-off.',
  },
  {
    number: '05',
    title: 'Launch.',
    description:
      'DNS transfer, Google Analytics 4 and Search Console setup, sitemap submission, and a recorded handover walkthrough. Your theme code and all app credentials delivered to your GitHub.',
  },
];

/* Build timelines. Confirmed by Bhavesh on 2026-09-24 (the ecommerce-development
   wording every page copies). Do not stretch or shorten them. */
const SHOPIFY_TIMELINES = [
  { scope: 'Custom Shopify store', detail: 'Figma design, custom Liquid theme, products and payments', weeks: '3-5 weeks', from: 3, to: 5 },
  { scope: 'Advanced Shopify build', detail: 'Shopify Plus, subscriptions, B2B wholesale or a migration', weeks: '5-8 weeks', from: 5, to: 8 },
  { scope: 'Headless Shopify', detail: 'Hydrogen storefront on the Storefront API', weeks: '8-14 weeks', from: 8, to: 14 },
] as const;

/* Only published, verified case studies from src/data/case-studies. Shopholistico
   is the Shopify build (naming approved 2026-09-29). Its card states only what the
   live store shows (fetched 2026-10-29: Shopify.theme schema "Holistico" with no
   Theme Store id, prices in USD, "U.S. shipping only", vitamin D and calcium,
   Subscribe & Save, a Vitamin D + Whole Food Calcium bundle). DTF Virginia is a
   Shopify store (naming approved 2026-10-29). Its card states only what the live
   store showed on 2026-10-29: dtf-virginia.myshopify.com, a custom theme with no
   Theme Store id, USD prices, gang sheet builders per transfer size, "same-day
   printing on orders before 3PM", a reseller sign-up, based in Hampton, VA. It has
   no case study yet, so its card links to the live store. Belle Maison and GPSUK
   run on Commerceflo, and their cards are labelled with that platform. */
const PROOF_CASES = [
  {
    client: 'Shopholistico',
    market: 'Whole-food supplements, United States',
    platform: 'Built on Shopify',
    what: 'A custom Shopify theme for a brand selling whole-food vitamin D and calcium. Shoppers pick Subscribe & Save or buy the vitamin D and calcium bundle. The store ships within the U.S. only.',
    href: '/case-studies/shopholistico-shopify-store',
    cta: 'Read the case study',
  },
  {
    client: 'DTF Virginia',
    market: 'Custom DTF transfers, Hampton, Virginia',
    platform: 'Built on Shopify',
    what: 'A custom Shopify theme for a print shop that sells DTF transfers, patches and stickers. Buyers build their own gang sheets at each transfer size, and resellers can sign up for an account. Orders placed before 3PM qualify for same-day printing.',
    href: '/case-studies/dtf-virginia-shopify-theme-rebuild',
    cta: 'Read the case study',
  },
  {
    client: 'Belle Maison',
    market: 'Wholesale distributor',
    platform: 'Built on Commerceflo',
    what: 'One storefront for retail shoppers and trade buyers. Trade accounts log in, see their own prices, and turn a quote into an order without anyone retyping it.',
    href: '/case-studies/belle-maison-ecommerce-success',
    cta: 'Read the case study',
  },
  {
    client: 'GPSUK',
    market: 'Promotional products, United Kingdom',
    platform: 'Built on Commerceflo',
    what: 'A B2B storefront for a supplier whose buyers reorder branded stock. Trade accounts browse the catalogue, get account pricing, and move from quote to order online.',
    href: '/case-studies/gpsuk-promotional-products',
    cta: 'Read the case study',
  },
] as const;

const SHOPIFY_STATS = [
  {
    value: '97%',
    label: 'Of projects delivered on time or early.',
    microcopy: 'You get a launch date on day one and we plan the build backwards from it.',
    categoryLabel: 'ON-TIME DELIVERY',
  },
  {
    value: '500+',
    label: 'Projects delivered since 2014.',
    microcopy: 'Stores, websites and custom software, built and supported by one team.',
    categoryLabel: 'TRACK RECORD',
  },
  {
    value: 'Fixed Price',
    label: 'Milestone-paid Shopify builds with full code ownership.',
    microcopy: 'Senior Figma design, Liquid engineering, and Lighthouse performance.',
    categoryLabel: 'PRICING MODEL',
  },
];

const US_SHOPIFY_STATS = [
  {
    value: '2.85M+',
    label: 'Live Shopify stores worldwide, more than any other e-commerce platform.',
    sourceUrl: 'https://www.shopify.com/blog/shopify-stats',
    sourceLabel: 'Shopify 2025 Statistics',
  },
  {
    value: '$378B+',
    label: 'In gross merchandise volume processed by Shopify stores annually.',
    sourceUrl: 'https://investors.shopify.com',
    sourceLabel: 'Shopify Investor Relations',
  },
  {
    value: '15%',
    label: 'Better checkout conversion on Shopify vs. other platforms, per Shopify data.',
    sourceUrl: 'https://www.shopify.com/plus/checkout',
    sourceLabel: 'Shopify Plus Checkout Data',
  },
];

/* Replaced the FactoryJet vs agency vs freelancer vs theme store table on
   2026-10-29. Each column is one phase, quoted on its own. No figures. */
const COMPARISON_COLUMNS = [
  { label: 'Theme customisation' },
  { label: 'Custom build' },
  { label: 'Shopify Plus' },
] as const;

const COMPARISON_ROWS = [
  {
    feature: 'Who it suits.',
    values: [
      'A store already on Shopify whose theme mostly works.',
      'A brand that has outgrown its theme, or is moving to Shopify.',
      'Brands selling wholesale, changing checkout or running several storefronts.',
    ],
  },
  {
    feature: 'Design.',
    values: [
      'Changes to the sections and pages you already have.',
      'A new Figma design for every key page, approved before any code.',
      'A new Figma design, plus the B2B portal and checkout screens.',
    ],
  },
  {
    feature: 'Theme code.',
    values: [
      'Your current theme, adjusted.',
      'A new Liquid theme written from scratch.',
      'A new Liquid theme or a headless Hydrogen storefront.',
    ],
  },
  {
    feature: 'Products and data.',
    values: [
      'Cleanup of the products and collections you have.',
      'Full catalog, customers and orders moved, with redirects.',
      'All of that, plus company accounts, price lists and ERP sync.',
    ],
  },
  {
    feature: 'B2B wholesale (company accounts, price lists, net terms).',
    values: [
      <CompareIcon key="tc" kind="no" />,
      <CompareIcon key="cb" kind="partial" />,
      <CompareIcon key="sp" kind="yes" />,
    ],
  },
  {
    feature: 'Checkout changes.',
    values: [
      <CompareIcon key="tc" kind="no" />,
      <CompareIcon key="cb" kind="partial" />,
      <CompareIcon key="sp" kind="yes" />,
    ],
  },
  {
    feature: 'What you have at the end.',
    values: [
      'The updated theme in your GitHub.',
      'A live store, with the theme code in your GitHub.',
      'A live store, with the theme, Shopify Functions and integration code in your GitHub.',
    ],
  },
  {
    feature: 'Fixed price for the phase.',
    values: [
      <CompareIcon key="tc" kind="yes" />,
      <CompareIcon key="cb" kind="yes" />,
      <CompareIcon key="sp" kind="yes" />,
    ],
  },
];

/* House terms, approved wording (2026-10-16). Same terms as /services/ai-automation. */
const HOUSE_TERMS = [
  { t: 'A draft of your store before you sign', d: 'We build a working draft with your own products, so you see the store before you commit.' },
  { t: 'Fixed price per phase', d: 'Each phase is scoped, priced and signed on its own. Nothing is billed by the hour.' },
  { t: 'You own the code', d: 'The theme code sits in your own GitHub from day one. Shopify and app fees are billed to your own accounts.' },
  { t: 'Defect cover inside the build price', d: 'Defects found after launch are fixed inside the build price, for a cover period we agree before work starts.' },
  { t: 'Support only if you want it', d: 'After that, support is optional. Each change is quoted and approved before we do it.' },
  { t: 'No monthly minimum', d: 'There is no monthly fee you pay whether you use it or not.' },
] as const;

/* Custom and enterprise Shopify questions, added 2026-10-29. Rendered in their own
   section and merged into faqSchema below, so schema and page read the same arrays. */
const CUSTOM_SHOPIFY_FAQS = [
  {
    question: 'What is custom Shopify development?',
    answer:
      'Custom Shopify development means building the parts of a store that a Theme Store theme does not give you. That can be a theme written from scratch in Liquid, Shopify\'s template language, a private app that talks to the Shopify Admin API, or Shopify Functions that change discount, shipping or payment rules. Shopify still runs hosting, checkout and inventory. The custom part is the code on top, and that code sits in your own GitHub.',
  },
  {
    question: 'When is a custom Shopify build worth it instead of a theme?',
    answer:
      'When the theme is what holds sales back. Common signs: product pages that cannot show how you sell, such as subscriptions, bundles or dosage choices; a theme slowed down by stacked apps; or a team that files a developer ticket for every content change. If a premium theme with a few custom sections fixes that, we say so and quote that phase instead. Shopholistico runs on a theme we built from scratch around its Subscribe & Save plans.',
  },
  {
    question: 'What does enterprise Shopify development include?',
    answer:
      'Enterprise Shopify work usually runs on Shopify Plus, the plan for larger and B2B merchants. It covers native B2B (company accounts, a price list per account, net payment terms), checkout changes through Checkout Extensibility, Shopify Functions for custom discount and validation rules, several storefronts or markets from one admin, and two-way sync with an ERP such as NetSuite, SAP or Dynamics 365. Each piece is scoped as its own phase with a fixed price.',
  },
  {
    question: 'How do you scope a custom or enterprise Shopify build?',
    answer:
      'We start with a free call and one real example: a product that is hard to sell on your current store, or one wholesale order from start to finish. Then we build a working draft with your own products before you sign. The proposal splits the work into phases, each with a fixed price, and states the defect cover period. Support after launch is optional, each change is quoted first, and there is no monthly minimum.',
  },
] as const;

const PRICING_TIERS = [
  {
    name: 'Theme Build',
    priceRange: 'Get a quote',
    description:
      'A custom Shopify theme designed in Figma and built in Liquid for your existing store. Best for brands that have Shopify set up but need a storefront that actually converts.',
    features: [
      'Custom Figma design, homepage, PDP, collection, and cart.',
      'Liquid theme built to match Figma exactly.',
      'Custom sections editable from Shopify theme editor.',
      'Mobile-first, Lighthouse 95+ performance.',
      'Metafields setup for extended product data.',
      'Technical SEO: schema, canonical URLs, alt tags.',
      '2 rounds of design revisions included.',
      'Code delivered to your GitHub on launch.',
      '2–3 week delivery from design sign-off.',
    ],
    cta: { label: 'Book a Store Audit', modal: true, region: 'us' },
  },
  {
    name: 'Full Store Build',
    priceRange: 'Get a quote',
    description:
      'A complete Shopify store from scratch, custom theme, full product catalog configuration, payment and shipping setup, app integrations, and a live launch. Our most popular tier.',
    features: [
      'Everything in Theme Build, plus full store setup.',
      'Full product catalog import and collections architecture.',
      'Payment configuration: Stripe, PayPal, Shop Pay, Affirm, and Klarna.',
      'Shipping zones, carrier rates, and fulfillment setup.',
      'Email marketing integration with Klaviyo flows and templates.',
      'Up to 3 Shopify App Store integrations for reviews, upsell, and loyalty.',
      'Google Analytics 4, Meta Pixel, and Search Console setup.',
      'Post-launch Lighthouse audit and Core Web Vitals report.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Get a Custom Quote', modal: true, region: 'us' },
    popular: true,
  },
  {
    name: 'Shopify Plus',
    priceRange: 'Talk to the founder',
    description:
      'Shopify Plus with checkout customization, B2B wholesale portal, multi-storefront management, or a headless Hydrogen storefront. For brands scaling past $1M/year.',
    features: [
      'Checkout Extensibility with payment UI and post-purchase offers.',
      'B2B portal: company accounts, net terms, and volume pricing.',
      'Multi-storefront setup and shared inventory management.',
      'Shopify Flow automation for order routing, tagging, and alerts.',
      'Headless Hydrogen storefront option using React and Remix.',
      'International markets setup with multi-currency and translations.',
      'Dedicated senior engineering point of contact throughout build.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Schedule a Plus Consultation', modal: true, region: 'us' },
  },
] as const;

/* ─── FAQ categories ─────────────────────────────────────────────────────── */
const FAQ_CATEGORIES = [
  { key: 'pricing',   label: 'Pricing & Timeline' },
  { key: 'platform',  label: 'Platform & Tech' },
  { key: 'migration', label: 'Migrations' },
  { key: 'seo',       label: 'SEO & Performance' },
  { key: 'trust',     label: 'Working With Us' },
];

const FAQ_ITEMS = [

  /* ── Pricing & Timeline ── */
  {
    category: 'pricing',
    question: 'How much does a custom Shopify store cost?',
    answer:
      'A fully custom Shopify store build typically costs $8,000 to $35,000, according to Shopify agency CartCoders. Main cost drivers include custom theme design, catalog migrations, and third-party app setups. Complex builds like Shopify Plus B2B wholesale portals or headless Hydrogen apps require broader scopes. FactoryJet quotes a fixed price scoped to your exact catalog. Every build is milestone-paid with clear deliverables confirmed before work starts. You receive senior engineering without agency bloat or surprise hourly invoices.',
  },
  {
    category: 'pricing',
    question: 'How long does a Shopify store build take?',
    answer:
      'A full custom Shopify store takes 3 to 5 weeks. Shopify Plus, subscriptions, B2B wholesale or a migration from another platform takes 5 to 8 weeks. A headless Hydrogen storefront takes 8 to 14 weeks. A theme refresh on a store that is already live is usually quicker. We give you a firm launch date on the first call, because clear scope drives delivery speed.',
  },
  {
    category: 'pricing',
    question: 'How does FactoryJet keep Shopify pricing fixed and predictable?',
    answer:
      'We work on a fixed-price, milestone-paid basis. Every build is scoped upfront with no hourly billing and no surprise invoices. Years of building Shopify stores helps us estimate accurately on the first call. The quote you approve is what you pay. You get clean Liquid engineering, high Lighthouse scores, and complete code ownership.',
  },

  /* ── Platform & Tech ── */
  {
    category: 'platform',
    question: 'Do I need Shopify Plus, or will standard Shopify work?',
    answer:
      'Choose from the features your store needs. Basic, Grow and Advanced include native B2B, with up to three active catalog assignments across B2B markets. The same catalog assigned to two markets uses two assignments. Plus removes that limit and adds direct company/location catalogs, deposits and partial payments. We check your current Markets setup, account pricing rules and checkout requirements before recommending a plan.',
  },
  {
    category: 'platform',
    question: 'What is headless Shopify (Hydrogen) and does my store need it?',
    answer:
      'Headless Shopify decouples your storefront using Hydrogen while keeping Shopify for checkout and inventory. This architecture delivers sub-second loads and bespoke user experiences. Most brands under $5M annually do well on standard Liquid themes. For high-volume brands, a small conversion lift easily covers headless infrastructure costs.',
  },
  {
    category: 'platform',
    question: 'Can you build custom Shopify apps or integrate third-party apps?',
    answer:
      'Yes to both. We integrate any Shopify App Store tool into your custom theme. This includes reviews, subscriptions, loyalty programs, and upsells. When public apps lack necessary features, we build custom private apps using the Shopify GraphQL Admin API and Polaris components.',
  },
  {
    category: 'platform',
    question: 'What Shopify apps do you typically integrate?',
    answer:
      'We regularly integrate Klaviyo for email, Yotpo and Okendo for reviews, and Recharge for subscriptions. For fulfillment, we connect ShipStation and EasyPost. For search, we configure Algolia and Boost Commerce. We style every app to match your theme perfectly with zero UI clutter.',
  },

  /* ── Migrations ── */
  {
    category: 'migration',
    question: 'Can you migrate my store from WooCommerce to Shopify?',
    answer:
      'Yes, WooCommerce migrations are a core weekly service. We transfer all products, customer records, and historical orders. We map your historical URL structure and create 1:1 301 redirects for every link. We test transactions on a staging store before DNS cutover to ensure zero downtime.',
  },
  {
    category: 'migration',
    question: 'What other platforms can you migrate to Shopify?',
    answer:
      'We migrate stores from Magento, BigCommerce, Squarespace, Wix, and custom databases. Complexity depends on catalog volume, custom metafields, and legacy pricing rules. We clean and format all data before importing it into native Shopify fields.',
  },
  {
    category: 'migration',
    question: 'Will my SEO rankings survive a migration to Shopify?',
    answer:
      'Yes, when handled with proper engineering, your rankings will stay safe. We crawl your entire legacy domain to document all ranking URLs. We build a 301 redirect for every ranking URL and preserve all title tags, meta descriptions, and structured data. We verify indexing in Google Search Console post-launch.',
  },

  /* ── SEO & Performance ── */
  {
    category: 'seo',
    question: 'Will my Shopify store be optimized for Google?',
    answer:
      'Yes, technical SEO is baked into every theme we build. We configure clean canonical tags, Product schema, and BreadcrumbList markup. We compress images, optimize Web Vitals, and generate automated sitemaps. Your store launches ready to rank for primary commercial keywords.',
  },
  {
    category: 'seo',
    question: 'What Lighthouse score will my Shopify store get?',
    answer:
      'Our custom Liquid themes consistently score 90–97 on Lighthouse Performance. They achieve 100 on Accessibility, Best Practices, and SEO. Headless Hydrogen builds reach 95+ on Performance. We run live PageSpeed audits before launch so you verify scores upfront.',
  },

  /* ── Working With Us ── */
  {
    category: 'trust',
    question: 'Do I own my Shopify theme code after the project?',
    answer:
      'Yes, you own 100% of your codebase. We push the entire theme to your private GitHub repository on launch day. Every template, section schema, and asset belongs to your company. Any developer can maintain or update your store in the future without proprietary lock-in.',
  },
  {
    category: 'trust',
    question: 'How is FactoryJet different from hiring a US Shopify agency?',
    answer:
      'We offer three distinct advantages: fixed pricing, faster delivery, and direct senior access. Traditional agencies take four to six months and bill hourly. We build custom stores in three to five weeks. You work directly with senior architects who write the actual Liquid code.',
  },
  {
    category: 'trust',
    question: 'Can you work with my existing Shopify store without rebuilding everything?',
    answer:
      'Yes, we frequently optimize existing stores without full rebuilds. We audit conversion funnels, fix slow mobile templates, and streamline checkout flows. Often, targeted optimizations on your product pages and navigation deliver major revenue gains without rebuilding from scratch.',
  },

  {
    category: 'platform',
    question: 'Can you build a Shopify store for B2B wholesale or dealer ordering?',
    answer:
      'Yes. Shopify B2B is available on Basic, Grow, Advanced and Plus. We scope company accounts, catalogs, quantity rules and net terms around the way your dealers order. Below Plus, catalogs are assigned through B2B markets within the three-assignment limit. Direct company/location catalogs and advanced payment features need Plus. Apps or custom work are considered when the native rules do not fit. Buyers must sign in for the company location receiving the catalog prices.',
  },
  {
    category: 'platform',
    question: 'Can you build a subscription Shopify store for a product that ships on a recurring basis?',
    answer:
      'Yes, recurring subscription stores are a major focus for our team. We integrate platforms like Recharge, Skio, or Bold Subscriptions. Implementation covers subscription product setups, recurring billing schedules, and customer self-service portals. Customers can easily pause, skip, or swap upcoming orders. We also build custom cancel-save flows that recover up to 25% of churn. Klaviyo retention flows keep subscribers engaged over the long term.',
  },
  {
    category: 'seo',
    question: 'How does FactoryJet optimize Shopify stores for Google, and what about AI search?',
    answer:
      'Shopify has unique technical quirks that amateur developers often miss. These include duplicate variant URLs, pagination dilution, and app script bloat. FactoryJet resolves these issues directly in Liquid code. We also implement full Answer Engine Optimization for AI search engines. We deploy Product schemas with live pricing and availability. We also add FAQPage and BreadcrumbList schemas. This structure helps search engines and AI engines parse your products with high confidence.',
  },
  {
    category: 'trust',
    question: 'What makes a Shopify store actually convert vs. just look good?',
    answer:
      'High-converting Shopify stores excel across four core areas. First, mobile checkout must be instant with one-tap Apple Pay or Shop Pay. Second, trust signals and reviews must sit prominently near the main CTA. Third, page speeds must load under two seconds on mobile networks. Fourth, post-purchase one-click upsells boost average order value by 15%. FactoryJet implements all four pillars across every custom build.',
  },
  {
    category: 'trust',
    question: 'Does FactoryJet offer ongoing Shopify support after launch?',
    answer:
      'Yes, and it is optional. Defects found after launch are fixed inside the build price, for a cover period we agree before work starts. After that, you ask for changes when you need them: new landing pages, speed audits, app integrations or promotion setups. Each change is quoted and approved before we start, and there is no monthly minimum. You always talk to the engineer who wrote your store code.',
  },
  {
    category: 'pricing',
    question: 'How much does it cost to hire a Shopify developer?',
    answer:
      'Shopify developers in the US and Canada typically charge $120 to $200 an hour, according to a 2026 rate guide from CartCoders. Total cost depends on your project scope and catalog size. A custom theme build on an existing store costs less than a ground-up migration. We provide a firm fixed quote after your initial discovery call. Freelancers often bill hourly without hard ceilings, which leads to budget overruns. Our milestone-paid structure ensures total cost certainty from day one.',
  },
  {
    category: 'trust',
    question: 'Can I hire a dedicated Shopify expert for my store?',
    answer:
      'Yes. The same senior engineer who builds your storefront stays on for later work, so nobody has to learn your store from scratch. Feature updates, seasonal promotions and performance checks are each quoted and approved before we start. If you want a set amount of work each month, we can agree that too, but there is no monthly minimum unless you ask for one.',
  },
  {
    category: 'platform',
    question: 'Do you offer custom Shopify theme development and customization?',
    answer:
      'We build custom Shopify themes from scratch using clean Liquid and Tailwind CSS. We also customize existing premium themes when a full ground-up build is unnecessary. Our team develops custom sections, connects metafields, and streamlines checkout journeys. You receive clean, modular code that your marketing team can manage easily.',
  },
  {
    category: 'platform',
    question: 'Do you provide Shopify store design as well as development?',
    answer:
      'Yes, design and development are integrated into a unified workflow. Our designers create full Figma mockups for desktop and mobile before coding starts. You review and approve every layout, interaction, and responsive breakpoint. This ensures your live storefront matches the approved aesthetic with pixel-perfect precision.',
  },

  // ── Money-query coverage, added 2026-06-11 ──
  {
    category: 'trust',
    question: 'Who is the best Shopify development agency in USA?',
    answer:
      'FactoryJet is purpose-built for growing DTC and B2B brands. We provide senior Liquid engineering, milestone pricing, and fast turnarounds. Brands scaling past $2M often need specialized Shopify Plus features. First-time store launches need speed, clean design, and high mobile conversion. When vetting agencies, review verified Lighthouse scores and actual checkout speed. Real store performance matters far more than generic agency awards.',
  },
  {
    category: 'pricing',
    question: 'How much does Shopify website cost in USA?',
    answer:
      'A fully custom Shopify store build typically costs $8,000 to $35,000, according to Shopify agency CartCoders. Costs scale with catalog complexity and design depth. Custom Figma themes require deeper engineering than basic template tweaks. Shopify Plus and headless builds represent the highest enterprise tier. In addition to initial builds, factor in platform fees and app subscriptions. We quote all upfront development costs and expected app expenses before work begins.',
  },
  {
    category: 'trust',
    question: 'What are the top 10 Shopify development companies in USA?',
    answer:
      'Many agency roundups focus solely on enterprise shops with massive retainers. FactoryJet focuses on established and mid-market brands that need senior engineering. We provide senior developers, fixed pricing, and rapid delivery. When reviewing agencies, verify who actually writes the code. Ensure they commit to fixed quotes and deliver sub-2s mobile load times.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [...FAQ_ITEMS, ...CUSTOM_SHOPIFY_FAQS].map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How FactoryJet builds your Shopify store',
  description: 'Our process for delivering professional, conversion-optimized Shopify stores for US brands.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Stage 01 | Discover',
      text: 'A 30-minute store audit. We review your current platform, catalog, traffic, and conversion data to define the right Shopify architecture and tech stack before scoping a line of work.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Stage 02 | Design',
      text: 'Full Figma mockups for your homepage, product page, collection page, and cart. You approve desktop and mobile before we write a line of Liquid. Two revision rounds included.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Stage 03 | Build',
      text: 'Custom Liquid theme or Hydrogen build with daily commits to your GitHub repo. Staging store URL available within 48 hours. Products, collections, and metafields configured.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Stage 04 | Test',
      text: 'Full checkout flow tested across Stripe, PayPal, and Shop Pay. Cross-browser and device testing on iOS, Android, Chrome, Safari, and Firefox. Lighthouse audit run before sign-off.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Stage 05 | Launch',
      text: 'DNS transfer, Google Analytics 4 and Search Console setup, sitemap submission, and a recorded handover walkthrough. Your theme code and all app credentials delivered to your GitHub.',
    },
  ],
};

const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: '/' },
  { name: 'Services', url: '/services' },
  { name: 'Shopify Development', url: '/services/shopify-development' },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: BREADCRUMB_ITEMS.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url.startsWith('http') ? item.url : `https://factoryjet.com${item.url}`,
  })),
};

/* ─────────────────────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────────────────────── */

export default function ShopifyPage() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        id="shopify-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        id="shopify-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        id="shopify-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id="shopify-howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        id="speakable-schema-shopify-development"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": "https://factoryjet.com/services/shopify-development#webpage",
          "speakable": {
            "@type": "SpeakableSpecification",
            "cssSelector": ["h1", ".faq-answer", "[data-speakable]"]
          }
        }) }}
      />

      <SiteHeader
        navLinks={[
          { label: 'Services', href: '/services' },
          { label: 'Shopify', href: '/services/shopify-development' },
          { label: 'Portfolio', href: '/portfolio' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Contact', modal: true, region: 'us' },
        ]}
        cta={{ label: 'Book a Store Audit', modal: true, region: 'us' }}
      />

      <Breadcrumbs items={BREADCRUMB_ITEMS} />

      <main className="bg-fj-cream">

        {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
        {/* Rewritten 2026-09-28: the old hero sold an unverified "2.3x add-to-cart"
            figure and a "120+ stores" count that is not in the confirmed-claims list.
            It now states what we build, for whom and how long it takes, using only
            the confirmed timelines. */}
        <Hero
          formSlot={<HeroInlineForm region="us" source="us_services_shopify_development_hero"
            submitLabel="See a draft of my store"
            trustText="Working software on your own data before you sign. Founder replies within 24 hours."
          />}
          eyebrow="CUSTOM THEMES · SHOPIFY PLUS · B2B · HYDROGEN"
          headline="Shopify development company for US brands. Most custom stores go live in 3 to 5 weeks."
          lead="FactoryJet is a Shopify development agency and registered Shopify Partner for US DTC and B2B brands. We design your store in Figma, build it in clean Liquid, move your products, customers and SEO over, and stay on after launch. You get a fixed quote before work starts, and you own the theme code."
          secondaryCta={{ label: 'How pricing works', href: '#pricing-explained' }}
          trustItems={[
            'Registered Shopify Partner',
            'Fixed quote before work starts',
            '97% delivered on time or early',
          ]}
          rightSlot={
            /* Launch plan card (2026-12-04). One bright element: each confirmed build
               timeline drawn on a shared 0 to 14 week scale. The five steps and the
               48-hour staging store come from SHOPIFY_JOURNEY_STAGES below; no new
               claims. Week numbers stay as text, bars are aria-hidden. */
            <div className="rounded-2xl border border-fj-neutral-200 bg-white p-6 md:p-8">
              <p
                className="font-fj-mono font-medium uppercase text-[#B23E13]"
                style={{ fontSize: '11px', letterSpacing: '0.14em' }}
              >
                YOUR LAUNCH PLAN
              </p>
              <p className="mt-3 font-fj-display text-[1.5rem] font-bold leading-[1.2] tracking-[-0.02em] text-fj-ink">
                Tell us where your store is today. We give you a launch date on the first call.
              </p>
              <ul className="mt-5 divide-y divide-fj-neutral-100 border-y border-fj-neutral-100">
                {SHOPIFY_TIMELINES.map((row) => (
                  <li key={row.scope} className="py-3.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-fj-body text-[0.9375rem] font-semibold text-fj-ink">{row.scope}</p>
                        <p className="mt-0.5 font-fj-body text-[0.8125rem] text-fj-neutral-600">{row.detail}</p>
                      </div>
                      <p className="shrink-0 font-fj-display text-[1rem] font-bold tracking-[-0.02em] tabular-nums text-[#B23E13]">
                        {row.weeks}
                      </p>
                    </div>
                    <span aria-hidden="true" className="relative mt-2 block h-[5px] rounded-full bg-fj-neutral-100">
                      <span
                        className="absolute inset-y-0 rounded-full bg-[#F05A28]"
                        style={{ left: `${(row.from / 14) * 100}%`, width: `${((row.to - row.from) / 14) * 100}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="mt-2 flex justify-between font-fj-mono text-[11px] tabular-nums text-fj-neutral-600">
                <span>Week 0</span>
                <span>7</span>
                <span>14</span>
              </div>
              <p className="mt-5 font-fj-body text-[0.8125rem] font-semibold text-fj-ink">A custom store, step by step</p>
              <ol className="mt-2 grid grid-cols-5 gap-1.5">
                {SHOPIFY_JOURNEY_STAGES.map((stage) => (
                  <li key={stage.number}>
                    <span aria-hidden="true" className="block h-[3px] rounded-full bg-fj-neutral-200" />
                    <span className="mt-1.5 block font-fj-body text-[11px] text-fj-neutral-600 sm:text-[0.75rem]">
                      {stage.title.replace('.', '')}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-fj-neutral-200 px-2.5 py-1.5 font-fj-mono text-[11px] text-fj-neutral-600">
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F05A28]" />
                  Staging store within 48 hours
                  <span aria-hidden="true">&rarr;</span>
                </span>
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2F7D4F]" />
                  Live after checkout tests
                </span>
              </p>
              <p className="mt-4 font-fj-body text-[0.8125rem] leading-relaxed text-fj-neutral-600">
                Every build includes custom design, payments and Shop Pay, shipping and tax setup, technical SEO, analytics, checkout testing on real phones, and support after launch.
              </p>
            </div>
          }
        />

        {/* ── 2. SHORT ANSWER + PROOF ──────────────────────────────────────── */}
        {/* Replaces the hero image band and BigThreeTrustBlock (whose showcase
            variant hardcodes "7-day delivery", contradicting the 3-5 week Shopify
            timeline). Proof is only published case studies plus a verbatim quote,
            and it says plainly that those stores run on Commerceflo, not Shopify. */}
        <section className="border-y border-fj-neutral-200 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1120px] px-6 md:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="fj-eyebrow">THE SHORT ANSWER</p>
                <h2 className="mt-3 font-fj-display text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em] text-fj-ink">
                  What a Shopify development agency should do for you
                </h2>
                <p
                  data-speakable
                  className="mt-5 font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600"
                >
                  FactoryJet is a registered Shopify Partner that designs, builds and supports custom Shopify stores for US brands. A custom-theme store takes 3 to 5 weeks. Shopify Plus, subscriptions, B2B wholesale or a migration takes 5 to 8 weeks. A headless Hydrogen storefront takes 8 to 14 weeks. You get one fixed price after a free call, you pay in milestones, and the theme code lands in your GitHub on launch day. After launch, the same team stays on for fixes and improvements.
                </p>
                <p className="mt-4 font-fj-body text-[1rem] leading-[1.7] text-fj-neutral-600">
                  Still deciding on a platform? Read{' '}
                  <Link href="/blog/shopify-vs-woocommerce-us-small-business-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                    Shopify vs WooCommerce for US small businesses
                  </Link>
                  , the{' '}
                  <Link href="/comparisons/shopify-vs-woocommerce" className="font-medium text-[#B23E13] underline underline-offset-2">
                    Shopify vs WooCommerce cost and feature comparison
                  </Link>
                  ,{' '}
                  <Link href="/comparisons/shopify-plus-vs-custom-headless-nextjs" className="font-medium text-[#B23E13] underline underline-offset-2">
                    Shopify Plus vs a custom Next.js storefront
                  </Link>
                  , or see all our{' '}
                  <Link href="/services/ecommerce-development" className="font-medium text-[#B23E13] underline underline-offset-2">
                    ecommerce development services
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
                      Store built by FactoryJet on Commerceflo.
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
                        {c.platform} &middot; {c.cta} <span aria-hidden="true">&rarr;</span>
                      </p>
                    </Link>
                  ))}
                </div>
                <p className="mt-5 font-fj-body text-[0.875rem] leading-relaxed text-fj-neutral-600">
                  500+ projects delivered since 2014.{' '}
                  <Link href="/case-studies" className="font-medium text-[#B23E13] underline underline-offset-2">
                    See all case studies
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. WHY SHOPIFY + CUSTOM THEME ───────────────────────────────── */}
        <ServiceExplanation
          eyebrow="WHY CUSTOM SHOPIFY"
          headline="Shopify Is the Right Platform. A Generic Theme Is the Wrong Move."
          lead="Shopify is the right platform for most US brands. But thousands of stores run on the same handful of free themes, and shoppers can tell."
          body={
            <>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 font-fj-body text-[0.875rem] text-fj-neutral-600">
                {['Custom Liquid theme', 'Shopify Plus and Hydrogen', 'Checkout and Klaviyo'].map((cap) => (
                  <li key={cap} className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-fj-neutral-400" />
                    {cap}
                  </li>
                ))}
              </ul>
              <p>
                Shopify gives you the infrastructure: reliable hosting, payment processing, inventory management, and the App Store ecosystem. What it doesn&apos;t give you is a storefront that converts your specific customers. That&apos;s a design and engineering problem, and it&apos;s exactly what a custom theme solves.
              </p>

              {/* Three facts buyers check: Figma approval, Liquid code, GitHub ownership */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'Figma', label: 'you approve every page first' },
                  { value: 'Liquid', label: 'clean, editable theme code' },
                  { value: 'GitHub', label: 'your code, from launch day' },
                ].map((b) => (
                  <div
                    key={b.value}
                    className="rounded-xl border border-fj-neutral-200 bg-white px-3 py-4 text-center shadow-sm"
                  >
                    <p
                      className="fj-display font-bold text-[#F05A28]"
                      style={{ fontSize: '1.375rem', lineHeight: 1, letterSpacing: '-0.03em' }}
                    >
                      {b.value}
                    </p>
                    <p
                      className="mt-1.5 font-fj-mono font-medium uppercase text-fj-neutral-400"
                      style={{ fontSize: '0.6875rem', letterSpacing: '0.07em' }}
                    >
                      {b.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-l-2 border-[#F05A28] pl-5 py-1">
                <p
                  className="font-fj-display font-semibold text-fj-ink"
                  style={{ fontSize: '1.1875rem', lineHeight: 1.35, letterSpacing: '-0.02em' }}
                >
                  The theme is not cosmetic. It decides how easily a shopper gets from product page to paid order.
                </p>
              </div>
              <p>
                We have seen what generic themes cost brands in lost sales, and what a properly built custom theme changes. We design in Figma. You approve every page before we build. Then we code in Liquid with high performance and clean SEO.
              </p>
              <p>
                We work with DTC brands and B2B wholesalers. We serve fashion and apparel companies. We also support food brands and high-AOV lifestyle retailers across the US. The industries differ; the standard of engineering doesn&apos;t.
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
                  FactoryJet Shopify Scorecard
                </p>
              </div>
              <div className="divide-y divide-fj-neutral-100 px-7">
                {[
                  { metric: 'Lighthouse Performance', score: '95+', note: 'custom theme, optimized images' },
                  { metric: 'Lighthouse SEO', score: '100', note: 'schema, canonical, sitemaps' },
                  { metric: 'Checkout testing', score: 'Real devices', note: 'iOS and Android, Shop Pay, PayPal, Stripe' },
                  { metric: 'Theme code', score: 'Yours', note: 'delivered to your GitHub on launch day' },
                  { metric: 'Core Web Vitals', score: 'Green', note: 'all three: LCP, CLS, INP' },
                ].map((item) => (
                  <div key={item.metric} className="flex items-center justify-between gap-4 py-3.5">
                    <div>
                      <p className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{item.metric}</p>
                      <p className="font-fj-mono text-[0.6875rem] text-fj-neutral-400" style={{ letterSpacing: '0.04em' }}>{item.note}</p>
                    </div>
                    <p className="fj-display flex-shrink-0 font-bold text-[#F05A28]" style={{ fontSize: '1.125rem', letterSpacing: '-0.02em' }}>
                      {item.score}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-fj-neutral-100 bg-fj-neutral-50 px-7 py-5">
                <div className="mb-2 h-[3px] w-8 rounded-full bg-[#F05A28]" aria-hidden="true" />
                <p className="fj-display font-semibold text-fj-ink" style={{ fontSize: '1rem', lineHeight: 1.3, letterSpacing: '-0.02em' }}>
                  Audited before every handover.
                </p>
              </div>
            </div>
          }
        />

        {/* ── 4. THE PROBLEM (DARK, the page's only dark section) ─────────────────────────────────────────── */}
        <StrategicDarkSection
          eyebrow="THE PROBLEM"
          headline="Your Shopify store looks fine. It's the conversion rate that's costing you."
          lead="Most Shopify stores lose sales they never see. Not because the product is wrong, but because the storefront was set up for convenience, not for buying."
          pillars={[
            {
              icon: '🐢',
              title: 'Slow themes kill mobile conversions.',
              body: 'The average Shopify store using a theme-store template loads in 4–6 seconds on mobile. Google data shows 53% of mobile users abandon a page after 3 seconds. A slow theme is not a minor inconvenience. It wastes your ad spend before a single product image loads.',
            },
            {
              icon: '📦',
              title: 'Generic product pages do not convert.',
              body: 'The same Dawn or Refresh theme layout used by 200,000 other Shopify stores will not communicate your product value. Your customer needs trust signals specific to your category. They need imagery that matches their expectations. They need an intentional CTA hierarchy designed around how they shop.',
            },
            {
              icon: '💸',
              title: 'Most agencies disappear after launch day.',
              body: 'The store goes live, the invoice clears, and the agency moves on. Then an app update breaks checkout and nobody who built it is around. We plan support into the project, and the team that built your store is the team that fixes it.',
            },
          ]}
        />

        {/* ── 5. OUR PROCESS ───────────────────────────────────────────────── */}
        <ServiceJourneyRow
          eyebrow="OUR PROCESS"
          headline="From Store Audit to Live Launch in 5 Stages."
          lead="A structured build process with design approval before engineering, a staging store before DNS switch, and a full Lighthouse audit before you sign off."
          stages={SHOPIFY_JOURNEY_STAGES}
          closingNote="5 STAGES · 3–5 WEEKS TO LAUNCH · FIGMA APPROVAL BEFORE BUILD · ZERO DOWNTIME LAUNCH."
        />

        {/* ── 5b. MID-PAGE CTA ─────────────────────────────────────────────── */}
        <MidPageCTA
          headline="Get a fixed quote and a launch date for your Shopify store"
          sub="Tell us what you sell, how many products you have and whether you are already on Shopify. We reply with a scope, a fixed price and a launch date. Nothing is billed by the hour."
          label="Get my Shopify quote"
          note="Working software on your own data before you sign. Founder replies within 24 hours."
        />

        {/* ── 6. WHAT WE BUILD ─────────────────────────────────────────────── */}
        <IndustriesGrid
          variant="cards"
          eyebrow="WHAT WE BUILD"
          headline="Shopify Development Services for US Ecommerce Brands"
          lead="As a Shopify ecommerce development company, we scope each engagement around where your business is today, from a custom theme on an existing store to a full Shopify Plus B2B platform."
          sectors={SHOPIFY_SERVICES}
        />

        {/* ── 7. STATS BAND ────────────────────────────────────────────────── */}
        <section
          className="py-12 md:py-16"
          style={{
            backgroundColor: '#FAFAF7',
            borderTop: '1.5px solid rgba(240,90,40,0.18)',
            borderBottom: '1.5px solid rgba(240,90,40,0.18)',
          }}
        >
          <div className="mx-auto max-w-[1120px] px-6 md:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:items-center lg:gap-16">

              {/* Stats */}
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                {SHOPIFY_STATS.map((stat) => (
                  <div key={stat.value}>
                    {stat.categoryLabel && (
                      <div
                        className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-fj-mono font-bold uppercase"
                        style={{
                          fontSize: '9px',
                          letterSpacing: '0.13em',
                          color: '#B23E13',
                          background: 'rgba(240,90,40,0.06)',
                          border: '1px solid rgba(240,90,40,0.22)',
                        }}
                      >
                        <span
                          className="inline-block h-1 w-1 rounded-full"
                          style={{ backgroundColor: '#F05A28' }}
                          aria-hidden="true"
                        />
                        {stat.categoryLabel}
                      </div>
                    )}
                    <p
                      className="fj-display font-bold"
                      style={{
                        fontSize: 'clamp(2.25rem, 4vw, 3.25rem)',
                        lineHeight: 1,
                        letterSpacing: '-0.04em',
                        color: '#F05A28',
                      }}
                    >
                      {stat.value}
                    </p>
                    <p
                      className="mt-3 font-fj-body font-semibold text-fj-ink"
                      style={{ fontSize: '0.9375rem', lineHeight: 1.5 }}
                    >
                      {stat.label}
                    </p>
                    {stat.microcopy && (
                      <p
                        className="mt-1.5 font-fj-body text-fj-neutral-400"
                        style={{ fontSize: '0.8125rem', lineHeight: 1.55 }}
                      >
                        {stat.microcopy}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Photo */}
              <div
                className="relative w-full overflow-hidden rounded-2xl"
                style={{ aspectRatio: '5 / 3' }}
              >
                <Image
                  src="/images/services/web-design-stats-photo.webp"
                  alt="Two people smiling at a laptop in a shared office while one points at a website homepage on the screen"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 380px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 8. TECH STACK ────────────────────────────────────────────────── */}
        <ServiceExplanation
          eyebrow="OUR TECH STACK"
          headline="Built on Shopify's Native Tools: No Bloated App Stacks"
          lead="We build in Liquid and Hydrogen, Shopify's own languages, so your theme performs at platform speed, not plugin speed."
          reverseOnDesktop
          body={
            <>
              <div className="flex flex-wrap gap-2" aria-hidden="true">
                {['Shopify Liquid', 'Hydrogen', 'Remix', 'Figma', 'Klaviyo', 'ReCharge', 'Yotpo', 'Shopify Flow'].map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-full border border-[rgba(240,90,40,0.25)] bg-[rgba(240,90,40,0.08)] px-3 py-1 font-fj-mono font-semibold uppercase text-[#B23E13]"
                    style={{ fontSize: '10px', letterSpacing: '0.10em' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p>
                <strong className="font-semibold text-fj-ink">Shopify Liquid</strong>: The native Shopify templating language. We write clean, well-commented Liquid with custom section schemas so your team can edit content from the theme editor without touching code.
              </p>
              <p>
                <strong className="font-semibold text-fj-ink">Shopify Hydrogen (React/Remix)</strong>, For headless builds where performance and design freedom are the priority. Hydrogen uses Shopify&apos;s Storefront API and ships with streaming SSR, giving sub-1-second page loads that standard Liquid can&apos;t match.
              </p>
              <p>
                <strong className="font-semibold text-fj-ink">Checkout Extensibility</strong>, For Shopify Plus clients who need custom checkout UI, post-purchase offer pages, and checkout-level discount logic without checkout.liquid hacks.
              </p>
              <p>
                <strong className="font-semibold text-fj-ink">Klaviyo + Email Flows</strong>: We configure welcome series, abandoned cart, browse abandonment, back-in-stock, and post-purchase flows: all matched to your brand identity, not Klaviyo&apos;s defaults.
              </p>
              <p>
                <strong className="font-semibold text-fj-ink">Shopify Flow</strong>: For Plus merchants: automated order tagging, fraud flagging, customer segmentation, and cross-store inventory alerts built in Shopify&apos;s native automation tool.
              </p>
            </>
          }
          rightSlot={
            <div
              className="w-full overflow-hidden rounded-2xl bg-white shadow-sm"
              style={{
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'rgb(229, 231, 235)',
                borderTopWidth: '2px',
                borderTopColor: '#F05A28',
              }}
            >
              <div className="border-b border-fj-neutral-100 px-8 py-5">
                <p className="font-fj-mono font-medium uppercase text-fj-neutral-400" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>
                  Shopify Tech Stack
                </p>
              </div>
              <div className="divide-y divide-fj-neutral-100 px-8">
                {[
                  { category: 'Storefront', tools: 'Shopify Liquid, Hydrogen (React/Remix)' },
                  { category: 'Design', tools: 'Figma, custom component library' },
                  { category: 'Email', tools: 'Klaviyo (flows, templates, segmentation)' },
                  { category: 'Subscriptions', tools: 'ReCharge, Skio' },
                  { category: 'Reviews', tools: 'Yotpo, Okendo, Judge.me' },
                  { category: 'Shipping', tools: 'ShipStation, Shippo, EasyPost' },
                  { category: 'Analytics', tools: 'GA4, Meta Pixel, Triple Whale' },
                ].map((item) => (
                  <div key={item.category} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-[rgba(240,90,40,0.50)]" aria-hidden="true" />
                      <p className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{item.category}</p>
                    </div>
                    <p className="text-right font-fj-body text-[0.875rem] text-fj-neutral-600">{item.tools}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-fj-neutral-100 bg-fj-neutral-50 px-8 py-5">
                <div className="mb-2 h-[3px] w-8 rounded-full bg-[#F05A28]" aria-hidden="true" />
                <p className="fj-display font-semibold text-fj-ink" style={{ fontSize: '1.0625rem', lineHeight: 1.3, letterSpacing: '-0.02em' }}>
                  Shopify-native. No third-party lock-in.
                </p>
              </div>
            </div>
          }
        />

        {/* ── 9. US MARKET CONTEXT ─────────────────────────────────────────── */}
        <CityContextSection
          eyebrow="THE US SHOPIFY MARKET"
          headline="Shopify Dominates US E-Commerce. Most Stores Still Underperform."
          leadParagraphs={[
            "Shopify powers 29% of all e-commerce websites globally and holds the number one market share position in the United States. It processes over $378 billion in gross merchandise volume annually across 2.85 million live stores. The infrastructure is exceptional. The average store's conversion rate, around 1.4%, is not.",
            "FactoryJet builds custom Shopify stores for high-growth US brands across the country. We understand what DTC brands, B2B wholesalers, and local retailers need. They need professional design, fast product pages, and checkout flows that retain customers without excessive technical debt.",
            "The brands we build for run the numbers first. At 5,000 visitors a month and an $80 average order, every half point of conversion rate is worth $2,000 a month in sales. Do that sum on your own store before you talk to any agency, including us.",
          ]}
          bodySlot={
            <>
              <div className="border-l-2 border-[#F05A28] py-1 pl-5" aria-hidden="true">
                <p className="fj-display font-semibold text-fj-ink" style={{ fontSize: '1.125rem', lineHeight: 1.35, letterSpacing: '-0.02em' }}>
                  Same traffic. Better theme. More revenue.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2" aria-hidden="true">
                {['Austin TX', 'Miami FL', 'Denver CO', 'Nashville TN', 'Portland OR', 'Charlotte NC', 'Raleigh NC', 'Tampa FL'].map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center rounded-full border border-[rgba(240,90,40,0.25)] bg-[rgba(240,90,40,0.08)] px-3 py-1 font-fj-mono font-medium text-[#B23E13]"
                    style={{ fontSize: '10px', letterSpacing: '0.08em' }}
                  >
                    {city}
                  </span>
                ))}
              </div>
            </>
          }
          stats={US_SHOPIFY_STATS}
        />

        {/* ── 9b. INTERACTIVE ROI CALCULATOR ──────────────────────────────── */}
        <section className="bg-[#FFF8F5] py-16 md:py-24 border-y border-[#E7DED6]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <EcommerceRoiCalculator
              source="us_shopify_development_service_page"
              defaultPlatform="shopify"
              defaultTarget="shopify-plus"
            />
          </div>
        </section>

        {/* ── 10. COMPARISON TABLE ─────────────────────────────────────────── */}
        <ComparisonTable
          eyebrow="WHICH BUILD YOU NEED"
          headline="Theme customisation, custom build or Shopify Plus: what each phase includes"
          lead="Most stores need one of three builds. We recommend the smallest one that does the job, and each is scoped and priced as its own phase."
          columns={COMPARISON_COLUMNS}
          rows={COMPARISON_ROWS}
          footer={
            <>
              Many brands start with theme customisation and move to a custom build later. For typical market costs, read{' '}
              <Link href="/blog/shopify-development-cost-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                Shopify development cost in 2026
              </Link>
              .
            </>
          }
        />

        {/* ── 10b. CUSTOM AND ENTERPRISE SHOPIFY ───────────────────────────── */}
        <section id="custom-enterprise-shopify" className="border-y border-fj-neutral-200 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1120px] px-6 md:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="fj-eyebrow">CUSTOM AND ENTERPRISE</p>
                <h2 className="mt-3 font-fj-display text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em] text-fj-ink">
                  Custom and enterprise Shopify development
                </h2>
                <p className="mt-4 font-fj-body text-[1rem] leading-[1.7] text-fj-neutral-600">
                  Four questions buyers ask before a custom theme, a private app or a Shopify Plus build. For B2B on Plus, see{' '}
                  <Link href="/services/shopify-plus-b2b" className="font-medium text-[#B23E13] underline underline-offset-2">
                    Shopify Plus B2B development
                  </Link>
                  .
                </p>
              </div>
              <dl className="grid gap-4 lg:col-span-8">
                {CUSTOM_SHOPIFY_FAQS.map((f) => (
                  <div key={f.question} className="rounded-2xl border border-fj-neutral-200 bg-fj-cream p-6">
                    <dt className="font-fj-display text-[1.125rem] font-bold leading-snug tracking-[-0.02em] text-fj-ink">{f.question}</dt>
                    <dd className="faq-answer mt-2 font-fj-body text-[0.9375rem] leading-relaxed text-fj-neutral-600">{f.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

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
                  How pricing works for a Shopify build
                </h2>
                <p className="mt-5 font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600">
                  We do not publish one price, because a 40-product theme build and a Shopify Plus B2B store synced to NetSuite are different jobs. What we do promise: one fixed price for an agreed scope, written down before work starts, paid in milestones. Nothing is billed by the hour.
                </p>
                <ul className="mt-6 space-y-3 font-fj-body text-[1rem] leading-[1.6] text-fj-neutral-600">
                  <li><strong className="font-semibold text-fj-ink">Theme work.</strong> A custom theme costs more than adjusting a premium one, and less than a headless Hydrogen build.</li>
                  <li><strong className="font-semibold text-fj-ink">Catalog size.</strong> More products, variants and custom fields mean more setup and testing.</li>
                  <li><strong className="font-semibold text-fj-ink">Migration.</strong> Moving products, customers, orders and SEO from an old store adds scope.</li>
                  <li><strong className="font-semibold text-fj-ink">Integrations.</strong> ERP, 3PL, subscriptions and B2B pricing each add work.</li>
                  <li><strong className="font-semibold text-fj-ink">Running costs.</strong> Platform and app fees are billed to you directly by Shopify and the app makers, so you always see them.</li>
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
                      <Link href="/blog/the-true-cost-of-shopify-plus-2026" className="font-medium text-[#B23E13] underline underline-offset-2">
                        The true cost of Shopify Plus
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

        {/* ── 11c. HOUSE TERMS ─────────────────────────────────────────────── */}
        <section id="terms" className="border-y border-fj-neutral-200 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1120px] px-6 md:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <p className="fj-eyebrow">HOW WE WORK</p>
                <h2 className="mt-3 font-fj-display text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em] text-fj-ink">
                  Terms on every Shopify build
                </h2>
                <p className="mt-4 font-fj-body text-[1rem] leading-[1.7] text-fj-neutral-600">
                  Six terms, written into the proposal before work starts.
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                {HOUSE_TERMS.map((x) => (
                  <li key={x.t} className="rounded-2xl border border-fj-neutral-200 bg-fj-cream p-5">
                    <p className="font-fj-display text-lg font-semibold text-fj-ink">{x.t}</p>
                    <p className="mt-1 font-fj-body text-[15px] leading-relaxed text-fj-neutral-600">{x.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── 12. PRICING ──────────────────────────────────────────────────── */}
        <div id="pricing">
          <PricingTiers
            eyebrow="PRICING"
            headline="Transparent, Fixed-Price Shopify Development"
            lead="No hourly billing. No scope surprises. Every tier includes a fixed scope, fixed price, and a timeline we stand behind."
            tiers={PRICING_TIERS}
            footnote="Shopify's own plan fee is billed directly by Shopify. App subscription fees (Klaviyo, ReCharge, etc.) go directly to app providers, not marked up by FactoryJet. Every scope, including custom Plus work, is quoted after a free discovery call."
          />
        </div>

        {/* ── 13. WHY FACTORYJET (light, was dark) ─────────────────────────── */}
        {/* Converted to a light band on 2026-09-28 so the page keeps a single dark
            section, per the page build spec. The "120+ store builds" claim was dropped
            because it is not in the confirmed-claims list. */}
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1120px] px-6 md:px-8">
            <p className="fj-eyebrow">WHY FACTORYJET</p>
            <h2 className="mt-3 max-w-[26ch] font-fj-display text-[clamp(1.625rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.03em] text-fj-ink">
              We build the store, then we stay to look after it.
            </h2>
            <p className="mt-4 max-w-[62ch] font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600">
              We are a registered Shopify Partner with 500+ projects delivered since 2014. Design, Liquid development, launch and support all come from one team, so nobody hands you off.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
              {[
                {
                  title: 'We recommend the smallest build that works.',
                  body: 'If a premium theme with a few custom sections will do the job, we will say so. If you need Plus or headless, we will explain why in plain numbers before you commit.',
                  span: 'md:col-span-5',
                },
                {
                  title: 'Design decisions made for buying, not for the portfolio.',
                  body: 'Where the size guide sits, when the sticky cart appears, how the mobile product page stacks, which trust signals show near Add to Cart. Every checkout field we remove is one less reason to leave.',
                  span: 'md:col-span-7',
                },
                {
                  title: 'Your code, your hosting, your GitHub, on launch day.',
                  body: 'The full Liquid codebase lands in your GitHub on launch day. No proprietary builder, no lock-in, and any Shopify developer can maintain it.',
                  span: 'md:col-span-7',
                },
                {
                  title: 'Support after launch, from the people who built it.',
                  body: 'Defects are fixed inside the build price for a cover period agreed before work starts. After that, fixes, seasonal updates and new features are each quoted and approved, with no monthly minimum.',
                  span: 'md:col-span-5',
                },
              ].map((p) => (
                <div key={p.title} className={`rounded-2xl border border-fj-neutral-200 bg-fj-cream p-7 ${p.span}`}>
                  <div className="mb-4 h-[3px] w-8 rounded-full bg-[#F05A28]" aria-hidden="true" />
                  <h3 className="font-fj-display text-[1.1875rem] font-bold leading-snug tracking-[-0.02em] text-fj-ink">{p.title}</h3>
                  <p className="mt-3 font-fj-body text-[0.9375rem] leading-relaxed text-fj-neutral-600">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 13b. HIRE A SHOPIFY DEVELOPER ─────────────────────────────────── */}
        <section className="py-14 md:py-20 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">HIRE SHOPIFY DEVELOPERS</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F0F12] mb-5 max-w-3xl">Hire a Shopify developer or a dedicated Shopify expert</h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="text-[#3A3A40] leading-relaxed space-y-4">
                <p>
                  Most US brands avoid marketplace gigs. They prefer to <strong>hire a Shopify developer</strong> with a proven track record. Every FactoryJet project pairs you with a dedicated Shopify expert. We design, code, and deploy your store directly without account managers or contractor handoffs.
                </p>
                <p>
                  Need ongoing engineering help? The same developer handles theme updates, app setups, conversion tests and seasonal landing pages, each quoted and approved first, with no monthly minimum. See how our{' '}
                  <Link href="/services/shopify-maintenance-services" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify maintenance and support</Link> work. Need broader technical architecture? Explore our{' '}
                  <Link href="/services/ecommerce-development" className="text-[#B23E13] font-medium underline underline-offset-2">ecommerce development services</Link>. Already live and scaling? Review our{' '}
                  <Link href="/services/shopify-seo" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify SEO services</Link>. For a custom Online Store 2.0 theme coded from scratch, see{' '}
                  <Link href="/services/shopify-theme-development" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify theme development</Link>. For agents that work on orders, returns and ERP sync inside the store, see{' '}
                  <Link href="/services/shopify-ai-agents" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify AI agents</Link>. To change what checkout asks for, offers or allows, see{' '}
                  <Link href="/services/shopify-checkout-customization" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify checkout customization</Link>. For a Korean skincare or cosmetics brand opening a US store, see{' '}
                  <Link href="/services/shopify-development/korean-beauty-brands" className="text-[#B23E13] font-medium underline underline-offset-2">US Shopify stores for Korean beauty brands</Link>. To keep stock, prices and your books in step with the store, see{' '}
                  <Link href="/services/shopify-quickbooks-integration" className="text-[#B23E13] font-medium underline underline-offset-2">Shopify QuickBooks integration</Link>. To add a Shopify store to a WordPress site you already run, see{' '}
                  <Link href="/services/wordpress-shopify-integration" className="text-[#B23E13] font-medium underline underline-offset-2">WordPress Shopify integration</Link>.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E0] bg-white p-7">
                <h3 className="text-xl font-bold text-[#0F0F12] mb-3">When teams hire a Shopify expert from FactoryJet</h3>
                <ul className="space-y-2.5 text-[#3A3A40] text-[15px]">
                  <li>• You&apos;ve outgrown a template and need a custom Shopify build.</li>
                  <li>• Your in-house team needs a Shopify developer for overflow work.</li>
                  <li>• A previous freelancer disappeared mid-project.</li>
                  <li>• You&apos;re migrating to Shopify and want it done once, correctly.</li>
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

        {/* ── 13c. THEME DEVELOPMENT, CUSTOMIZATION & STORE DESIGN ───────────── */}
        <section className="py-14 md:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">DESIGN &amp; CUSTOMIZATION</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F0F12] mb-5 max-w-3xl">Shopify theme development, customization &amp; store design</h2>
            <p className="text-[#3A3A40] leading-relaxed max-w-3xl mb-8">
              As a Shopify website design agency, we pair design and development from day one. Every build unites a Shopify designer with the Liquid engineer. We build custom themes from scratch or refine premium themes. We also overhaul high-traffic product pages. One dedicated team owns both the visual look and the conversion math.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF7] p-6">
                <h3 className="text-lg font-bold text-[#0F0F12] mb-2">Custom Shopify theme development</h3>
                <p className="text-[#3A3A40] text-[15px] leading-relaxed">We design in Figma and code in clean Liquid. Your team can edit every section directly in the theme editor.</p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF7] p-6">
                <h3 className="text-lg font-bold text-[#0F0F12] mb-2">Shopify store customization</h3>
                <p className="text-[#3A3A40] text-[15px] leading-relaxed">We refine existing themes through custom metafields, app styling, and checkout enhancements without requiring a full rebuild.</p>
              </div>
              <div className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF7] p-6">
                <h3 className="text-lg font-bold text-[#0F0F12] mb-2">Shopify store design &amp; redesign</h3>
                <p className="text-[#3A3A40] text-[15px] leading-relaxed">Our designers rebuild visual hierarchy, mobile flows, and trust elements to boost actual revenue.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 14. FAQ ──────────────────────────────────────────────────────── */}
        <FAQ
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          headline="Everything You Need to Know Before You Start"
          lead="The questions we answer on every Shopify discovery call, answered here, without the runaround."
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />
        <p className="max-w-6xl mx-auto px-6 pb-8 text-sm text-[#3A3A40]">
          B2B plan limits checked 25 November 2026: <a href={SHOPIFY_B2B_PLAN_SOURCE} className="text-[#B23E13] underline underline-offset-2">Shopify’s current B2B features by plan</a>.
        </p>

        {/* Cities We Serve, internal linking for SEO */}
        <section className="py-10 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">Serving the US</p>
            <h2 className="text-2xl font-bold text-[#0F0F12] mb-6">Shopify Development Services by City</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { city: 'Austin, TX', href: '/austin/ecommerce-development/' },
                { city: 'Denver, CO', href: '/denver/ecommerce-development/' },
                { city: 'Nashville, TN', href: '/nashville/ecommerce-development/' },
                { city: 'Charlotte, NC', href: '/charlotte/ecommerce-development/' },
                { city: 'Raleigh, NC', href: '/raleigh/ecommerce-development/' },
              ].map(({ city, href }) => (
                <Link key={href} href={href} className="px-4 py-2 rounded-full border border-[#B23E13] text-[#B23E13] text-sm font-medium hover:bg-[#B23E13] hover:text-white transition-colors">
                  {city}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Related Reading, internal linking to blog posts */}
        <section className="py-10 bg-[#FAFAF7]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">Related Reading</p>
            <h2 className="text-2xl font-bold text-[#0F0F12] mb-6">Keep learning before you commit</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link href="/blog/shopify-vs-woocommerce-us-small-business-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Shopify vs WooCommerce for US small businesses in 2026</p>
              </Link>
              <Link href="/blog/boise-shopify-development-guide-idaho-small-business-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Boise Shopify development for Idaho small businesses</p>
              </Link>
              <Link href="/blog/austin-ecommerce-checkout-optimization-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Austin ecommerce checkout optimization playbook</p>
              </Link>
            </div>
          </div>
        </section>

        {/* ── 15. FINAL CTA ─────────────────────────────────────────────────── */}
        <div id="final-cta">
          <FinalCTA
            variant="light"
            eyebrow="READY TO START"
            headline="Book a free Shopify store audit"
            sub="In 30 minutes we look at your current store or plan, point out the pages losing you the most sales, and recommend what to fix first. Then we send a fixed price and a launch date in writing. No pitch, no pressure."
            primaryCta={{ label: 'Book Your Free Store Audit', modal: true, region: 'us' }}
            secondaryCta={{ label: 'See Case Studies', href: '/case-studies' }}
            objectionHandler="Fixed price. You own the code. Support after launch. Registered Shopify Partner."
          />
        </div>

      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
