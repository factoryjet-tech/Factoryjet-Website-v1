import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import FAQ, { type FAQItem, type FAQCategory } from '@/components/v2/FAQ';
import HeroInlineForm from '@/components/HeroInlineForm';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MidPageCTA from '@/components/v2/MidPageCTA';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import EcommerceRoiCalculator from '@/components/commerce/EcommerceRoiCalculator';
import B2bWholesaleCalculator from '@/components/commerce/B2bWholesaleCalculator';
import Net30PaymentComparison from '@/components/commerce/Net30PaymentComparison';
import AnswerFirstDefinition from '@/components/commerce/AnswerFirstDefinition';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import { twinAlternates } from '@/data/hreflangMap';
import '@/components/v2/PlatformPage.css';

const CALENDLY = 'https://calendly.com/bhavesh-factoryjet/30min';
const PAGE_MODIFIED = '2026-12-04';
/* One title and one description, used in metadata, Open Graph, Twitter and the
   WebPage schema (2026-12-04). "b2b ecommerce development agency" ranked 5 in
   Search Console over the 90 days to 2 Dec 2026. */
const PAGE_TITLE = 'B2B Ecommerce Development Agency for US Brands | FactoryJet';
const PAGE_DESC =
  'B2B ecommerce development agency for US manufacturers and distributors: contract pricing, net terms, quotes and ERP sync. B2B builds take 5 to 8 weeks.';

/* House terms, approved wording (2026-10-16). Same terms as /services/ai-automation. */
const HOUSE_TERMS = [
  { t: 'A draft of your store before you sign', d: 'We build a working draft with your own products and one of your price lists, so you see the trade portal before you commit.' },
  { t: 'Fixed price per phase', d: 'Each phase is scoped, priced and signed on its own. Nothing is billed by the hour.' },
  { t: 'You own the code', d: 'The code, the repository and the admin accounts are yours from day one. Platform and app fees are billed to your own accounts.' },
  { t: 'Defect cover inside the build price', d: 'Defects found after launch are fixed inside the build price, for a cover period we agree before work starts.' },
  { t: 'Support only if you want it', d: 'After that, support is optional. Each change is quoted and approved before we do it.' },
  { t: 'No monthly minimum', d: 'There is no monthly fee you pay whether you use it or not.' },
] as const;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: 'https://factoryjet.com/b2b-ecommerce',
    images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet, B2B e-commerce development agency' }],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ['https://factoryjet.com/og-default.png'],
  },
  alternates: {
    canonical: 'https://factoryjet.com/b2b-ecommerce',
    languages: twinAlternates['b2b-ecommerce'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

const FAQ_CATEGORIES: ReadonlyArray<FAQCategory> = [
  { key: 'basics', label: 'B2B Basics' },
  { key: 'platforms', label: 'Platforms' },
  { key: 'features', label: 'Features' },
  { key: 'wholesale', label: 'Wholesale & Multi-Channel' },
  { key: 'integrations', label: 'ERP & Integrations' },
  { key: 'working', label: 'Working Together' },
];

const FAQ_ITEMS: ReadonlyArray<FAQItem> = [
  { category: 'basics', question: 'Which e-commerce development agency is best for brands that sell both DTC and B2B?', answer: 'Look for an agency that runs both channels on one system instead of bolting a wholesale portal onto a separate site. FactoryJet builds one storefront with a public retail side and a gated trade-account side, sharing the same catalog and inventory, so a brand selling direct to shoppers and to wholesale accounts does not have to maintain two systems or two sources of truth.' },
  { category: 'basics', question: 'What is B2B ecommerce?', answer: 'B2B ecommerce is selling to other businesses online, with the rules trade buyers expect: account-specific pricing, net terms, approvals, and fast reordering. We build the storefront and the system underneath it so your buyers self-serve instead of ordering by email and phone.' },
  { category: 'basics', question: 'B2B vs B2C ecommerce: what is the difference?', answer: 'A B2C site (also called DTC, direct to consumer) sells to shoppers at one public price. A B2B site adds logins for trade accounts, tiered or contract pricing, net terms, quotes and approvals, account hierarchies, and gated catalogs. We can run both on one unified system.' },
  { category: 'basics', question: 'What are some B2B ecommerce examples?', answer: 'A manufacturer letting distributors place and reorder online; a wholesaler giving each trade account its own price list and net terms; a brand running a DTC store and a gated B2B portal on the same catalog; a distributor with quote-and-approve workflows for large orders. These are the B2B ecommerce sites we build.' },
  { category: 'basics', question: 'How do you scope and price B2B ecommerce projects?', answer: 'We scope each engagement on integration depth, catalog complexity, and custom trade workflows. We send a fixed milestone proposal before any work starts, ensuring total cost transparency without hourly billing surprises.' },
  { category: 'basics', question: 'Who else builds B2B ecommerce platforms?', answer: 'Specialist B2B ecommerce software vendors such as OroCommerce and Virto Commerce sell software built for distribution. Large generalist agencies take on B2B builds alongside DTC work. We build on Shopify Plus, Adobe Commerce, BigCommerce, or our own Commerceflo and focus on the ERP-integrated end of B2B.' },
  {
    category: 'basics',
    question: 'What are the best ecommerce agencies for wholesale and distribution?',
    answer:
      'FactoryJet builds B2B ecommerce for US wholesalers and distributors: contract pricing, net terms, quotes, reordering and ERP sync, as one project with one team. Our list of the best ecommerce development agencies in the USA compares FactoryJet with 7 other agencies, including The B2B eCommerce Agency (Groove Commerce), which works only on B2B. If you have chosen BigCommerce, our list of BigCommerce B2B agencies compares FactoryJet with 10 other firms.',
    answerContent: (
      <>
        {'FactoryJet builds B2B ecommerce for US wholesalers and distributors: contract pricing, net terms, quotes, reordering and ERP sync, as one project with one team. Our '}
        <Link href="/blog/best-ecommerce-development-agencies-usa" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>list of the best ecommerce development agencies in the USA</Link>
        {' compares FactoryJet with 7 other agencies, including The B2B eCommerce Agency (Groove Commerce), which works only on B2B. If you have chosen BigCommerce, our '}
        <Link href="/blog/best-bigcommerce-b2b-agencies-2026" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>list of BigCommerce B2B agencies</Link>
        {' compares FactoryJet with 10 other firms.'}
      </>
    ),
  },
  { category: 'basics', question: 'What are the benefits of B2B ecommerce?', answer: 'Self-service ordering your buyers prefer, fewer manual errors, faster reorders, larger average orders, and hours back for your sales team. One system replaces the email-and-phone process that slows everyone down.' },
  { category: 'basics', question: 'How big is the B2B ecommerce market?', answer: 'US B2B ecommerce sales across sites, password-protected portals, and apps reached roughly $2.3 trillion in 2023, growing 17% year over year, according to Digital Commerce 360.' },
  { category: 'basics', question: 'Can DTC and B2B run on one site with different pricing?', answer: 'Yes. We build one storefront that serves retail shoppers and gives trade buyers their own login with tiered or contract pricing, net terms, and reordering, on one catalog and one inventory.' },
  { category: 'platforms', question: 'What is the best B2B ecommerce platform?', answer: 'There is no single best one; it depends on your catalog size, B2B rules, and budget. Shopify Plus suits a clean DTC-plus-B2B model on one store, Adobe Commerce (Magento) suits deep native B2B and the largest catalogs, BigCommerce offers strong mid-market B2B value, and our own Commerceflo fits when a unified multi-channel engine is the goal.' },
  { category: 'platforms', question: 'How do I choose a B2B ecommerce platform?', answer: 'Match the platform to five things: your catalog size and complexity, your pricing rules (tiers, contracts, customer-specific catalogs), the integrations you need (ERP, PIM, POS, marketplaces), whether you also sell DTC, and your budget.' },
  { category: 'platforms', question: 'Shopify Plus vs Adobe Commerce vs BigCommerce for B2B?', answer: 'Shopify Plus for speed, a clean admin, and DTC + B2B on one store. Adobe Commerce for deep native B2B (company accounts, shared catalogs, requisition lists) and the largest catalogs. BigCommerce for strong B2B features at mid-market value.' },
  { category: 'platforms', question: 'Is there an open-source B2B ecommerce platform?', answer: 'Yes. Adobe Commerce (Magento Open Source) and WooCommerce are open-source options we build B2B on. They offer full control and no platform fees, in exchange for hosting and maintenance you own.' },
  { category: 'platforms', question: 'Can you build ecommerce for wholesalers?', answer: 'Yes. Ecommerce for wholesalers is a B2B store built for trade buyers: gated catalogs, per-account price lists, minimum order quantities, volume tiers, net terms, and fast reordering. We build it on the platform that fits and connect it to your ERP.' },
  { category: 'features', question: 'What B2B ecommerce features can you build?', answer: 'Tiered and contract pricing, quote and approval workflows, account hierarchies, net terms, purchase-order checkout, gated catalogs, customer-specific catalogs, fast reordering, sales-rep order-on-behalf, and ERP integration.' },
  { category: 'features', question: 'Can you integrate our ERP, PIM, POS, and marketplaces?', answer: 'Yes. We connect your ERP, PIM, POS, 3PL, and marketplaces into one order and inventory layer so pricing, stock, and orders stay in sync instead of living in separate systems.' },
  { category: 'features', question: 'Can you build a dealer or distributor portal?', answer: 'Yes. We build dealer, distributor, and wholesale portals with per-account pricing, order history, reordering, quote requests, and net terms, integrated with your ERP.' },
  { category: 'features', question: 'Can my sales reps place orders for accounts?', answer: 'Yes. We build order-on-behalf tools, account dashboards, and quoting so your reps work in the same system your buyers do, with full visibility of pricing and history.' },
  {
    category: 'features',
    question: 'Which agencies build B2B portals with quoting, net terms and punchout ordering?',
    answer:
      'FactoryJet builds B2B portals with request-for-quote and approval workflows, net terms with credit limits read from your ERP, account hierarchies, one-click reordering, and cXML or OCI punchout for buyers inside Coupa, SAP Ariba, Jaggaer or Oracle procurement. We build punchout on top of the store you already run, and EDI orders (850 purchase orders through 810 invoices) land in the same order flow. Our punchout catalog development page covers the procurement side, and our Shopify EDI integration page explains each EDI document.',
    answerContent: (
      <>
        {'FactoryJet builds B2B portals with request-for-quote and approval workflows, net terms with credit limits read from your ERP, account hierarchies, one-click reordering, and cXML or OCI punchout for buyers inside Coupa, SAP Ariba, Jaggaer or Oracle procurement. We build punchout on top of the store you already run, and EDI orders (850 purchase orders through 810 invoices) land in the same order flow. Our '}
        <Link href="/b2b-ecommerce/punchout-catalog" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>punchout catalog development</Link>
        {' page covers the procurement side, and our '}
        <Link href="/services/shopify-edi-integration" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Shopify EDI integration</Link>
        {' page explains each EDI document.'}
      </>
    ),
  },
  {
    category: 'wholesale',
    question: 'Which agency can build a B2B wholesale portal on Shopify Plus?',
    answer:
      "FactoryJet builds B2B wholesale portals on Shopify Plus with Shopify's own B2B features: company accounts with locations and buyers, a catalog with each account's prices, volume pricing, payment terms such as net 30, and quick reorder, all synced with your ERP. Retail and wholesale can run on one store with one catalog and one inventory. Our Shopify Plus B2B page covers the build step by step.",
    answerContent: (
      <>
        {"FactoryJet builds B2B wholesale portals on Shopify Plus with Shopify's own B2B features: company accounts with locations and buyers, a catalog with each account's prices, volume pricing, payment terms such as net 30, and quick reorder, all synced with your ERP. Retail and wholesale can run on one store with one catalog and one inventory. Our "}
        <Link href="/services/shopify-plus-b2b" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Shopify Plus B2B page</Link>
        {' covers the build step by step.'}
      </>
    ),
  },
  { category: 'wholesale', question: 'What is a wholesale ecommerce platform?', answer: 'A wholesale ecommerce platform is a B2B store built for trade buyers rather than consumers. It holds wholesale pricing behind a login, enforces minimum order quantities and case or pallet units, gives each account its own catalog and price list, offers net terms and on-account checkout, and makes reordering forty SKUs a one-click job.' },
  { category: 'wholesale', question: 'What is the best B2B wholesale platform?', answer: 'It depends on catalog size and trade complexity. Shopify Plus handles most wholesale operations cleanly and runs DTC on the same store. Adobe Commerce fits the largest catalogs and deep native B2B. BigCommerce sits well in the mid-market.' },
  {
    category: 'wholesale',
    question: 'Which B2B ecommerce platforms handle contract pricing and custom catalogs for a wholesale business?',
    answer:
      "Shopify Plus, Adobe Commerce and BigCommerce all handle it natively. Shopify Plus uses company accounts with price lists and net terms. Adobe Commerce uses shared catalogs, company accounts and requisition lists. BigCommerce uses price lists and customer groups in its B2B Edition. For a wholesale business, the harder part is keeping those prices and each account's credit limit in step with the ERP, so we sync them from NetSuite, SAP, Dynamics 365 Business Central, Acumatica or the ERP you run. Our B2B ecommerce platform guide compares seven platforms.",
    answerContent: (
      <>
        {"Shopify Plus, Adobe Commerce and BigCommerce all handle it natively. Shopify Plus uses company accounts with price lists and net terms. Adobe Commerce uses shared catalogs, company accounts and requisition lists. BigCommerce uses price lists and customer groups in its B2B Edition. For a wholesale business, the harder part is keeping those prices and each account's credit limit in step with the ERP, so we sync them from NetSuite, SAP, Dynamics 365 Business Central, Acumatica or the ERP you run. Our "}
        <Link href="/blog/best-b2b-ecommerce-platform-manufacturers-distributors-2026" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>B2B ecommerce platform guide</Link>
        {' compares seven platforms.'}
      </>
    ),
  },
  { category: 'wholesale', question: 'Can you build a B2B ecommerce site for manufacturers?', answer: 'Yes. Manufacturer builds usually mean dealer and distributor portals: per-account pricing, spec sheets and technical attributes, configurable or made-to-order products, warranty registration, and reordering, all synced to the ERP that holds your part master.' },
  { category: 'wholesale', question: 'Can you build B2B ecommerce for distributors?', answer: 'Yes. Distributor builds center on large attribute-heavy catalogs, parametric and compatibility search, customer-specific assortments, contract pricing, bulk order pads, and tight inventory accuracy across multiple warehouses.' },
  { category: 'wholesale', question: 'What is multi-channel commerce for B2B?', answer: 'Multi-channel commerce means every route an order can arrive by writes to one system. A self-service portal, EDI from national accounts, punchout from procurement platforms, rep-written orders, marketplaces, and retail or POS all share the same catalog, pricing rules, and inventory pool.' },
  { category: 'wholesale', question: 'Do you support EDI and punchout?', answer: 'Yes. We implement EDI 850 purchase orders, 855 acknowledgements, 856 advance ship notices, and 810 invoices, and cXML or OCI punchout so buyers inside Coupa, Ariba, Jaggaer, or Oracle procurement can shop your catalog and return an approved requisition.' },
  { category: 'integrations', question: 'Which ERPs do you integrate with?', answer: 'NetSuite, SAP S/4HANA and Business One, Microsoft Dynamics 365 Business Central, Sage Intacct and X3, Acumatica, Epicor Kinetic and Prophet 21, Infor, QuickBooks Enterprise, and Odoo.' },
  { category: 'integrations', question: 'What data actually syncs between the store and the ERP?', answer: 'Customers and account hierarchies, contract and tiered price lists, credit limits and payment terms, inventory by location, orders, invoices, and shipment status.' },
  { category: 'integrations', question: 'Can you connect NetSuite or SAP to Shopify Plus?', answer: 'Yes, both are common builds. NetSuite to Shopify Plus typically syncs items, customers, price levels, inventory, and sales orders. SAP Business One and S/4HANA work the same way through their APIs.' },
  { category: 'integrations', question: 'How do you handle credit limits and net terms against the ERP?', answer: 'The store reads the account credit limit and open balance from the ERP at checkout. If the account is within limit and current, on-account checkout with net terms is offered. If it is over limit or past due, we hold the order for approval.' },
  { category: 'working', question: 'Can you migrate our existing B2B store without losing SEO?', answer: 'Yes. We handle replatforming and data migration, including products, customers, orders, and B2B pricing, with 301 redirects and a cutover plan that protects your rankings and uptime.' },
  { category: 'working', question: 'How long does a B2B ecommerce build take?', answer: 'Most B2B builds and migrations take 5 to 8 weeks. A full replatform or a headless build takes 8 to 14 weeks. Catalog size, custom pricing rules and ERP integration decide where you land in that range. You get a phased timeline with milestones after scoping.' },
  { category: 'working', question: 'Do you work with US B2B brands?', answer: 'Yes, most of the brands we work with are US-based, across DTC and B2B, with a decade-plus of commerce builds. You own and operate everything we build.' },
  { category: 'working', question: 'What do you need from us before the build starts?', answer: 'Your current catalog or ERP export, a list of account types and pricing rules such as tiers, contracts, and net terms, and one real example of how a buyer orders today. That is enough for us to scope accounts, pricing, and integrations before writing a proposal.' },
  { category: 'working', question: 'Who owns the code and the platform after launch?', answer: 'You do. We hand over the full codebase, admin access, and platform ownership at launch. There is no agency subscription or software rent; you run the store and pay only your own platform and hosting costs.' },
  { category: 'working', question: 'What happens after our B2B ecommerce site launches?', answer: 'We support the cutover, train your team on the admin, pricing rules and ERP sync, and fix defects inside the build price for a cover period agreed before work starts. After that you can run it yourself, or ask us for changes one at a time. Each change is quoted and approved first, and there is no monthly minimum.' },
  { category: 'working', question: 'How is building a B2B ecommerce site different from a normal ecommerce build, process-wise?', answer: 'A DTC build mostly needs product pages, cart, and checkout. A B2B build adds account hierarchies, per-account pricing logic, quote and approval workflows, and ERP or EDI integration, so more of the work happens in mapping data and business rules before any storefront design starts.' },
];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((i) => ({
    '@type': 'Question',
    name: i.question,
    acceptedAnswer: { '@type': 'Answer', text: i.answer },
  })),
};

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'B2B ecommerce website development',
  name: 'B2B ecommerce development services',
  description:
    'B2B ecommerce development agency. We build B2B ecommerce platforms with tiered and contract pricing, net terms, account hierarchies, quote and approval workflows, gated catalogs, reordering, and ERP integration, on Shopify Plus, Adobe Commerce (Magento), BigCommerce, WooCommerce, Salesforce Commerce Cloud, or Commerceflo.',
  provider: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
  areaServed: { '@type': 'Country', name: 'United States' },
  audience: { '@type': 'BusinessAudience', name: 'B2B brands, wholesalers, and distributors' },
};

/** Single source of truth for the "how we build it" process. Feeds BOTH the
 *  visible step list in the Process section AND the HowTo JSON-LD below, so
 *  the schema can never list a different number of steps than the page shows. */
const STEPS = [
  { n: '01', t: 'Requirements & ERP mapping', d: 'We map your catalog, account types, and the ERP you already run (NetSuite, SAP, Dynamics 365, Acumatica, or another), so pricing rules and integrations come from your real data, not a template.' },
  { n: '02', t: 'Account hierarchy & pricing design', d: 'We design your account tiers, parent and child company hierarchies, contract and volume pricing, and approval rules, so each buyer logs in and sees only their catalog and their price.' },
  { n: '03', t: 'Storefront build', d: 'We build the storefront and trade portal on the platform we recommended in scoping: gated catalogs, PO checkout, quote and approval workflows, and one-click reordering.' },
  { n: '04', t: 'ERP, EDI & punchout integration and testing', d: 'We connect your ERP, PIM, and 3PL, wire up EDI 850/855/856/810 and cXML or OCI punchout where you need it, then test every order path, from a rep quote to an ERP-synced invoice, before go-live.' },
  { n: '05', t: 'Migrate & launch', d: 'We migrate products, customers, orders, and B2B pricing with 301 redirects, run staging QA against real accounts, and cut over on a schedule that protects uptime and your SEO.' },
  { n: '06', t: 'Buyer onboarding & handover', d: 'We help onboard your first wave of trade accounts, train your team on the admin and pricing rules, and hand over the code and the system. You own it from day one.' },
];

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How FactoryJet builds a B2B ecommerce website',
  description: 'Our step-by-step process for building a B2B ecommerce website: requirements and ERP mapping, account and pricing design, storefront build, integration and testing, launch, and buyer onboarding.',
  step: STEPS.map((s, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: s.t,
    text: s.d,
  })),
};

const ORG_SCHEMA = { '@context': 'https://schema.org', '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' };

const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://factoryjet.com/b2b-ecommerce#webpage',
  url: 'https://factoryjet.com/b2b-ecommerce',
  name: PAGE_TITLE,
  description: PAGE_DESC,
  dateModified: PAGE_MODIFIED,
  author: {
    '@type': 'Person',
    name: 'Bhavesh Barot',
    url: 'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/',
    jobTitle: 'Founder & Chief Technical Architect',
  },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  about: { '@id': 'https://factoryjet.com/#organization' },
};

/** Single source of truth for the breadcrumb trail. Feeds BOTH the visible
 *  <Breadcrumbs> component and the BreadcrumbList JSON-LD below, so the two
 *  can never drift into showing a different path than the schema claims. */
const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: 'https://factoryjet.com' },
  { name: 'B2B E-Commerce', url: 'https://factoryjet.com/b2b-ecommerce' },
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

/* Real figures (2026-12-04), replacing word-only "stats". Project count, on-time
   rate and build times are FactoryJet's confirmed claims, as used on
   /services/ecommerce-development and /services/shopify-plus-agency. */
const STATS = [
  { b: '500+', s: 'projects delivered since 2014' },
  { b: '97%', s: 'delivered on time or early' },
  { b: '5-8 wks', s: 'for a B2B build or migration' },
  { b: '8-14 wks', s: 'for a full replatform or headless build' },
];

/* Hero card (2026-12-04): the order routes from the MULTICHANNEL section below, all
   writing to one record, plus the build times from the stat band. ERP names are the
   ones listed in the ERP section and FAQ. */
const ORDER_ROUTES = [
  { t: 'Self-service portal', d: 'contract price, one-click reorder' },
  { t: 'EDI', d: '850 order to 810 invoice' },
  { t: 'Punchout', d: 'cXML or OCI from Coupa, Ariba' },
  { t: 'Sales reps', d: 'quotes, order on behalf' },
  { t: 'Marketplaces', d: 'Amazon Business, Faire' },
] as const;

const B2B_TIMELINES = [
  { t: 'B2B build or migration', w: '5-8 weeks', from: 5, to: 8 },
  { t: 'Full replatform or headless', w: '8-14 weeks', from: 8, to: 14 },
] as const;

const SOURCED = [
  { v: '17%', d: 'year-over-year growth in US B2B ecommerce sales across sites, password-protected portals, and apps in 2023, reaching roughly $2.3 trillion.', src: 'Digital Commerce 360', href: 'https://www.digitalcommerce360.com/2024/02/27/b2b-market-2023-2024/' },
  { v: 'Ten', d: 'channels the average B2B buyer now uses across the buying journey, from researching suppliers to reordering, up from five in 2016.', src: 'McKinsey B2B Pulse', href: 'https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/the-multiplier-effect-of-omnichannel' },
  { v: 'One third', d: 'of B2B buyers prefer digital self-service at any given stage, alongside a third wanting remote contact and a third wanting in-person. Serving only one of the three loses the other two.', src: 'McKinsey B2B Pulse', href: 'https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/the-multiplier-effect-of-omnichannel' },
];

const PAINS = [
  { t: 'Orders by email and phone', d: 'Your team re-keys orders from inboxes and voicemails, and buyers wait on a quote instead of placing the order themselves.' },
  { t: 'Pricing lives in spreadsheets', d: 'Account-specific and tiered pricing sits in files, so every quote is manual and mistakes slip through.' },
  { t: 'No self-service for buyers', d: 'Trade buyers expect to log in, see their price, and reorder. Without it, they buy from whoever makes it easy.' },
];

const BENEFITS = [
  { t: 'Faster, larger reorders', d: 'One-click reordering and saved lists from a buyer\'s history lift order frequency and size.' },
  { t: 'Hours back for sales', d: 'Self-service ordering frees your reps from re-keying orders so they can sell, not type.' },
  { t: 'Fewer pricing errors', d: 'Each account sees its own correct price automatically, so quotes stop going out wrong.' },
  { t: 'Higher average order value', d: 'Volume tiers, suggested reorders, and clear availability nudge bigger orders.' },
  { t: 'One source of truth', d: 'Pricing, stock, and orders read from one record across every channel and your ERP.' },
  { t: 'DTC and B2B together', d: 'Retail and trade on one system, with separate pricing and logins for wholesale buyers.' },
];

const FEATURES = [
  { t: 'Tiered & contract pricing', d: 'Per-account, per-volume, and contract pricing that shows each buyer their price automatically.' },
  { t: 'Net terms & PO checkout', d: 'Net 30/60 terms, credit limits, and purchase-order checkout for approved accounts.' },
  { t: 'Quote & approval workflows', d: 'Request-for-quote, multi-step approvals, and order limits that match how your buyers purchase.' },
  { t: 'Account hierarchies', d: 'Parent and child accounts, buyer roles, and shared order history across a buying organization.' },
  { t: 'Gated & custom catalogs', d: 'Login-gated products and customer-specific catalogs so each account sees only what it should.' },
  { t: 'Fast reordering', d: 'One-click reordering, reorder pads, and saved lists built from a buyer\'s order history.' },
  { t: 'ERP, PIM & marketplace sync', d: 'One order and inventory layer connecting your ERP, PIM, POS, 3PL, and marketplaces.' },
  { t: 'Sales-rep tools', d: 'Order-on-behalf, account dashboards, and quote tools so your reps sell through the same system.' },
];

const INDUSTRIES = [
  { t: 'Manufacturers', d: 'Dealer and distributor portals sync live with your ERP. They provide contracted pricing, Net payment terms, and technical spec sheets.' },
  { t: 'Distributors & wholesalers', d: 'Gated wholesale catalogs replace phone and email orders. Buyers see personalized assortments, volume tiers, and minimum quantities.' },
  { t: 'Industrial & MRO', d: 'Parametric search and compatibility finders handle large catalogs. Bulk order pads and approval workflows simplify purchasing.' },
  { t: 'Food, beverage & CPG', d: 'Case and pallet ordering supports lot and expiry rules. Reorder pads and 3PL routing make repeat wholesale purchasing fast.' },
  { t: 'Apparel, textiles & home', d: 'Matrix order pads allow buyers to select multiple sizes and colors. Pre-book workflows and digital line sheets speed up wholesale buys.' },
  { t: 'Health, beauty & supplements', d: 'Wholesale and practitioner portals feature login-gated pricing. Verified accounts can manage subscriptions and volume orders.' },
];

const WHOLESALE = [
  { t: 'Gated wholesale catalogs', d: 'Trade-only products and price lists sit behind a secure login. Buyers only see their assigned catalog and negotiated rates.' },
  { t: 'Volume tiers & MOQs', d: 'Enforce quantity breaks, case packs, and order minimums directly in the cart. This eliminates checkout and fulfillment errors.' },
  { t: 'Trade account onboarding', d: 'Capture resale certificates and credit references through digital forms. Accounts gain wholesale access upon manual review.' },
  { t: 'Net terms & credit control', d: 'Support Net 30, 60, or 90 terms with limits verified by your ERP. Automatic holds pause orders when credit limits are reached.' },
  { t: 'Line sheets & pre-book', d: 'Run seasonal pre-orders with digital line-sheet-to-cart flows. Multi-variant matrices make bulk ordering fast and simple.' },
  { t: 'Rep-assisted ordering', d: 'Enable sales reps to create quotes and order on behalf of clients. Field reps and buyers work in the same unified system.' },
];

const MULTICHANNEL = [
  { t: 'Self-service portal', d: 'A 24/7 trade portal where buyers reorder in seconds. Accounts access order history, custom pricing, and open invoices.' },
  { t: 'EDI', d: 'Map EDI 850 purchase orders, 855 confirmations, 856 ASNs, and 810 invoices directly to your central ecommerce order pipeline.' },
  { t: 'Punchout', d: 'Connect via cXML and OCI into Coupa, SAP Ariba, Jaggaer, and Oracle. Procurement teams shop your catalog from within their ERP.' },
  { t: 'Sales reps', d: 'Provide quoting and order-on-behalf tools for your sales reps. Orders follow the same pricing rules and sync to the ERP.' },
  { t: 'Marketplaces', d: 'Feed Amazon Business and vertical B2B marketplaces from one shared inventory pool. Prevent overselling across channels.' },
  { t: 'Retail & POS', d: 'Draw POS, DTC, and wholesale orders from one shared inventory. Maintain accurate stock counts across all channels.' },
];

const COMPARE = [
  { name: 'Shopify Plus', best: 'DTC + B2B on one clean store', b2b: 'Native B2B: company accounts, price lists, net terms', catalog: 'Small to large', me: false },
  { name: 'Adobe Commerce (Magento)', best: 'Deep, complex B2B', b2b: 'Requisition lists, shared catalogs, quotes, company accounts', catalog: 'Large to very large', me: false },
  { name: 'BigCommerce', best: 'Mid-market B2B value', b2b: 'Price lists, customer groups, B2B Edition', catalog: 'Mid to large', me: false },
  { name: 'Salesforce Commerce Cloud', best: 'Enterprise B2B', b2b: 'B2B Commerce, accounts, contracts at scale', catalog: 'Very large', me: false },
  { name: 'WooCommerce / Commerceflo (ours)', best: 'Full control / unified engine', b2b: 'B2B via build; unified catalog and inventory', catalog: 'Small to mid / any', me: true },
];

const CHOOSE = [
  'Catalog size and complexity, including variants and channel-specific attributes.',
  'Pricing rules: tiers, contracts, customer-specific catalogs, and minimums.',
  'Integrations you need: ERP, PIM, POS, 3PL, and marketplaces.',
  'Whether you also sell DTC on the same catalog and inventory.',
  'Budget for the build and the ongoing platform license.',
];

const checkIcon = (
  <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
    <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function B2BEcommercePage() {
  return (
    <>
      <script id="b2b-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script id="b2b-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script id="b2b-howto-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script id="b2b-org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />
      <script id="b2b-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <script id="b2b-webpage-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />

      <SiteHeader cta={{ label: 'Talk to the Founder', modal: true, region: 'us' }} />

      <main className="platpage">
        <Breadcrumbs items={BREADCRUMB_ITEMS} />
        {/* ── Hero ── */}
        <section className="pp-dotgrid" style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="pp-wrap" style={{ paddingTop: 'clamp(44px,6vh,84px)', paddingBottom: 'clamp(44px,6vh,84px)', position: 'relative' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 'clamp(32px,5vw,56px)', alignItems: 'center' }} className="pp-herogrid">
              <div>
                <p className="pp-eyebrow">Contract pricing · Net terms · Quotes · ERP sync</p>
                <h1 style={{ margin: '14px 0 12px', maxWidth: '19ch' }}>
                  B2B ecommerce development agency for US manufacturers and distributors.
                </h1>
                <p className="pp-lead" style={{ maxWidth: '52ch' }}>
                  FactoryJet is a B2B ecommerce development agency for US manufacturers, distributors and wholesalers. We
                  build B2B ecommerce portals with contract pricing, net terms, quotes, account hierarchies and one-click
                  reordering, synced to your ERP. B2B builds take 5 to 8 weeks, and you see a working draft on your own
                  products before you sign.
                </p>
                <HeroInlineForm source="us_b2b_hero" region="us" submitLabel="See a draft of my store"
            trustText="Working software on your own data before you sign. Founder replies within one business day."
          />
              </div>
              <div style={{ borderRadius: '20px', border: '1px solid var(--pp-line)', background: '#fff', padding: 'clamp(20px,2.4vw,28px)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)' }}>
                <p className="pp-mlabel">{'// five ways a trade order arrives'}</p>
                <ul style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: '6px' }}>
                  {ORDER_ROUTES.map((r) => (
                    <li
                      key={r.t}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', padding: '9px 14px', borderRadius: '10px', border: '1px solid var(--pp-line)', background: 'var(--pp-tint)' }}
                    >
                      <span style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--pp-ink)' }}>{r.t}</span>
                      <span style={{ fontFamily: 'var(--pp-mono)', fontSize: '11.5px', color: 'var(--pp-muted)' }}>{r.d}</span>
                    </li>
                  ))}
                </ul>
                <p className="pp-mlabel" style={{ color: 'var(--pp-orange-dark)', margin: '12px 0 8px' }}>{'// all write to one record'}</p>
                <div style={{ padding: '11px 14px', borderRadius: '10px', border: '1px solid var(--pp-line)', borderLeft: '3px solid var(--pp-orange)', background: '#fff' }}>
                  <span style={{ display: 'block', fontWeight: 700, fontSize: '15px', color: 'var(--pp-ink)' }}>One catalog, one stock pool, each account&apos;s own price</span>
                  <span style={{ display: 'block', marginTop: '3px', fontFamily: 'var(--pp-mono)', fontSize: '11.5px', color: 'var(--pp-muted)' }}>synced with NetSuite, SAP, Dynamics 365, Acumatica, Epicor</span>
                </div>
                <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: '4px 0 0', borderTop: '1px solid var(--pp-line)' }}>
                  {B2B_TIMELINES.map((row) => (
                    <li key={row.t} style={{ padding: '10px 0 2px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'baseline' }}>
                        <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--pp-ink)' }}>{row.t}</span>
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

        {/* ── Stat band ── */}
        <section className="pp-sec tint" style={{ paddingTop: 'clamp(32px,4vh,52px)', paddingBottom: 'clamp(32px,4vh,52px)' }}>
          <div className="pp-wrap">
            <div className="pp-stats">
              {STATS.map((s) => (
                <div className="pp-stat" key={s.b}><b>{s.b}</b><span>{s.s}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* ── What is B2B ecommerce ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px,5vw,64px)', alignItems: 'center' }} className="pp-herogrid">
              <div>
                <p className="pp-mlabel">// the basics</p>
                <h2 style={{ marginTop: '10px' }}>What is B2B ecommerce?</h2>
                <div style={{ marginTop: '18px', display: 'grid', gap: '14px' }} className="pp-lead">
                  <p>
                    B2B e-commerce is selling to other businesses online. It matches how commercial buyers actually purchase.
                    Unlike consumer stores with one public price, a B2B platform gives each account its own login. Buyers see their
                    contracted prices and specific terms. They use purchase orders, request quotes, route approvals, and reorder in one click.
                  </p>
                  <p>
                    A B2B website that only shows products still leaves orders to email; B2B ecommerce solutions let buyers order on their own.
                    For manufacturers and distributors, self-service replaces manual emails and phone calls. Buyers prefer placing orders
                    directly on their own schedule. Your inside sales team avoids manual re-keying. The portal links directly with your ERP,
                    so inventory and ledger records stay in sync.
                  </p>
                  <p>
                    We build custom B2B ecommerce solutions on the architecture that fits. Then we hand them over for your team to run.
                    You do not pay recurring software rent to an agency. You own the code and the store.
                  </p>
                </div>
              </div>
              <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--pp-line)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)' }}>
                <Image
                  src="/images/us/b2b/b2b-trade-portal.webp"
                  alt="A wholesale buyer reviewing their B2B trade portal with account-specific pricing and one-click reorder"
                  width={600}
                  height={480}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>

            {/* Answer-First AI Engine Definitions */}
            <div style={{ marginTop: '48px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <AnswerFirstDefinition
                term="Real-Time ERP Synchronization"
                definition="Real-time ERP synchronization for B2B e-commerce is the bi-directional, automated API exchange of inventory availability, contract price matrices, customer credit limits, and sales orders between the storefront and enterprise back-office systems (NetSuite, SAP, Dynamics 365, Acumatica, Epicor). It ensures buyers and finance teams always see identical stock and accounting ledgers."
                keyTakeaways={[
                  'Sub-200ms delta webhooks replace slow overnight batch imports',
                  'Live customer credit checks stop past-due accounts from placing unbacked orders',
                  'Orders instantly generate picking tickets in WMS without manual CSR re-keying',
                ]}
                citationSource="FactoryJet B2B Engineering Architecture (2026)"
              />
              <AnswerFirstDefinition
                term="Tiered Pricing Matrices"
                definition="A tiered pricing matrix is a rule-based discounting system that dynamically calculates unit prices based on customer account tier (e.g. Gold, Silver, Bronze), contract volume breakpoints, or minimum purchase thresholds. Prices are calculated server-side upon buyer login and locked through checkout without manual coupon codes."
                keyTakeaways={[
                  'Per-account negotiated contract pricing locked to company login profiles',
                  'Carton, pallet, and volume bracket discounts update dynamically in line-item grids',
                  'Restricted catalog gating prevents unapproved buyers from seeing confidential trade pricing',
                ]}
                citationSource="FactoryJet Wholesale Pricing Standard (2026)"
              />
              <AnswerFirstDefinition
                term="Self-Serve Wholesale Ordering"
                definition="Self-serve wholesale ordering is a digital trade portal architecture where verified commercial clients manage parent-child corporate company hierarchies, assign buyer permissions, submit purchase orders on Net payment terms, and repeat 100+ SKU restock orders in seconds using matrix pads or CSV uploads."
                keyTakeaways={[
                  'Matrix SKU entry grids allow entering multi-variant quantities simultaneously',
                  'Replaces manual email/PDF order processing with instant digital order capture',
                  'Frees sales reps to focus on business development instead of typing orders',
                ]}
                citationSource="FactoryJet Digital Commerce Benchmark (2026)"
              />
            </div>
          </div>
        </section>

        {/* ── Sourced stats ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// why B2B is moving online</p>
            <h2 style={{ marginTop: '10px' }}>B2B ecommerce is now the channel buyers prefer</h2>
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

        {/* ── Problem ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// the problem</p>
            <h2 style={{ marginTop: '10px' }}>Why most B2B ecommerce sites stall</h2>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {PAINS.map((p) => (
                <li className="pp-card" key={p.t}>
                  <h3>{p.t}</h3><p>{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// why it pays off</p>
            <h2 style={{ marginTop: '10px' }}>The benefits of B2B ecommerce</h2>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {BENEFITS.map((b) => (
                <li className="pp-card" key={b.t}>
                  <h3>{b.t}</h3><p>{b.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// what we build</p>
            <h2 style={{ marginTop: '10px' }}>Features of B2B ecommerce portals we build</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '60ch' }}>These eight features turn a catalog into a self-service ordering system. Each one is part of our B2B ecommerce portal development work.</p>
            <ul className="pp-bento n8" style={{ marginTop: '36px', gridTemplateColumns: 'repeat(4,1fr)' }}>
              {FEATURES.map((f) => (
                <li className="pp-card" key={f.t}>
                  <h3 style={{ color: 'var(--pp-orange-dark)', fontSize: '15px' }}>{f.t}</h3><p>{f.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── ERP integration ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px,5vw,64px)', alignItems: 'center' }} className="pp-herogrid">
              <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--pp-line)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)' }}>
                <Image
                  src="/images/us/b2b/b2b-erp-integration.webp"
                  alt="Multiple dashboards showing a B2B ecommerce store connected to ERP, OMS, and inventory systems"
                  width={600}
                  height={480}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <div>
                <p className="pp-mlabel">// ERP & integrations</p>
                <h2 style={{ marginTop: '10px' }}>B2B ecommerce ERP integration</h2>
                <p className="pp-lead" style={{ marginTop: '14px' }}>
                  A B2B ecommerce platform only works when pricing, inventory, and orders are the same number in every
                  system. We connect your storefront to your ERP, PIM, POS, 3PL, and marketplaces so the data stays in one
                  place, not spread across imports and spreadsheets. Customer records, contract pricing, credit limits,
                  open invoices, and stock read from the ERP rather than from a copy that drifts.
                </p>
                <ul style={{ marginTop: '20px', display: 'grid', gap: '10px' }}>
                  {[
                    'ERP sync: NetSuite, SAP S/4HANA and Business One, Microsoft Dynamics 365 Business Central, Sage Intacct and X3, Acumatica, Epicor Kinetic and Prophet 21, Infor, QuickBooks Enterprise, and Odoo',
                    'What we sync: customers and account hierarchies, contract and tiered price lists, credit limits and terms, inventory by location, orders, invoices, and shipment status',
                    'EDI and punchout: EDI 850/855/856/810 order and invoice flows, plus cXML and OCI punchout into Coupa, Ariba, Jaggaer, and Oracle procurement',
                    'PIM and product data: Akeneo, Salsify, Plytix',
                    'Marketplaces: Amazon Business, Faire, Angi',
                    '3PL and WMS: ShipBob, Extensiv, and custom warehouses',
                    'Custom middleware when a direct connector does not exist',
                  ].map((item) => (
                    <li key={item} style={{ display: 'flex', gap: '10px', fontSize: '15px', lineHeight: 1.55, color: 'var(--pp-body)' }}>
                      <span style={{ marginTop: '3px', flex: 'none', display: 'inline-flex', height: '18px', width: '18px', alignItems: 'center', justifyContent: 'center', borderRadius: '999px', background: 'rgba(240,90,40,0.1)', color: 'var(--pp-orange-dark)' }}>{checkIcon}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── Industries ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// who we build for</p>
            <h2 style={{ marginTop: '10px' }}>B2B ecommerce for manufacturers, distributors and industrial suppliers</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>
              The B2B rules differ by industry. Manufacturing ecommerce runs on dealer pricing and part data; industrial
              ecommerce runs on search across large catalogs. Here is how we build for the sectors we know best. Our{' '}
              <Link href="/ecommerce-for-manufacturers" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>
                ecommerce for manufacturers and distributors
              </Link>{' '}
              page goes deeper on dealer portals, territory rules, configurable products, and parametric part search.
              Already trading on a platform you have outgrown? See{' '}
              <Link href="/replatforming" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>
                e-commerce replatforming
              </Link>{' '}
              and{' '}
              <Link href="/replatforming/magento-to-shopify" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>
                Magento to Shopify migration
              </Link>.
            </p>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {INDUSTRIES.map((u) => (
                <li className="pp-card" key={u.t}>
                  <h3 style={{ color: 'var(--pp-orange-dark)' }}>{u.t}</h3><p>{u.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Wholesale commerce ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// wholesale commerce</p>
            <h2 style={{ marginTop: '10px' }}>Wholesale ecommerce platforms with contract pricing and custom catalogs</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>
              Wholesale is B2B with its own rules. A wholesale ecommerce platform has to hold trade-only pricing behind a
              login, enforce minimums and case quantities, onboard accounts with credit checks, and let a buyer reorder
              forty SKUs without rebuilding the basket. We build that on Shopify Plus, Adobe Commerce, BigCommerce, or
              Commerceflo by FactoryJet, wired to the ERP that already holds your price lists.
            </p>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {WHOLESALE.map((u) => (
                <li className="pp-card" key={u.t}>
                  <h3 style={{ color: 'var(--pp-orange-dark)' }}>{u.t}</h3><p>{u.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Multi-channel B2B ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// multi-channel commerce</p>
            <h2 style={{ marginTop: '10px' }}>Multi-channel commerce for B2B</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>
              Trade buyers do not all order the same way. A national account sends EDI, a procurement team punches out
              from Coupa, a small independent logs into the portal, and a rep keys an order at a trade show. Multi-channel
              commerce means every one of those routes writes to the same catalog, the same pricing rules, and the same
              inventory pool, so you are not reconciling four order books. If you also sell retail and DTC alongside
              trade, our{' '}
              <Link href="/omnichannel-commerce" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>
                omnichannel commerce
              </Link>{' '}
              build covers the store, POS, and marketplace side of that in more depth. For buyers who order from
              inside Coupa, SAP Ariba or Jaggaer, see our{' '}
              <Link href="/b2b-ecommerce/punchout-catalog" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>
                punchout catalog development
              </Link>{' '}
              page.
            </p>
            <ul className="pp-bento" style={{ marginTop: '36px' }}>
              {MULTICHANNEL.map((u) => (
                <li className="pp-card" key={u.t}>
                  <h3 style={{ color: 'var(--pp-orange-dark)' }}>{u.t}</h3><p>{u.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Platform comparison ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// platforms</p>
            <h2 style={{ marginTop: '10px' }}>B2B ecommerce platform comparison</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '62ch' }}>
              We are platform-agnostic. Here is how the leading B2B ecommerce platforms compare, so you can see where each fits. For a deeper comparison built from each vendor&apos;s own documentation, including OroCommerce, Sana Commerce, SAP Commerce Cloud and commercetools, read our{' '}
              <Link href="/blog/best-b2b-ecommerce-platform-manufacturers-distributors-2026" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>
                B2B ecommerce platform guide for manufacturers and distributors
              </Link>
              .
            </p>
            <div style={{ marginTop: '28px', overflowX: 'auto' }}>
              <table className="pp-table">
                <thead>
                  <tr><th>Platform</th><th>Best for</th><th>B2B features</th><th>Catalog size</th></tr>
                </thead>
                <tbody>
                  {COMPARE.map((r) => (
                    <tr key={r.name} className={r.me ? 'me' : ''}>
                      <td className="name">{r.name}</td>
                      <td>{r.best}</td>
                      <td>{r.b2b}</td>
                      <td>{r.catalog}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── Net-30 Trade Credit Terms Comparison ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <Net30PaymentComparison />
          </div>
        </section>

        {/* ── Interactive B2B Wholesale Savings Calculator ── */}
        <section className="pp-sec tint" id="b2b-roi-calculator">
          <div className="pp-wrap">
            <B2bWholesaleCalculator
              source="us_b2b_ecommerce_page"
              defaultRevenue={4500000}
              defaultAov={2200}
              defaultAccounts={140}
            />
          </div>
        </section>

        {/* MidPage CTA */}
        <MidPageCTA
          headline="Ordering still living in emails and spreadsheets?"
          sub="Tell us your catalog size, ERP, and customer pricing rules. We will map how a unified portal replaces manual order entry."
          label="Talk to the founder"
          note="Working software on your own data before you sign. Founder replies within one business day."
        />

        {/* ── How to choose ── */}
        <section className="pp-sec">
          <div className="pp-wrap pp-narrow">
            <p className="pp-mlabel">// choosing</p>
            <h2 style={{ marginTop: '10px' }}>How to choose a B2B ecommerce platform</h2>
            <p className="pp-lead" style={{ marginTop: '12px' }}>The right B2B ecommerce platform depends on your business, not a leaderboard. We weigh five things with you, then recommend the fit:</p>
            <ul style={{ marginTop: '20px', display: 'grid', gap: '12px' }}>
              {CHOOSE.map((c) => (
                <li key={c} style={{ display: 'flex', gap: '12px', fontSize: '15px', lineHeight: 1.55, color: 'var(--pp-body)' }}>
                  <span style={{ marginTop: '3px', flex: 'none', display: 'inline-flex', height: '20px', width: '20px', alignItems: 'center', justifyContent: 'center', borderRadius: '999px', background: 'rgba(240,90,40,.1)', color: 'var(--pp-orange-dark)' }}>{checkIcon}</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Process ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(32px,5vw,64px)', alignItems: 'center' }} className="pp-herogrid">
              <div style={{ borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--pp-line)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)' }}>
                <Image
                  src="/images/us/b2b/b2b-scoping-call.webp"
                  alt="A man in glasses taking notes at a desk during a video call with three people shown on his laptop"
                  width={600}
                  height={480}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
              <div>
                <p className="pp-mlabel">// how we build it</p>
                <h2 style={{ marginTop: '10px' }}>B2B ecommerce website development in six steps</h2>
                <p className="pp-lead" style={{ marginTop: '14px' }}>
                  The same six steps whether you are moving off spreadsheets and email orders for the first time or
                  replacing a B2B platform you have outgrown.
                </p>
                <div style={{ marginTop: '32px', display: 'grid', gap: '0' }}>
                  {STEPS.map((s, i) => (
                    <div key={s.n} style={{ display: 'flex', gap: '16px', paddingBottom: i < STEPS.length - 1 ? '28px' : '0', position: 'relative' }}>
                      {i < STEPS.length - 1 && (
                        <div aria-hidden="true" style={{ position: 'absolute', left: '15px', top: '32px', bottom: 0, width: '2px', background: 'var(--pp-line)' }} />
                      )}
                      <div style={{ flex: 'none', width: '32px', height: '32px', borderRadius: '50%', border: '2px solid var(--pp-orange)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', zIndex: 1 }}>
                        <span style={{ fontFamily: 'var(--pp-mono)', fontSize: '10px', fontWeight: 700, color: 'var(--pp-orange-dark)' }}>{s.n}</span>
                      </div>
                      <div style={{ paddingTop: '4px' }}>
                        <div style={{ fontFamily: 'var(--pp-display)', fontWeight: 700, fontSize: '16px', color: 'var(--pp-ink)' }}>{s.t}</div>
                        <p style={{ marginTop: '4px', fontSize: '14.5px', lineHeight: 1.55, color: 'var(--pp-body)' }}>{s.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── House terms ── */}
        <section className="pp-sec" id="terms">
          <div className="pp-wrap">
            <div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 'clamp(32px,5vw,64px)', alignItems: 'start' }} className="pp-herogrid">
              <div>
                <p className="pp-mlabel">{'// how we work'}</p>
                <h2 style={{ marginTop: '10px' }}>Terms</h2>
                <p className="pp-lead" style={{ marginTop: '14px' }}>
                  The same six terms apply to all our B2B ecommerce development services, written into the proposal before any work starts.
                </p>
              </div>
              <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '14px' }}>
                {HOUSE_TERMS.map((x) => (
                  <li key={x.t} className="pp-card">
                    <h3>{x.t}</h3>
                    <p>{x.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Portfolio ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// select client work</p>
            <h2 style={{ marginTop: '10px' }}>B2B ecommerce websites from our client work</h2>
            <div style={{ marginTop: '28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '16px' }}>
              <article style={{ border: '1px solid var(--pp-line)', borderRadius: '18px', overflow: 'hidden', background: '#fff' }}>
                <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                  <Image
                    src="/images/portfolio/bombay-petals-480.webp"
                    alt="Bombay Petals B2B wholesale ecommerce store built by FactoryJet"
                    width={480}
                    height={220}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    sizes="(max-width: 860px) 100vw, 50vw"
                  />
                </div>
                <div style={{ padding: '24px' }}>
                  <div style={{ fontFamily: 'var(--pp-mono)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--pp-orange-dark)' }}>Bombay Petals · B2B</div>
                  <p className="pp-lead" style={{ marginTop: '10px', fontSize: '15px' }}>A B2B commerce build for an artificial-plants and decor wholesaler, so trade buyers place and repeat orders online with tiered pricing, instead of over email and phone.</p>
                  <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {['B2B / wholesale', 'Trade reordering', 'Tiered pricing'].map((t) => (
                      <span key={t} style={{ borderRadius: '999px', background: '#F4EEE9', padding: '4px 12px', fontFamily: 'var(--pp-mono)', fontSize: '11px', color: '#5C564F' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
              <article style={{ border: '1px solid var(--pp-line)', borderRadius: '18px', overflow: 'hidden', background: '#fff' }}>
                <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                  <Image
                    src="/images/portfolio/belle-maison-480.webp"
                    alt="Belle Maison DTC and B2B ecommerce storefront built by FactoryJet"
                    width={480}
                    height={220}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    sizes="(max-width: 860px) 100vw, 50vw"
                  />
                </div>
                <div style={{ padding: '24px' }}>
                  <div style={{ fontFamily: 'var(--pp-mono)', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--pp-orange-dark)' }}>Belle Maison · DTC + B2B</div>
                  <p className="pp-lead" style={{ marginTop: '10px', fontSize: '15px' }}>A Commerceflo storefront serving retail shoppers and B2B trade buyers. The trade journey connects account pricing, quotes, and orders, while retail customers can explore the same plants and decor catalog.</p>
                  <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {['DTC + B2B', 'Retail and trade', 'Commerceflo'].map((t) => (
                      <span key={t} style={{ borderRadius: '999px', background: '#F4EEE9', padding: '4px 12px', fontFamily: 'var(--pp-mono)', fontSize: '11px', color: '#5C564F' }}>{t}</span>
                    ))}
                  </div>
                  <Link href="/case-studies/belle-maison-ecommerce-success" className="rv-btn-secondary" style={{ marginTop: '18px' }}>Read the Belle Maison case study →</Link>
                </div>
              </article>
              <article className="pp-card">
                <p className="pp-mlabel">GPSUK · B2B commerce</p>
                <h3>Trade ordering for a promotional products supplier</h3>
                <p className="pp-lead" style={{ marginTop: '16px', fontSize: '15px' }}>FactoryJet built GPSUK’s Commerceflo storefront for its trade buyers. Account-based pricing and quote-to-order workflows support customers buying against agreed terms. We also provide ongoing SEO and AI search work.</p>
                <Link href="/case-studies/gpsuk-promotional-products" className="rv-btn-secondary" style={{ marginTop: '18px' }}>Read the GPSUK case study →</Link>
              </article>
              <article className="pp-card">
                <p className="pp-mlabel">Mannik · WooCommerce quote catalog</p>
                <h3>Product choices collected before the seller quotes</h3>
                <p className="pp-lead" style={{ marginTop: '16px', fontSize: '15px' }}>FactoryJet rebuilt Mannik’s WordPress/WooCommerce catalog and product-to-quote journey. Buyers choose a color and branding method, enter a quantity and add the item to a quote list. There is nothing to pay online; Mannik’s team prepares the price. The site launched on 16 October 2026, with phone and desktop quote-list checks recorded on 23 November. No sales or conversion increase is claimed.</p>
                <a href="https://mannik.co.uk/product/2-in-1-keyring-charger/" className="rv-btn-secondary" style={{ marginTop: '18px' }}>Inspect Mannik’s public product page →</a>
              </article>
              {/* Sow Easy naming approved 2026-10-29. Facts from the public case study
                  /case-studies/sow-easy-distributor-portal: WooCommerce on WordPress,
                  Odoo as the source of stock, pricing and SKUs, build in progress. */}
              <article className="pp-card">
                <p className="pp-mlabel">Sow Easy · B2B distribution</p>
                <h3>A WooCommerce trade store connected to Odoo</h3>
                <p className="pp-lead" style={{ marginTop: '16px', fontSize: '15px' }}>FactoryJet is building Sow Easy’s trade store on WordPress WooCommerce. Stock, pricing and SKUs come from Odoo, so the website does not keep a second copy of that data. The build and the Odoo link are being tested on staging before launch.</p>
                <Link href="/case-studies/sow-easy-distributor-portal" className="rv-btn-secondary" style={{ marginTop: '18px' }}>Read the Sow Easy case study →</Link>
              </article>
            </div>
            <div className="pp-card" style={{ marginTop: '28px' }}>
              <h3>Bring one real trade-order workflow to the scoping call</h3>
              <p className="pp-lead" style={{ marginTop: '12px', fontSize: '16px' }}>Show us how a customer gets a price, places an order, and receives an invoice today. We can map which steps belong in the storefront, which stay in your ERP, and what needs to be built first.</p>
              <div className="rv-actions" style={{ marginTop: '20px' }}>
                <ModalCTAButton label="Scope my B2B commerce project" region="us" btnVariant="primary-dark" />
                <Link href="/pricing#commerce" className="rv-btn-secondary">How we scope and quote →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── People ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// who does this'}</p>
            <h2 style={{ marginTop: '10px' }}>Built for the people placing the orders</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>A trade portal only works if the buyers and the team behind the counter actually prefer it to the phone.</p>
            <div className="pp-duo" style={{ marginTop: '32px' }}>
              <figure>
                <div className="pp-shot" style={{ position: 'relative', height: '380px', borderRadius: '16px', overflow: 'hidden' }}>
                  <Image
                    src="/images/us/commerce/b2b-ecommerce-people-trade-counter-staff.webp"
                    alt="A counter assistant handing a boxed order across a wholesale trade counter"
                    width={600}
                    height={380}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                  />
                </div>
                <figcaption style={{ marginTop: '10px', fontSize: '14px', color: 'var(--pp-muted)' }}>Self-service ordering frees your team from re-keying orders out of inboxes.</figcaption>
              </figure>
              <figure>
                <div className="pp-shot" style={{ position: 'relative', height: '380px', borderRadius: '16px', overflow: 'hidden' }}>
                  <Image
                    src="/images/us/commerce/b2b-ecommerce-people-warehouse-team.webp"
                    alt="Two warehouse workers checking a pallet against a clipboard"
                    width={600}
                    height={380}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                  />
                </div>
                <figcaption style={{ marginTop: '10px', fontSize: '14px', color: 'var(--pp-muted)' }}>Pricing, stock and orders read from one record across every channel and your ERP.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <FAQ
          eyebrow="B2B E-COMMERCE FAQ"
          headline="Questions B2B brands ask before they build."
          lead="Direct, plain English answers to what wholesale distributors, manufacturers, and trade brands ask about B2B ecommerce:"
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        {/* ── CTA ── */}
        <section className="pp-sec tint" id="final-cta">
          <div className="pp-wrap" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 'clamp(32px,5vw,56px)', alignItems: 'start' }}>
            <div>
              <h2 style={{ maxWidth: '22ch' }}>Give your trade buyers a store worth logging into.</h2>
              <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '52ch' }}>
                Tell us how your buyers order today. We will map your pricing, accounts, and ERP into one B2B ecommerce
                platform and send a fixed proposal before any work starts.
              </p>
              <div style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href={CALENDLY}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '13px', background: '#B23E13', padding: '14px 24px', fontSize: '15px', fontWeight: 600, color: '#fff', textDecoration: 'none' }}
                >
                  Talk to the Founder
                </a>
                <ModalCTAButton label="Get a B2B commerce audit" region="us" btnVariant="secondary-light" />
              </div>
              <p style={{ marginTop: '28px', fontSize: '14px', color: 'var(--pp-muted)' }}>
                Related:{' '}
                <Link href="/services/ecommerce-development" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>e-commerce development</Link>,{' '}
                <Link href="/services/magento-development" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Adobe Commerce / Magento</Link>,{' '}
                <Link href="/bigcommerce-development" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>BigCommerce</Link>,{' '}
                <Link href="/services/ecommerce-erp-integration" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>ERP integration</Link>,{' '}
                <Link href="/services/shopify-edi-integration" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>EDI integration for Shopify</Link>,{' '}
                <Link href="/services/shopify-plus-b2b" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Shopify Plus B2B</Link>,{' '}
                <Link href="/services/b2b-website-design" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>B2B website design</Link>,{' '}
                <Link href="/agentic-commerce" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>agentic commerce</Link>,{' '}
                <Link href="/omnichannel-commerce" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>omnichannel commerce</Link>, and our{' '}
                <Link href="/best-ecommerce-platforms" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>ecommerce platform comparison</Link>.
              </p>
              <p style={{ marginTop: '20px', fontSize: '14px', lineHeight: 1.7, color: 'var(--pp-body)' }}>
                <Link href="/comparisons/factoryjet-vs-elogic-commerce" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>Compare FactoryJet and Elogic Commerce</Link>;{' '}
                <Link href="/comparisons/factoryjet-vs-uncap" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>compare FactoryJet and Uncap</Link>.
                {' '}For wholesale scope, compare <Link href="/comparisons/factoryjet-vs-1digital-agency" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>FactoryJet and 1Digital Agency</Link> or <Link href="/comparisons/factoryjet-vs-absolute-web" style={{ fontWeight: 600, color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>FactoryJet and Absolute Web</Link>.
              </p>
            </div>
            <div style={{ border: '1px solid var(--pp-line)', borderRadius: '20px', padding: '28px', background: '#fff', boxShadow: '0 12px 32px -16px rgba(20,17,15,0.18)' }}>
              <p style={{ fontFamily: 'var(--pp-display)', fontWeight: 800, fontSize: '22px', letterSpacing: '-0.01em', color: 'var(--pp-ink)', margin: 0 }}>Why teams choose FactoryJet</p>
              <p style={{ marginTop: '8px', fontFamily: 'var(--pp-mono)', fontSize: '11px' }}>
                <a href="/case-studies" style={{ color: 'var(--pp-orange-dark)', textDecoration: 'underline' }}>See real, named client case studies →</a>
              </p>
              <div style={{ margin: '20px 0', borderTop: '1px solid var(--pp-line)' }} />
              {[
                'Fixed price per phase, and no monthly minimum',
                'You own the code and the system, not a subscription',
                'Platform-agnostic: we recommend fit, not the most expensive option',
                'Decade-plus building commerce: DTC, B2B, and unified',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ flex: 'none', marginTop: '2px', width: '18px', height: '18px', borderRadius: '50%', background: 'rgba(240,90,40,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--pp-orange-dark)' }}>{checkIcon}</div>
                  <span style={{ fontSize: '14px', lineHeight: 1.5, color: 'var(--pp-body)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
