import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/v2/SiteHeader';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import SiteFooter from '@/components/v2/SiteFooter';
import FAQ from '@/components/v2/FAQ';
import AuthorCard from '@/components/v2/AuthorCard';
import CommerceRoiCalculator from '@/components/v2/CommerceRoiCalculator';
import EcommerceCityLinksUS from '@/components/v2/EcommerceCityLinksUS';
import HeroInlineForm from '@/components/HeroInlineForm';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import { twinAlternates } from '@/data/hreflangMap';
import '@/components/v2/PlatformPage.css';

const PAGE_MODIFIED = '2026-12-04';
const CANONICAL = 'https://factoryjet.com/services/shopify-migration-agency';
// One title and one description, used in metadata, Open Graph, Twitter and the WebPage schema.
const TITLE = 'Shopify Migration Services & Agency, USA | FactoryJet';
const DESCRIPTION =
  'Shopify migration services for US brands leaving Magento, WooCommerce, BigCommerce or Salesforce. Every record checked, every URL redirected, in 5 to 8 weeks.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL, languages: twinAlternates['shopify-migration'] },
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    images: [
      {
        url: 'https://factoryjet.com/images/us/shopify-migration/hero-migration-engineer-progress-bars.webp',
        width: 1024,
        height: 1024,
        alt: 'Shopify migration engineering dashboard',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['https://factoryjet.com/images/us/shopify-migration/hero-migration-engineer-progress-bars.webp'],
  },
};

const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: '/' },
  { name: 'Services', url: '/services' },
  { name: 'Shopify Migration Agency', url: CANONICAL },
];

const MIGRATION_PLATFORMS = [
  {
    name: 'Magento / Adobe Commerce',
    slug: 'magento-to-shopify',
    link: '/replatforming/magento-to-shopify',
    badge: 'High Enterprise Demand',
    pain: 'Costly cloud hosting bills reach $4,000 to $15,000 monthly. Teams battle endless PHP security patches and fragile extensions. Slow catalog rendering hurts conversions.',
    solution: 'Automated database ETL converts complex EAV catalogs into clean Shopify metafields. Customer records and past orders move with them.',
    keyStats: ['Hosting run by Shopify.', 'Zero server patching.', 'Sub-second checkout.'],
  },
  {
    name: 'WooCommerce / WordPress',
    slug: 'woocommerce-to-shopify',
    link: '/replatforming/woocommerce-to-shopify',
    badge: 'DTC & High-Growth Brands',
    pain: 'High-volume flash sales trigger database deadlocks and cart crashes. Plugin updates frequently break checkout steps. Slow mobile speeds degrade user experience.',
    solution: 'We migrate all products, order histories, and subscription tokens to Shopify Plus. Customers enjoy one-tap Shop Pay checkout on a platform Shopify reports at 99.99% average uptime during its biggest sales events.',
    keyStats: ['99.99% uptime.', '1-tap Shop Pay.', 'Automated tax & fraud.'],
  },
  {
    name: 'BigCommerce Enterprise',
    slug: 'bigcommerce-to-shopify-plus',
    link: '/replatforming/bigcommerce-to-shopify-plus',
    badge: 'B2B & Multi-Storefront',
    pain: 'Store owners face restrictive checkout customization limits and fragmented app tools. Sluggish API response times degrade speed during catalog promotions.',
    solution: 'We migrate B2B price lists and company accounts to Shopify Plus. We set Net terms and custom rules in Checkout Extensibility.',
    keyStats: ['Unified B2B + DTC.', 'Custom checkout rules.', 'Fast Storefront GraphQL.'],
  },
  {
    name: 'Salesforce Commerce Cloud (SFCC)',
    slug: 'salesforce-commerce-cloud-to-shopify-plus',
    link: '/replatforming/salesforce-commerce-cloud-to-shopify-plus',
    badge: 'Global Enterprise Scale',
    pain: 'Brands face steep percentage-of-GMV licensing fees and proprietary vendor lock-in. Multi-month developer onboarding cycles stall product releases.',
    solution: 'We migrate multi-location catalogs to Shopify Plus Markets and modern Next.js frontends.',
    keyStats: ['Hosting run by Shopify.', 'Modern React/Next.js stack.', 'Rapid sprint cadence.'],
  },
  {
    name: 'Custom PHP / Laravel / Rails',
    slug: 'custom-monolith-to-shopify',
    link: '/replatforming',
    badge: 'Bespoke Monoliths',
    pain: 'Legacy monoliths create dangerous single-point failures and tech debt. Unmaintained payment gateways create severe operational risks when core staff leave.',
    solution: 'We extract custom business logic into Shopify Functions and Webhooks. This eliminates custom servers and PCI compliance overhead completely.',
    keyStats: ['Zero technical debt.', 'PCI-DSS Level 1 compliance.', 'Full API extensibility.'],
  },
  {
    name: 'Squarespace / Wix',
    slug: 'squarespace-to-shopify',
    link: '/replatforming/squarespace-to-shopify',
    badge: 'Scaling SMBs',
    pain: 'Brands face strict catalog size limits and rigid checkouts. Basic platforms lack advanced ERP sync and global currency tools.',
    solution: 'We migrate catalogs and collections to custom Shopify themes. Stores gain multi-carrier shipping automation and higher conversions.',
    keyStats: ['Uncapped catalog scaling.', 'Multi-carrier shipping rules.', 'Advanced marketing integrations.'],
  },
  {
    name: 'Cafe24 (Korea)',
    slug: 'cafe24-to-shopify',
    link: '/services/shopify-development/korean-beauty-brands',
    badge: 'Korean Brands Selling to the US',
    pain: 'Korean stores built for Korean shoppers: prices in won, Korean payment methods, and product copy written in Korean for a Korean audience.',
    solution: 'We build a separate US store on Shopify, move products, customers and order history, redirect old URLs, and rewrite the copy in English for US shoppers. The Korean store keeps running.',
    keyStats: ['USD pricing and US checkout.', 'Korean store stays live.', 'English copy, not translation.'],
  },
];

const MIGRATION_DATA_PROTOCOLS = [
  {
    title: '100,000+ SKU Catalog & Metafields ETL.',
    desc: 'We map complex legacy databases directly into Shopify variants. We convert custom attributes into structured Metafields and check the converted values against the source.',
    points: ['Variant attribute preservation.', 'Media asset CDN transfer.', 'Custom metadata schema mapping.'],
  },
  {
    title: 'Customer Accounts & Sign-in After the Move.',
    desc: 'Shopify cannot import passwords from another store, so we move the customer records, addresses and past orders, and set up sign-in by email code. A short email before launch tells customers how to sign in.',
    points: ['Customer records and past orders.', 'Loyalty point & credit migration.', 'Encrypted customer data transfer.'],
  },
  {
    title: 'Historical Orders, Invoices & Tax Reconciliation.',
    desc: 'We import past orders, line items, and refund records into Shopify Plus. This ensures smooth customer service and accurate ERP financial reporting.',
    points: ['Order counts and totals reconciled against the source.', 'Financial settlement checks.', 'ERP & accounting sync continuity.'],
  },
  {
    title: '1:1 301 URL Redirect Mapping & SEO Shield.',
    desc: 'Every legacy URL maps to Shopify with strict 301 redirects. This preserves backlinks, domain authority, and search traffic.',
    points: ['Crawl check for 404s after launch.', 'Google Search Console sync.', 'Backlink juice preservation.'],
  },
];

const ENTERPRISE_ETL_DATA = [
  {
    entity: 'Products & Multi-Variant Matrix.',
    source: 'Magento catalog_product_entity, WooCommerce wp_posts + wp_postmeta, SFCC product-catalog XML.',
    destination: 'Shopify GraphQL ProductCreate & ProductVariantsCreate mutations.',
    transformation: 'We normalize EAV attributes into Shopify options. Custom fields map directly to Metafields.',
    validation: 'Automated SKU counts verify variant parity. Image assets pass CDN delivery checks.',
  },
  {
    entity: 'Customer Accounts.',
    source: 'Legacy customer database tables, historical addresses, marketing consent and order history.',
    destination: 'Shopify customer records, linked to their imported orders.',
    transformation: 'Passwords stay behind, because Shopify cannot import them. Customers sign in with their email address and a one-time code.',
    validation: 'We check customer counts and sample order histories against the old store, and test sign-in before launch.',
  },
  {
    entity: 'Historical Orders & Invoices.',
    source: 'Legacy sales_order, order line items, tax breakdown tables, fulfillment tracking numbers.',
    destination: 'Shopify Plus Orders API with historical fulfillment status and financial transaction logs.',
    transformation: 'We map line items, invoice IDs, and coupons. Ledger keys sync with ERP accounting systems.',
    validation: 'Financial settlement checks run against ledgers. Balances reconcile penny for penny.',
  },
  {
    entity: 'B2B Wholesale Price Lists & Accounts.',
    source: 'Custom B2B price tables and group tiers. Net payment terms and locations.',
    destination: 'Shopify Plus Native B2B Company, Location & Catalogs GraphQL schemas.',
    transformation: 'We map corporate hierarchies and tiered price lists. Company locations map to native B2B rules.',
    validation: 'We run wholesale checkout simulations. Buyer permissions and draft orders pass testing.',
  },
  {
    entity: 'SEO URL Rewrite Hierarchies.',
    source: 'Legacy url_rewrite tables, historical XML sitemaps, Google Search Console indexed URL inventory.',
    destination: 'Cloudflare Edge Worker 301 Redirect Rules & Shopify URL Redirect API.',
    transformation: 'We map legacy paths to Shopify URLs via regex. We strip query strings and old file extensions.',
    validation: 'Automated crawl checks verify 301 statuses. Redirect loops and chains are flagged and fixed.',
  },
];

const MIGRATION_ROADMAP = [
  {
    phase: 'Phase 1: Discovery, Architecture & Data Modeling.',
    timeline: 'Weeks 1 to 2.',
    desc: 'We extract legacy schemas and audit third-party integrations. We map custom product types and business logic into a data matrix.',
    deliverables: [
      'Full data dictionary and field mapping matrix. Covers products, customers, orders, and metafields.',
      'Third-party application rationalization matrix. Full API replacement strategy.',
      'Technical SEO baseline crawl audit. Complete legacy URL indexation inventory.',
      'Security and risk assessment. Full audit for customer auth and payment data.',
    ],
  },
  {
    phase: 'Phase 2: Automated ETL Pipeline & Test Migration.',
    timeline: 'Weeks 3 to 4.',
    desc: 'We write custom ETL scripts in Python and Node.js. Then we run test imports into a private staging store.',
    deliverables: [
      'Automated extraction scripts with idempotency safeguards. Full data sanitization.',
      'Initial staging import of full product catalog. Complete collections and custom metafields.',
      'Automated data validation reports. Flags missing attributes, orphan variants, or image issues.',
      'Review and sign-off on product presentation. Full alignment with category managers.',
    ],
  },
  {
    phase: 'Phase 3: Storefront Engineering & Custom App Integration.',
    timeline: 'Weeks 5 to 7.',
    desc: 'Our team builds your custom theme or Next.js frontend. We wire ERP middleware and checkout extensions.',
    deliverables: [
      'Custom Liquid 2.0 theme build. Decoupled Next.js 15 App Router storefront.',
      'Algolia or Searchspring instant search. Fast faceted filtering integration.',
      'Shopify Checkout Extensibility UI components. Custom upsells and shipping validation rules.',
      'ERP and WMS bidirectional middleware sync. NetSuite, SAP, Acumatica, and Brightpearl.',
    ],
  },
  {
    phase: 'Phase 4: Customer, Order & Subscription Data Migration.',
    timeline: 'Week 8.',
    desc: 'We migrate past orders, tax records, and tracking codes. Customer accounts and subscription contracts transfer cleanly.',
    deliverables: [
      'Historical order records and invoice data. Financial settlement checks.',
      'Customer profile migration. Sign-in by email code, plus the pre-launch customer email.',
      'Subscription contract migration. Recharge, Skio, or native Shopify Subscriptions.',
      'Loyalty points and reward balances transferred. Balances checked before and after cutover.',
    ],
  },
  {
    phase: 'Phase 5: Technical SEO Audit & 301 Redirect Shield.',
    timeline: 'Week 9.',
    desc: 'This is the Shopify SEO migration step. We validate the 1:1 301 redirect map at the edge. We verify canonical tags, sitemaps, and schema.',
    deliverables: [
      '1:1 301 permanent redirect map uploaded. Validated across staging edge proxies.',
      'Deep JSON-LD Schema.org graphs. Product, AggregateOffer, BreadcrumbList, Organization.',
      'Core Web Vitals lab and field validation before launch.',
      'Pre-launch Google Search Console URL inspection. Crawler simulation testing.',
    ],
  },
  {
    phase: 'Phase 6: End-to-End UAT, Load Testing & Staging Sign-Off.',
    timeline: 'Week 10.',
    desc: 'We test order placement, inventory deduction, and payment capture on staging stores. We verify tax rules, order tracking, and refund processing.',
    deliverables: [
      'End-to-end transactional testing. Covers credit cards, Shop Pay, PayPal, Apple Pay, and Klarna.',
      'Automated load testing. Simulates 10,000+ concurrent shoppers during flash-sale scenarios.',
      'ERP order ingestion checks. Inventory deduction testing in sandbox environments.',
      'Formal UAT sign-off. Full review across e-commerce, marketing, operations, and finance teams.',
    ],
  },
  {
    phase: 'Phase 7: DNS Cutover & Post-Launch Monitoring.',
    timeline: 'Launch Day & Post-Launch.',
    desc: 'We execute live cutovers using Cloudflare Edge routing. Delta order syncing runs smoothly. Defects are fixed inside the build price for a cover period agreed before work starts.',
    deliverables: [
      'Delta sync of orders and customers. Captures records during the final cutover window.',
      'Planned DNS switchover with order sync. Live transaction settlement and webhook monitoring.',
      'Immediate post-launch search crawler indexing monitoring and 404 error log scanning.',
      'Defects fixed inside the build price for an agreed cover period; further support optional, with no monthly minimum.',
    ],
  },
];

const FAQ_LINK = { color: '#B23E13', textDecoration: 'underline', textUnderlineOffset: 3 } as const;

// FAQPage schema below maps from this one array. Where an item has answerContent, its
// visible text must equal `answer` word for word.
const FAQS = [
  {
    question: 'Which Shopify agency specializes in store migrations?',
    answer:
      'FactoryJet is a Shopify migration agency. We move stores to Shopify and Shopify Plus from WooCommerce, BigCommerce, Salesforce Commerce Cloud, Magento, Squarespace and Wix, map every old URL to a 301 redirect and check every record before launch. Our list of Shopify migration agencies for US brands compares FactoryJet with 9 other firms, sorted by the platform you are leaving. For Magento moves, our Magento to Shopify Plus list compares FactoryJet with 11 other firms.',
    answerContent: (
      <>
        {'FactoryJet is a Shopify migration agency. We move stores to Shopify and Shopify Plus from WooCommerce, BigCommerce, Salesforce Commerce Cloud, Magento, Squarespace and Wix, map every old URL to a 301 redirect and check every record before launch. Our '}
        <Link href="/blog/best-shopify-migration-agencies-2026" style={FAQ_LINK}>list of Shopify migration agencies for US brands</Link>
        {' compares FactoryJet with 9 other firms, sorted by the platform you are leaving. For Magento moves, our '}
        <Link href="/blog/best-magento-to-shopify-plus-migration-agencies-2026" style={FAQ_LINK}>Magento to Shopify Plus list</Link>
        {' compares FactoryJet with 11 other firms.'}
      </>
    ),
  },
  {
    question: "Will our organic Google search traffic drop after migrating to Shopify Plus?",
    answer: "Rankings can move for a few weeks after any platform change, and Google says so in its own site-move guidance. We keep that dip small and short. We map every legacy URL to its exact Shopify target with a 301 redirect, carry over titles, meta descriptions, headings and structured data, and watch Google Search Console daily after launch so we can fix any page that drops.",
  },
  {
    question: "How do you prevent 404 errors during migration?",
    answer: "We crawl every URL indexed by search engines and historical server logs. Then we build a full 1:1 redirect map. Redirects run at the edge via Cloudflare Workers and Shopify native rules. After launch we crawl again and fix any URL that returns a 404.",
  },
  {
    question: "What happens to our historical order records and invoices?",
    answer: "We migrate all past order records, line items, and addresses into Shopify Plus. Tax breakdowns, discount codes, and tracking numbers transfer cleanly. Your team retains complete order visibility in Shopify admin and ERP systems.",
  },
  {
    question: "Can existing customers log into Shopify without resetting their passwords?",
    answer: "No, and no agency can change that. Shopify's help page on importing customers says passwords are encrypted outside Shopify and cannot be migrated from another store. Customer records, addresses and past orders do move. On Shopify's current customer accounts nobody needs a password: a customer types their email address and gets a one-time six-digit code. Multipass, the Shopify Plus feature once used to carry logins across, is no longer available to new stores. We send customers a short email before launch so they know how to sign in.",
  },
  {
    question: "What happens to customer loyalty points and store credit during migration?",
    answer: "We extract loyalty points and tier statuses. Store credit ledgers transfer cleanly. Then we import balances directly into your new loyalty app on Shopify Plus. We check every balance against the old system before and after cutover.",
  },
  {
    question: "Will our store experience any downtime during the platform migration?",
    answer: "Your current store stays live and takes orders throughout development. We build and test everything on private staging servers. At cutover we switch DNS and run a delta sync that copies any orders placed on the old store during the switch into Shopify, so none are missed.",
  },
  {
    question: 'How do I avoid downtime when replatforming subscriptions to Shopify?',
    answer:
      "Keep the old store taking orders and charging renewals until cutover, and move subscriptions as a planned step. We import active contracts into Recharge, Skio or Shopify Subscriptions on a private staging store and compare each next billing date with the old system. Shopify's Plus launch checklist says subscriptions can only migrate when Shopify Payments, Authorize.net or Stripe is the primary payment gateway, so we check the gateway first. Subscribers whose saved cards cannot move get a re-authorization email before their next billing date.",
  },
  {
    question: "How do you handle orders placed on the old store right before DNS cutover?",
    answer: "We run an automated Delta Sync worker. Right after the DNS switch, our script scans for orders. It imports new records into Shopify Plus and forwards them to your warehouse.",
  },
  {
    question: "How does Shopify Plus connect to our ERP system like NetSuite or SAP?",
    answer: "We connect Shopify Plus to your ERP system. We use Shopify webhooks, Celigo, or custom middleware. This maintains real-time inventory counts and financial settlement.",
  },
  {
    question: "What happens to our custom third-party integrations and shipping carriers?",
    answer: "During initial discovery, we audit all 3PL warehouses, shipping calculators, and tax engines. We reconnect FedEx, UPS, and Avalara. We use verified connectors or custom Shopify Functions.",
  },
  {
    question: "Can you migrate our complex B2B wholesale pricing tiers and company accounts?",
    answer: "Yes. Shopify Plus offers native B2B wholesale features. We migrate corporate accounts and custom price lists. Volume breaks and Net terms map directly. You avoid extra app fees or separate storefronts.",
  },
  {
    question: "How long does an enterprise Shopify migration take?",
    answer: "A migration with B2B pricing, subscriptions or Shopify Plus work takes 5 to 8 weeks from kickoff to launch. A full replatform or a headless build takes 8 to 14 weeks; the 10-week roadmap on this page is one of those. Timeline depends on catalog size, ERP complexity, and custom design needs. We work in two-week sprints with clear weekly milestone reviews.",
  },
  {
    question: 'How long does a Magento to Shopify migration take?',
    answer:
      'Migrating from Magento to Shopify usually takes longer than a theme rebuild, because extensions and catalog rules have to be rebuilt. Published plans run 10 to 14 weeks for a standard store (Shero Commerce, Solo Media Group and Ruby Digital Agency) and 14 to 20 weeks with ERP and B2B work (Shero Commerce). FactoryJet gives you a launch date on the first call: a migration with B2B pricing, subscriptions or Shopify Plus work takes 5 to 8 weeks, and a full replatform 8 to 14 weeks. Our guide to migrating from Magento to Shopify lists every source.',
    answerContent: (
      <>
        {'Migrating from Magento to Shopify usually takes longer than a theme rebuild, because extensions and catalog rules have to be rebuilt. Published plans run 10 to 14 weeks for a standard store (Shero Commerce, Solo Media Group and Ruby Digital Agency) and 14 to 20 weeks with ERP and B2B work (Shero Commerce). FactoryJet gives you a launch date on the first call: a migration with B2B pricing, subscriptions or Shopify Plus work takes 5 to 8 weeks, and a full replatform 8 to 14 weeks. Our '}
        <Link href="/replatforming/magento-to-shopify" style={FAQ_LINK}>guide to migrating from Magento to Shopify</Link>
        {' lists every source.'}
      </>
    ),
  },
  {
    question: 'Who can migrate a WooCommerce store to Shopify without losing SEO rankings?',
    answer:
      'Pick an agency that shows you a URL-by-URL 301 redirect map before launch, keeps your Yoast or Rank Math titles, moves reviews and customer accounts, and watches Search Console after the domain moves. FactoryJet does all four, and we build WooCommerce stores too, so we know where WordPress keeps product and order data. Our WooCommerce to Shopify migration guide covers the redirect sheet line by line.',
    answerContent: (
      <>
        {'Pick an agency that shows you a URL-by-URL 301 redirect map before launch, keeps your Yoast or Rank Math titles, moves reviews and customer accounts, and watches Search Console after the domain moves. FactoryJet does all four, and we build WooCommerce stores too, so we know where WordPress keeps product and order data. Our '}
        <Link href="/replatforming/woocommerce-to-shopify" style={FAQ_LINK}>WooCommerce to Shopify migration guide</Link>
        {' covers the redirect sheet line by line.'}
      </>
    ),
  },
  {
    question: "What is the pricing model for a Shopify Plus migration?",
    answer: "We operate on transparent, fixed-price milestone contracts. Scope covers data ETL, theme engineering, ERP connections, and redirect shields. You receive complete cost certainty with zero hourly billing overages.",
  },
  {
    question: 'How much does a Shopify migration cost?',
    answer:
      'These are published market ranges, not FactoryJet prices. Soda Web Media puts a small store with fewer than 1,000 SKUs at $5,000 to $15,000, a mid-market store at $15,000 to $75,000 and an enterprise Shopify Plus replatform at $80,000 to $200,000 or more (page updated 30 April 2026). The Elogic Commerce cost index, updated 3 November 2026, puts a move to Shopify Plus from Magento 2 or Adobe Commerce at $50,000 to $250,000. Our guide to what a Shopify Plus migration costs lists more sources.',
    answerContent: (
      <>
        {'These are published market ranges, not FactoryJet prices. Soda Web Media puts a small store with fewer than 1,000 SKUs at $5,000 to $15,000, a mid-market store at $15,000 to $75,000 and an enterprise Shopify Plus replatform at $80,000 to $200,000 or more (page updated 30 April 2026). The Elogic Commerce cost index, updated 3 November 2026, puts a move to Shopify Plus from Magento 2 or Adobe Commerce at $50,000 to $250,000. Our '}
        <Link href="/blog/shopify-plus-migration-cost-2026" style={FAQ_LINK}>guide to what a Shopify Plus migration costs</Link>
        {' lists more sources.'}
      </>
    ),
  },
  {
    question: 'Which partner should migrate us from Salesforce Commerce Cloud or Magento to Shopify Plus?',
    answer:
      'Pick a Shopify Plus migration agency that lists every customization before it prices the work. On Salesforce Commerce Cloud moves, FactoryJet rebuilds the SFRA or SiteGenesis storefront as a Shopify theme and lists every cartridge (an add-on code module) before we quote. On Magento moves, we rebuild extensions as Shopify Functions or apps and carry B2B contract pricing and the ERP connection across. Each move has its own guide: Salesforce Commerce Cloud to Shopify Plus and Magento to Shopify.',
    answerContent: (
      <>
        {'Pick a Shopify Plus migration agency that lists every customization before it prices the work. On Salesforce Commerce Cloud moves, FactoryJet rebuilds the SFRA or SiteGenesis storefront as a Shopify theme and lists every cartridge (an add-on code module) before we quote. On Magento moves, we rebuild extensions as Shopify Functions or apps and carry B2B contract pricing and the ERP connection across. Each move has its own guide: '}
        <Link href="/replatforming/salesforce-commerce-cloud-to-shopify-plus" style={FAQ_LINK}>Salesforce Commerce Cloud to Shopify Plus</Link>
        {' and '}
        <Link href="/replatforming/magento-to-shopify" style={FAQ_LINK}>Magento to Shopify</Link>
        {'.'}
      </>
    ),
  },
  {
    question: 'Can you do a Shopify to Shopify migration?',
    answer:
      "Yes. Shopify has no one-click store copy, so moving one Shopify store to another is planned like any other migration. Products and customers move by CSV file or with Matrixify, and past orders need an app. Shopify's theme download page says a downloaded theme leaves out products, collections, menus, pages, blog posts and images, and a Theme Store theme is licensed only to the store it was bought for. On Shopify Plus, opening one of the 9 expansion stores is often simpler than a full move.",
  },
  {
    question: "Who owns the code and intellectual property after migration?",
    answer: "You own 100% of all assets. Theme files and ETL code live in your private GitHub repository. All rights transfer to your company upon launch.",
  },
  {
    question: "How do you handle delta order sync during the DNS propagation window?",
    answer: "DNS propagation can take a few hours across global internet providers. Our delta worker continuously queries the legacy database for any orders. It imports new records into Shopify Plus. This prevents duplicate or lost shipments.",
  },
  {
    question: "How are custom product bundles, tiered quantity discounts, and custom pricing migrated?",
    answer: "We build native discount rules using Shopify Functions. These rules run server-side in checkout under 50 milliseconds. Shoppers enjoy fast checkout with zero client script lag.",
  },
  {
    question: "What happens to customer subscription tokens and recurring billing contracts?",
    answer: "We migrate saved payment tokens securely between payment gateways. Active subscriptions import into Recharge, Skio, or Shopify Subscriptions. Customers whose saved cards can move stay subscribed with no action needed. The rest get a re-authorization email before their next billing date.",
  },
  {
    question: "How do you migrate custom gift cards, store credit, and loyalty points?",
    answer: "Unused gift card balances export into Shopify Plus Gift Card APIs. We verify outstanding balances before and after cutover. This ensures exact ledger settlement with your finance team.",
  },
  {
    question: 'What makes custom ETL migration safer than Cart2Cart?',
    answer: "Generic migration apps use rigid field mappings. They often corrupt variant sets and truncate metafields. We write custom ETL scripts tailored to your database schema. We then reconcile record counts and totals against the source before launch.",
  },
  {
    question: "How do you audit and verify that 100% of URLs are correctly 301 redirected?",
    answer: "We run automated crawls using headless browser scripts. Our test suite requests every legacy URL. It verifies that links return 301 codes and point to active Shopify pages.",
  },
  {
    question: "What post-launch support is provided after migration cutover?",
    answer: "Defects in the agreed work are fixed inside the build price for a cover period written into your proposal. During that period we monitor server logs, Google indexing and ERP sync health. After it, support is optional: each change is quoted and approved first, with no monthly minimum.",
  },
];

const migrationPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'Shopify Migration & Replatforming Services',
      description:
        'Shopify migration agency for database ETL replatforming from Magento, WooCommerce, BigCommerce, and Salesforce to Shopify or Shopify Plus, with every historical URL mapped to a 301 redirect and checked.',
      provider: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
      serviceType: 'E-Commerce Development',
      areaServed: { '@type': 'Country', name: 'United States' },
    },
    {
      '@type': 'WebPage',
      '@id': CANONICAL,
      url: CANONICAL,
      name: TITLE,
      description: DESCRIPTION,
      datePublished: '2026-01-15',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'en-US',
      author: {
        '@type': 'Person',
        name: 'Bhavesh Barot',
        jobTitle: 'Founder & Principal E-Commerce Architect',
        url: 'https://factoryjet.com/about',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ],
};

/* Hero card (2026-12-04): what moves in a migration and how each part is checked, then the
   two build times. Every row restates a check already written in the protocols, matrix and
   roadmap below; the week ranges are FactoryJet's confirmed build times. */
const MOVE_CHECKS = [
  { t: 'Products and variants', d: 'SKU counts match the old store' },
  { t: 'Customers', d: 'counts checked, sign-in tested' },
  { t: 'Past orders', d: 'counts and totals reconciled' },
  { t: 'Subscriptions', d: 'Recharge, Skio or Shopify Subscriptions' },
  { t: 'Gift cards and loyalty', d: 'balances checked before and after' },
  { t: 'Every old URL', d: 'one 301 each, crawled for 404s' },
] as const;

const MOVE_TIMELINES = [
  { t: 'Migration', d: 'Shopify Plus, B2B pricing or subscriptions', w: '5-8 weeks', from: 5, to: 8 },
  { t: 'Full replatform or headless', d: 'new storefront, ERP, custom logic', w: '8-14 weeks', from: 8, to: 14 },
] as const;

// Confirmed company figures (founder-approved claims list, batch brief 2026-12-04).
const STATS = [
  { b: '500+', s: 'projects since 2014' },
  { b: '97%', s: 'delivered on time or early' },
  { b: '4.9', s: 'average client rating' },
  { b: '5-8 wk', s: 'for a Shopify migration' },
];

const LINK = { color: '#B23E13', textDecoration: 'underline', textUnderlineOffset: 3 } as const;

export default function ShopifyMigrationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(migrationPageSchema) }}
      />
      <SiteHeader />

      <main className="platpage">
        <Breadcrumbs items={BREADCRUMB_ITEMS} />

        {/* HERO SECTION */}
        <section className="pp-dotgrid" style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="pp-wrap" style={{ paddingTop: 'clamp(40px,6vh,80px)', paddingBottom: 'clamp(40px,6vh,80px)' }}>
            <div className="pp-herogrid" style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 'clamp(32px,5vw,56px)', alignItems: 'center' }}>
              <div style={{ minWidth: 0 }}>
                <p className="pp-eyebrow">Replatforming &amp; data migration</p>
                <h1 style={{ margin: '14px 0 12px', maxWidth: '20ch' }}>
                  Shopify migration agency for US brands changing platforms.
                </h1>
                <p className="pp-lead" style={{ maxWidth: '52ch' }}>
                  FactoryJet is a Shopify migration agency for US brands moving to Shopify or Shopify Plus from Magento, WooCommerce, BigCommerce, Salesforce Commerce Cloud, Squarespace or Wix. We move products, customers and past orders with automated database ETL, check every count against the old store and map every old URL to a 301 redirect. Your current store keeps taking orders while we build, and orders placed during the switch are synced across.
                </p>
                <HeroInlineForm
                  source="Shopify Migration Hero Lead"
                  region="us"
                  submitLabel="See a draft of my store"
                  trustText="A working draft built with your own products before you sign. Founder replies within one business day."
                />
                <p style={{ marginTop: '16px', display: 'flex', gap: '20px', flexWrap: 'wrap', fontSize: '14px' }}>
                  <a href="#migration-protocols" style={LINK}>The four data checks</a>
                  <a href="#migration-roadmap" style={LINK}>The 7-phase roadmap</a>
                </p>
              </div>

              <div style={{ minWidth: 0, borderRadius: '20px', border: '1px solid var(--pp-line)', background: '#fff', padding: 'clamp(18px,2.4vw,28px)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)' }}>
                <p className="pp-mlabel">{'// what moves, and how we check it'}</p>
                <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: '6px' }}>
                  {MOVE_CHECKS.map((r) => (
                    <li
                      key={r.t}
                      style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap',
                        padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--pp-line)',
                        borderLeft: '3px solid var(--pp-orange)', background: '#fff',
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: '15px', color: 'var(--pp-ink)' }}>{r.t}</span>
                      <span style={{ fontFamily: 'var(--pp-mono)', fontSize: '11.5px', color: 'var(--pp-muted)' }}>{r.d}</span>
                    </li>
                  ))}
                </ul>
                <ul style={{ listStyle: 'none', margin: '18px 0 0', padding: '4px 0 0', borderTop: '1px solid var(--pp-line)' }}>
                  {MOVE_TIMELINES.map((row) => (
                    <li key={row.t} style={{ padding: '12px 0 2px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--pp-ink)' }}>
                          {row.t}
                          <span style={{ display: 'block', fontWeight: 400, fontSize: '12.5px', color: 'var(--pp-muted)', marginTop: '2px' }}>{row.d}</span>
                        </span>
                        <span style={{ flexShrink: 0, fontWeight: 700, fontSize: '15px', color: '#B23E13', fontVariantNumeric: 'tabular-nums' }}>{row.w}</span>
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

        {/* STAT BAND */}
        <section className="pp-sec tint" style={{ paddingTop: 'clamp(32px,4vh,52px)', paddingBottom: 'clamp(32px,4vh,52px)' }}>
          <div className="pp-wrap">
            <div className="pp-stats">
              {STATS.map((s) => (<div className="pp-stat" key={s.b}><b>{s.b}</b><span>{s.s}</span></div>))}
            </div>
          </div>
        </section>

        {/* ANSWER-FIRST EXECUTIVE BRIEF */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-eyebrow">Executive brief</p>
            <h2 style={{ marginTop: '10px', maxWidth: '26ch' }}>
              What Shopify migration services cover, and why most moves go wrong after launch.
            </h2>

            <div className="pp-lead" style={{ marginTop: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: 'clamp(20px,3vw,40px)' }}>
              <div style={{ display: 'grid', gap: '14px', alignContent: 'start' }}>
                <p>
                  Replatforming projects often go wrong after launch. Search traffic falls when old URLs break. Customers who were never told how to sign in get locked out. Missing order records paralyze customer support. Unplanned launch downtime loses orders.
                </p>
                <p>
                  These failures stem from flawed migration engineering, not the destination platform. Many agencies rely on generic migration apps or unverified CSV exports. These tools truncate custom product metafields. They break parent-child variant links and fail to map complex URL hierarchies. The Shopify Store Migration app is free, and its App Store listing says it moves product and customer data from Square, WooCommerce, Etsy, Wix, Amazon, eBay, Clover and Lightspeed. Like other migration tools, it does not rebuild your design, integrations or redirects. Before you shortlist a Shopify migration company, you can{' '}
                  <Link href="/blog/best-magento-to-shopify-plus-migration-agencies-2026" style={LINK}>
                    compare Magento to Shopify Plus migration agencies
                  </Link>{' '}
                  side by side.
                </p>
              </div>

              <div style={{ display: 'grid', gap: '14px', alignContent: 'start' }}>
                <p>
                  <strong style={{ color: 'var(--pp-ink)' }}>FactoryJet treats replatforming as a disciplined software engineering process.</strong> We build custom, auditable database ETL pipelines in Python and Node.js. Our scripts extract raw data from legacy MySQL, PostgreSQL, or Oracle databases. We sanitize attributes and load records cleanly via Shopify Plus GraphQL APIs.
                </p>
                <p>
                  We set up <strong style={{ color: 'var(--pp-ink)' }}>sign-in by email code</strong> and tell customers how it works before launch. We validate 1:1 301 redirects at the edge. We check redirect coverage against the full list of historical URLs. We run live delta sync during cutover so orders placed during the switch are not lost.
                </p>
                <p>
                  When the move also needs a new storefront, our{' '}
                  <Link href="/services/shopify-theme-development" style={LINK}>
                    Shopify theme development
                  </Link>{' '}
                  team builds it inside the same project plan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PLATFORM REPLATFORMING PATHS */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-eyebrow">Replatforming pathways</p>
            <h2 style={{ marginTop: '10px' }}>Migrate to Shopify from the platform you run today.</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '64ch' }}>
              Each source platform stores data differently, so each move has its own runbook: a{' '}
              <Link href="/replatforming/magento-to-shopify" style={LINK}>Magento to Shopify migration</Link>, a{' '}
              <Link href="/replatforming/woocommerce-to-shopify" style={LINK}>WooCommerce to Shopify migration</Link>, a{' '}
              <Link href="/replatforming/bigcommerce-to-shopify-plus" style={LINK}>BigCommerce to Shopify migration</Link>{' '}
              and a{' '}
              <Link href="/replatforming/wordpress-to-shopify" style={LINK}>WordPress to Shopify migration</Link>{' '}
              each start from a different data model. Separate guides cover{' '}
              <Link href="/replatforming/wix-to-shopify" style={LINK}>Wix</Link>,{' '}
              <Link href="/replatforming/squarespace-to-shopify" style={LINK}>Squarespace</Link> and{' '}
              <Link href="/replatforming/netsuite-suitecommerce-to-shopify-plus" style={LINK}>NetSuite SuiteCommerce</Link>{' '}
              moves, and our{' '}
              <Link href="/replatforming" style={LINK}>ecommerce replatforming</Link>{' '}
              hub compares every route.
            </p>

            <ul className="pp-bento" style={{ marginTop: '32px' }}>
              {MIGRATION_PLATFORMS.map((p) => (
                <li key={p.slug} className="pp-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="pp-mlabel" style={{ textTransform: 'uppercase', color: '#B23E13' }}>{p.badge}</span>
                  <h3 style={{ marginTop: '8px' }}>{p.name}</h3>
                  <p><strong style={{ color: 'var(--pp-ink)' }}>Legacy pain:</strong> {p.pain}</p>
                  <p><strong style={{ color: 'var(--pp-ink)' }}>Shopify solution:</strong> {p.solution}</p>
                  <ul style={{ listStyle: 'none', margin: '14px 0 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {p.keyStats.map((k) => (
                      <li key={k} style={{ fontFamily: 'var(--pp-mono)', fontSize: '11px', color: 'var(--pp-muted)', border: '1px solid var(--pp-line)', borderRadius: '999px', padding: '3px 9px' }}>
                        {k}
                      </li>
                    ))}
                  </ul>
                  <Link href={p.link} style={{ ...LINK, marginTop: 'auto', paddingTop: '16px', fontSize: '14px', fontWeight: 600 }}>
                    Read the {p.name} migration guide
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 PILLARS OF DATA INTEGRITY */}
        <section id="migration-protocols" className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-eyebrow">Data checks at every step</p>
            <h2 style={{ marginTop: '10px' }}>Four data checks our Shopify migration experts run.</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '64ch' }}>
              How our team checks data integrity, so nothing goes missing during a high-volume replatform.
            </p>

            <ul className="pp-bento n2" style={{ marginTop: '32px' }}>
              {MIGRATION_DATA_PROTOCOLS.map((m) => (
                <li key={m.title} className="pp-card">
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                  <ul style={{ margin: '12px 0 0', paddingLeft: '18px', fontSize: '14px', lineHeight: 1.6, color: 'var(--pp-body)' }}>
                    {m.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>

            <div className="pp-shot" style={{ marginTop: '40px', maxWidth: '1000px' }}>
              <Image
                src="/images/us/shopify-migration/redirect-mapping-review-meeting.webp"
                alt="Three colleagues in a meeting room, one pointing a pen at a wall screen that shows two columns of bars joined by arrows"
                width={1200}
                height={896}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </section>

        {/* ENTERPRISE DATA MAPPING & ATTRIBUTE NORMALIZATION MATRIX */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-eyebrow">Database ETL matrix</p>
            <h2 style={{ marginTop: '10px' }}>Shopify Plus migration data map: old tables to Shopify.</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '64ch' }}>
              How our automated pipelines convert legacy database tables into native Shopify GraphQL schemas.
            </p>

            <div style={{ marginTop: '28px', overflowX: 'auto', background: '#fff', border: '1px solid var(--pp-line)', borderRadius: '16px', padding: '4px 0 4px 18px' }}>
              <table className="pp-table" style={{ minWidth: '900px' }}>
                <thead>
                  <tr>
                    <th>Data entity</th>
                    <th>Source database tables</th>
                    <th>Shopify Plus target</th>
                    <th>Transformation</th>
                    <th>How we verify it</th>
                  </tr>
                </thead>
                <tbody>
                  {ENTERPRISE_ETL_DATA.map((e) => (
                    <tr key={e.entity}>
                      <td className="name">{e.entity}</td>
                      <td style={{ fontSize: '14px' }}>{e.source}</td>
                      <td style={{ fontSize: '14px' }}>{e.destination}</td>
                      <td style={{ fontSize: '14px' }}>{e.transformation}</td>
                      <td style={{ fontSize: '14px' }}>{e.validation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* INTERACTIVE COMMERCE ROI CALCULATOR */}
        <section className="pp-sec">
          <div className="pp-wrap" style={{ maxWidth: '900px' }}>
            <p className="pp-eyebrow">Financial modeling</p>
            <h2 style={{ marginTop: '10px' }}>Calculate your replatforming ROI.</h2>
            <p className="pp-lead" style={{ marginTop: '14px', marginBottom: '28px' }}>
              Estimate your direct cost savings from cutting legacy hosting fees. Calculate revenue gains from removing mobile checkout friction.
            </p>
            <CommerceRoiCalculator />
          </div>
        </section>

        {/* 7-PHASE SPRINT ROADMAP */}
        <section id="migration-roadmap" className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-eyebrow">Sprint methodology</p>
            <h2 style={{ marginTop: '10px' }}>The 10-week enterprise replatforming roadmap.</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '64ch' }}>
              A milestone-driven migration process, with data checks at every phase and a planned launch.
            </p>

            <ol className="pp-bento" style={{ marginTop: '32px' }}>
              {MIGRATION_ROADMAP.map((m) => (
                <li key={m.phase} className="pp-card">
                  <p className="pp-mlabel" style={{ marginTop: 0, color: '#B23E13', fontWeight: 600 }}>{m.timeline}</p>
                  <h3 style={{ marginTop: '6px' }}>{m.phase}</h3>
                  <p>{m.desc}</p>
                  <p className="pp-mlabel" style={{ marginTop: '14px', textTransform: 'uppercase' }}>Sprint deliverables</p>
                  <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '14px', lineHeight: 1.6, color: 'var(--pp-body)' }}>
                    {m.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQS */}
        <FAQ
          eyebrow="SHOPIFY MIGRATION FAQ"
          headline="Questions brands ask before a Shopify migration."
          lead="Answers on SEO, customer sign-in, subscriptions, cost and cutover."
          items={FAQS}
        />

        {/* FOUNDER E-E-A-T AUTHOR CARD */}
        <section className="pp-sec">
          <div className="pp-wrap" style={{ maxWidth: '850px' }}>
            <AuthorCard variant="light" />
          </div>
        </section>

        {/* REGIONAL SILO INTERLINKING */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-eyebrow">US regional coverage</p>
            <h2 style={{ marginTop: '10px', fontSize: 'clamp(22px,3vw,28px)' }}>
              Ecommerce development by US city
            </h2>
            <div style={{ marginTop: '20px' }}>
              <EcommerceCityLinksUS currentCity="" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale="us" />
    </>
  );
}
