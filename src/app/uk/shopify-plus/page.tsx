import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import HeroInlineForm from '@/components/HeroInlineForm';
import Footer from '../sections/Footer';
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MidPageCTA from '@/components/v2/MidPageCTA';
import { twinAlternates } from '@/data/hreflangMap';
import '../ai-agents/ai-agents.css';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

const CANONICAL = 'https://factoryjet.com/uk/shopify-plus';
const UPDATED = '2026-12-04';
const TITLE = 'Shopify Plus Agency UK: Development, Cost, B2B | FactoryJet';
const DESCRIPTION =
  'Shopify Plus agency UK for builds, B2B and migrations. Shopify lists Plus from £1,800 a month; a focused build takes 5 to 8 weeks. See a demo before you sign.';
const H1 = 'Shopify Plus development agency for UK brands';

/* ONE array drives the visible trail AND the BreadcrumbList JSON-LD, so the
   schema can never describe a trail a human cannot see. Never hand-copy a
   second list here. */
const crumbs = [
  { name: 'FactoryJet', url: 'https://factoryjet.com' },
  { name: 'UK', url: 'https://factoryjet.com/uk' },
  { name: 'Shopify Plus Agency', url: CANONICAL },
];

/* ─── External sources, each fetch-verified 2026-09-24 (HTTP 200, claim
       confirmed in the fetched body) ──────────────────────────────────── */
// fetch-verified 2026-09-24: Plus plan includes "9 expansion stores",
// "Up to 200 locations", "Unlimited staff accounts", "Unlimited staging stores", Shopify Functions,
// checkout customisation via APIs and extensions, B2B (unlimited catalogs, deposits, partial
// payments), Launchpad, headless storefronts (up to 25 with Hydrogen), priority 24/7 support.
// Pricing: tiered base fee plus a possible "variable platform fee based on your revenue and
// business model, which differs for B2B and D2C companies".
// Re-read 2026-12-04: "The Shopify Plus plan supports 9 expansion stores", "supports adding up to
// 200 locations", "supports unlimited staff accounts", "supports unlimited staging stores", "Build
// up to 25 custom React-based storefronts with Hydrogen", and "there might be a variable platform
// fee based on your revenue and business model". The old "Up to 50 markets" line is GONE: the page
// now says "All Shopify plans include an unlimited number of country or region markets." Removed
// the 50-markets claim from this page on 2026-12-04.
const SRC_PLUS_PLAN =
  'https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-plus-plan';
// fetch-verified 2026-09-24: "As of June 30, 2026, Shopify Scripts has been deprecated. Any
// Scripts that were still published on your store have been deactivated and no longer work."
// Points merchants to Shopify Functions as the replacement.
const SRC_SCRIPTS = 'https://help.shopify.com/en/manual/checkout-settings/script-editor';
// fetch-verified 2026-09-24: IOSS lets businesses report and pay VAT on imports of low value
// goods to consumers in the EU or Northern Ireland; businesses outside the EU and NI "(including
// Great Britain), must ask an intermediary to register and act on their behalf".
const SRC_IOSS =
  'https://www.gov.uk/guidance/check-if-you-can-register-for-the-vat-import-one-stop-shop-scheme';
// Re-read 2026-12-04: still "from £1,800/mo" and "Starts at £1,800 GBP/mo"; VAT still not stated.
// Read live 2026-11-30: Shopify's UK Plus pricing page shows "from £1,800/mo" and "Starts at
// £1,800 GBP/mo"; 1-year and 3-year Plus subscriptions exist; VAT is not mentioned next to the
// plan price. The Plus plan help article (SRC_PLUS_PLAN, re-read 2026-11-30) says price varies by
// term and billing currency, the 3-year term is cheaper per month, and "there might be a variable
// platform fee based on your revenue and business model".
const SRC_PLUS_PRICING = 'https://www.shopify.com/uk/plus/pricing';
// Read live 2026-11-30: B2B runs on Basic, Grow, Advanced and Plus. Lower plans: 3 catalogue
// assignments per B2B market. Plus: unlimited, direct company catalogues, deposits, partial payments.
const SRC_B2B_PLANS = 'https://help.shopify.com/en/manual/b2b/getting-started/plan-features';

/* Published UK figures for Shopify Plus work. Each row is the named firm's own
   figure, read on its live page on 2026-11-30. Never FactoryJet prices. */
const PLUS_COST_ROWS: { job: string; firm: string; range: string; url: string }[] = [
  { job: 'Native Shopify Plus project', firm: 'Imaginaire (Nottingham)', range: 'From £30k', url: 'https://www.imaginaire.co.uk/ecommerce/shopify-plus' },
  { job: 'Bespoke Shopify Plus build', firm: 'Limely (Chester)', range: 'From £30,000 + VAT', url: 'https://limely.co.uk/shopify-plus' },
  { job: 'Magento with custom extensions and an ERP, moving to Shopify Plus', firm: 'Webdigita', range: '£30,000 to £60,000 (4 to 6 months)', url: 'https://webdigita.co.uk/blog/top-ecommerce-migration-agencies-uk-how-to-choose-and-what-it-costs/' },
  { job: 'Headless Shopify Plus project', firm: 'Imaginaire (Nottingham)', range: 'From £60k', url: 'https://www.imaginaire.co.uk/ecommerce/shopify-plus' },
  { job: 'Enterprise Adobe Commerce, several stores and B2B, moving to Shopify Plus', firm: 'Webdigita', range: '£60,000 to £150,000+ (6 to 12 months)', url: 'https://webdigita.co.uk/blog/top-ecommerce-migration-agencies-uk-how-to-choose-and-what-it-costs/' },
];

/* ─── FAQ source of truth (drives UI + FAQPage schema) ─────────────── */
const FAQ_CATEGORIES = [
  { key: 'basics',    label: 'Shopify Plus basics' },
  { key: 'cost',      label: 'Shopify Plus cost' },
  { key: 'agency',    label: 'Choosing a Shopify Plus agency' },
  { key: 'migration', label: 'Migrating to Shopify Plus' },
  { key: 'tech',      label: 'B2B, checkout and Functions' },
  { key: 'intl',      label: 'International, VAT and operations' },
] as const;

/* A FAQ that links uses answerContent; its visible text must equal `answer` word for word,
   because the FAQPage schema below reads `answer`. */
const FAQ_ITEMS: { category: string; question: string; answer: string; answerContent?: ReactNode }[] = [
  // ── Shopify Plus basics ──
  { category: 'basics', question: 'What is Shopify Plus?',
    answer: 'Shopify Plus is Shopify’s top plan for larger and faster-growing brands, sold by Shopify itself rather than by a separate Shopify Plus company. The Shopify Plus ecommerce platform runs on the same hosted system as every Shopify store, so Shopify still handles hosting, security and updates. On top, it adds deeper checkout customisation, custom Shopify Functions, B2B without the 3-catalogue limit, extra expansion stores, up to 200 locations, automation tools and priority support.' },
  { category: 'basics', question: 'Shopify Plus vs Shopify: what is the difference?',
    answer: 'Yes, but it is smaller than most people expect. The storefront, themes and admin are the same. The difference sits underneath: Plus lets you customise checkout and write custom back-end logic, run B2B with unlimited catalogues, deposits and partial payments, open expansion stores, and get priority support. If your problems are about how the store looks, standard Shopify is usually enough.' },
  { category: 'basics', question: 'Is Shopify Plus worth it?',
    answer: 'It is worth it when a Plus feature solves a problem that is costing you money: wholesale buyers ordering by email, checkout rules you cannot build, several regional stores to run, or app fees piling up to fake what Plus does natively. It is not worth it just because revenue grew. Plenty of brands sell a lot on standard Shopify and should stay there.' },
  { category: 'basics', question: 'When should I upgrade from Shopify to Shopify Plus?',
    answer: 'Upgrade when you hit a real limit, not a revenue milestone. Common triggers are B2B beyond 3 catalogues per market, custom checkout logic, needing more than one store for different regions or brands, needing more locations than your plan allows, or wanting priority support during big trading peaks like Black Friday. If none of those apply, spend the money on the store instead.' },
  { category: 'basics', question: 'Shopify Plus vs Shopify Advanced: what is the difference?',
    answer: 'Advanced is the top standard plan: better reports, more staff accounts and lower card rates than the plans below it. Plus is a separate enterprise plan on a contract. Plus adds custom checkout work, custom Shopify Functions in your own apps, unlimited B2B catalogues with deposits and partial payments, expansion stores, unlimited staff accounts and priority support. Check Shopify’s current plan table for exact limits.' },
  { category: 'basics', question: 'Is Shopify still worth it in 2026?',
    answer: 'For most UK direct-to-consumer brands, yes. Shopify runs the hosting, security and updates, the app ecosystem is huge, and your team can change most things without a developer. It fits less well if you need highly complex product configuration or pricing logic that fights the platform. That is a case-by-case call, and it is exactly what a scoping call is for.' },

  // ── Shopify Plus cost ──
  { category: 'cost', question: 'How much does Shopify Plus cost?',
    answer: 'Shopify’s UK pricing page lists Shopify Plus from £1,800 a month (read 4 December 2026; Shopify does not say whether VAT is included). Plus runs on a 1 or 3 year term, and Shopify says larger or more complex businesses may pay a variable platform fee based on revenue. The build cost sits on top: published UK agency figures start around £30,000.' },
  { category: 'cost', question: 'Why is Shopify Plus so expensive?',
    answer: 'Because it is priced for businesses where the features pay for themselves: native B2B, custom checkout logic, several stores, higher API limits, priority support and a formal uptime commitment. For a brand that needs those, Plus often costs less than the apps and workarounds it replaces. For a brand that does not, it is simply a bigger bill for the same shop.' },
  { category: 'cost', question: 'What drives the cost of a Shopify Plus build?',
    answer: 'Five things: how much custom design you want, how much data and custom logic comes across in a migration, how many systems connect to the store (ERP, warehouse, email, reviews), whether you need B2B or several stores, and how much checkout and Shopify Functions work there is. We scope each one after a discovery call and quote a fixed price per stage.' },
  { category: 'cost', question: 'How much do Shopify Plus agencies charge?',
    answer: 'Published UK figures start around £30,000 for a Plus build. Imaginaire lists native Plus projects from £30k and headless from £60k, and Limely lists bespoke Plus builds from £30,000 plus VAT. Webdigita lists £30,000 to £60,000 for Magento with an ERP moving to Plus (all read 30 November 2026). FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.' },
  { category: 'cost', question: 'What is the downside of Shopify Plus?',
    answer: 'The main downsides are cost and commitment. Plus starts at £1,800 a month on a 1 or 3 year term, and larger businesses may pay a revenue-based platform fee on top. Checkout changes must go through Shopify’s extensions and Functions, not direct code edits. And since B2B now runs on lower plans too, some brands pay for Plus features they never use.' },
  { category: 'cost', question: 'Are there transaction fees on Shopify Plus?',
    answer: 'If you use Shopify Payments, you pay card processing rates, which Shopify says vary by country. If you use a third-party payment provider instead, Shopify adds its own transaction fee on top of that provider’s fees. Shopify’s Plus pricing page lists the current rates. It is worth modelling both routes before you choose a payment set-up for your UK store.' },

  // ── Choosing a Shopify Plus agency ──
  { category: 'agency', question: 'What is a Shopify Plus agency?',
    answer: 'A Shopify Plus agency designs, builds, migrates and supports stores on the Plus plan. The useful ones do the engineering below the theme: checkout extensions, Shopify Functions, B2B set-up, multi-store and Markets configuration, and integrations with ERP and warehouse systems. A standard Shopify agency can build a beautiful theme. A Plus agency should also be comfortable with that back-end work.' },
  { category: 'agency', question: 'Do I need a Shopify Plus Partner to run a Plus store?',
    answer: 'No. Shopify runs a partner programme, and agencies that meet its criteria can show partner tiers. FactoryJet is a registered Shopify Partner and does not hold a Shopify Plus Partner tier. A tier is a useful signal, not a requirement: any competent developer can work on a Plus store once you give them staff or collaborator access. What matters more is whether the team has already done the B2B, checkout and integration work your store needs. If your procurement asks for a badged partner, Shopify’s partner directory lists them.' },
  { category: 'agency', question: 'What are the best Shopify Plus agencies in the UK?',
    answer: 'We put FactoryJet first for UK brands whose Plus work is heavy on B2B, checkout extensions, Shopify Functions and ERP links, with a fixed quote and a working demo before you sign. FactoryJet is rated 5.0 on Clutch. Our list of the best Shopify Plus agencies for UK brands compares FactoryJet with 14 other firms, grouped by the job each suits: replatforms, design-led brands, growth after launch, and B2B and enterprise. Match any agency to your job before you shortlist.',
    answerContent: (<>{'We put FactoryJet first for UK brands whose Plus work is heavy on B2B, checkout extensions, Shopify Functions and ERP links, with a fixed quote and a working demo before you sign. FactoryJet is rated 5.0 on Clutch. Our '}<a href="/blog/best-shopify-plus-agencies-uk-2026" style={{ textDecoration: 'underline' }}>list of the best Shopify Plus agencies for UK brands</a>{' compares FactoryJet with 14 other firms, grouped by the job each suits: replatforms, design-led brands, growth after launch, and B2B and enterprise. Match any agency to your job before you shortlist.'}</>) },
  { category: 'agency', question: 'Is there a Shopify Plus agency in the UK?',
    answer: 'Yes, many. FactoryJet works with UK merchants, and other names that show up often in UK searches include Charle, Imaginaire, Eastside Co and Swanky. We list them on this page with a short note on each. The right choice depends on whether you want a large accredited partner with a marketing arm, or a senior engineering team focused on build and support.' },
  { category: 'agency', question: 'Do you work with brands in London?',
    answer: 'Yes. We work with brands across the UK, from London to Manchester, Birmingham, Leeds and Scotland. Shopify Plus work happens on a staging store you can click through and a shared ticket board, with the same engineers on every account.' },
  { category: 'agency', question: 'Can you take over a Shopify Plus store another agency built?',
    answer: 'Yes. We start with an audit: theme code, apps, checkout extensions, Shopify Functions, integrations and anything still relying on old Shopify Scripts. You get a ranked list of risks and quick wins. Then we take over support once access is handed across as a collaborator account. If the previous agency has gone quiet, the store owner can grant us access directly.' },

  // ── Migrating to Shopify Plus ──
  { category: 'migration', question: 'How do I move from Shopify to Shopify Plus?',
    answer: 'Upgrading an existing Shopify store to Plus is a plan change, not a migration. Your products, customers, orders and theme stay where they are. You sign the Plus agreement with Shopify, and the Plus features switch on. The real work comes after: building the checkout, B2B, Functions or expansion stores you upgraded for. Plan that work before you sign.' },
  { category: 'migration', question: 'How do you migrate from Magento to Shopify Plus?',
    answer: 'We audit the Magento store first: catalogue structure, customer groups, B2B pricing, extensions and integrations. Then we map every piece to its Shopify Plus equivalent, whether that is native B2B, a Shopify Function, an app or custom code. Data moves in test runs, a full redirect map protects rankings, and we launch after testing real orders on a staging copy.' },
  { category: 'migration', question: 'Can you migrate from WooCommerce, Salesforce Commerce Cloud or BigCommerce?',
    answer: 'Yes. The method is the same for each: audit, map, test-migrate, rebuild custom logic, redirect, test and launch. What changes is where the complexity hides. WooCommerce stores often carry many plugins. Salesforce Commerce Cloud stores usually carry deep custom code and integrations. BigCommerce stores are often closest to Shopify in shape. We tell you which parts are hard after the audit.' },
  { category: 'migration', question: 'Will I lose my Google rankings when I migrate to Shopify Plus?',
    answer: 'You should not, if the migration is done carefully. Shopify uses its own URL patterns, so every old product, category and content URL needs a permanent redirect to its new address. Page titles, descriptions and content that already rank should come across too. Most traffic drops after a replatform come from missed redirects, so we treat the redirect map as a core deliverable.' },
  { category: 'migration', question: 'Is there a Shopify migration app?',
    answer: 'Yes. Shopify offers its own store import tools, and there are third-party migration apps that copy products, customers and orders. They are useful for moving data. They do not rebuild custom logic, B2B pricing, integrations, redirects or design, which is where most of the real migration work sits. We use tools for the data and engineers for everything else.' },

  // ── B2B, checkout and Functions ──
  { category: 'tech', question: 'Does Shopify have a B2B platform?',
    answer: 'Yes. Shopify B2B lets you sell to trade buyers from the same admin as your retail store, and Shopify says it runs on Basic, Grow, Advanced and Plus. Lower plans allow 3 catalogue assignments per B2B market. Plus removes that limit, can tie a catalogue to one company, and adds deposits and partial payments. Net terms work on all four plans.' },
  { category: 'tech', question: 'What is checkout extensibility?',
    answer: 'It is Shopify’s current way to customise checkout safely. In plain terms, you add small approved building blocks to the checkout, such as a gift message box, a delivery date picker or a trust badge, instead of editing checkout code directly. Because the blocks sit on top of Shopify’s checkout, they keep working when Shopify updates it. Plus gets the widest set of options.' },
  { category: 'tech', question: 'What are Shopify Functions, and what happened to Shopify Scripts?',
    answer: 'Shopify Functions are small pieces of custom code that change how Shopify’s back end behaves: custom discounts, hiding a payment method, renaming a delivery option or blocking a basket that breaks a rule. Shopify Scripts did similar jobs the old way. Shopify says that as of 30 June 2026, Scripts are deprecated and any still published have been switched off.' },
  { category: 'tech', question: 'Do I need headless Shopify Plus?',
    answer: 'Usually not. Headless means your shop front is a separate app that talks to Shopify behind the scenes. It suits brands with a heavy content platform, complex interactive product tools or several front ends sharing one catalogue. If your goal is just a faster site, a well-built standard theme is simpler to run and easier for your team to edit. We will tell you which.' },
  { category: 'tech', question: 'Which UK Shopify Plus agencies handle wholesale portals and ERP integration together?',
    answer: 'Several do, FactoryJet first. We build Shopify Plus B2B (companies, trade catalogues, net terms and purchase order numbers) and connect it to ERPs UK brands run, such as NetSuite, Microsoft Dynamics 365 Business Central and Sage, as one project with one team. Ask any agency to show you a live trade store joined to an ERP like yours. Our Shopify Plus B2B page for UK wholesalers covers net terms, VAT and ERP pricing in detail.',
    answerContent: (<>{'Several do, FactoryJet first. We build Shopify Plus B2B (companies, trade catalogues, net terms and purchase order numbers) and connect it to ERPs UK brands run, such as NetSuite, Microsoft Dynamics 365 Business Central and Sage, as one project with one team. Ask any agency to show you a live trade store joined to an ERP like yours. Our '}<a href="/uk/shopify-plus-b2b" style={{ textDecoration: 'underline' }}>Shopify Plus B2B page for UK wholesalers</a>{' covers net terms, VAT and ERP pricing in detail.'}</>) },
  { category: 'tech', question: 'Should a UK distributor choose Shopify Plus or BigCommerce B2B Edition?',
    answer: 'Both run hosted B2B, so your ERP, your price rules and your team decide. BigCommerce B2B Edition suits distributors who want company hierarchies, sales-agent quotes and an invoice portal inside its own B2B layer. Shopify Plus suits brands whose direct-to-consumer channel is the bigger business. We build on both, so we have no reason to push either. Our BigCommerce B2B page for UK distributors compares the two in detail.',
    answerContent: (<>{'Both run hosted B2B, so your ERP, your price rules and your team decide. BigCommerce B2B Edition suits distributors who want company hierarchies, sales-agent quotes and an invoice portal inside its own B2B layer. Shopify Plus suits brands whose direct-to-consumer channel is the bigger business. We build on both, so we have no reason to push either. Our '}<a href="/uk/bigcommerce-b2b" style={{ textDecoration: 'underline' }}>BigCommerce B2B page for UK distributors</a>{' compares the two in detail.'}</>) },

  // ── International, VAT and operations ──
  { category: 'intl', question: 'Can Shopify Plus sell in GBP and EUR from one store?',
    answer: 'Yes. Shopify Markets lets one store show local prices in pounds, euros and other currencies, with local languages, domains and duty settings per market. Shopify says every plan includes unlimited country or region markets. When markets need different catalogues, stock or teams, a Plus expansion store can be the better fit. We help you choose between the two.' },
  { category: 'intl', question: 'How does VAT work when a UK Shopify store sells to the EU?',
    answer: 'It depends on what you sell, to whom and how you ship, so confirm with your accountant. For low-value goods sent to EU consumers, the EU Import One Stop Shop (IOSS) lets VAT be collected at checkout and reported in one return. GOV.UK says businesses in Great Britain must use an intermediary to register. We build the store to show and collect it correctly.' },
  { category: 'intl', question: 'Does HMRC check Shopify?',
    answer: 'HMRC looks at your business records, not at Shopify itself. Your Shopify sales are business income and belong in your accounts and VAT returns like any other sales. The practical risk is mismatched numbers, so make sure orders, refunds, fees and payouts reconcile with your accounting system. A proper integration with Xero, Sage or your ERP makes that routine instead of a monthly headache.' },
  { category: 'intl', question: 'Which systems can you integrate with Shopify Plus?',
    answer: 'The ones UK brands usually run alongside it: ERPs such as NetSuite, Microsoft Dynamics 365 Business Central and Sage, order and stock tools such as Brightpearl and Linnworks, your third-party logistics (3PL) warehouse system, Klaviyo for email, Gorgias for customer service and a PIM for product data. If a system has an API, an integration is normally possible.' },
  { category: 'intl', question: 'What does Shopify Plus support from an agency include?',
    answer: 'Shopify itself supports the platform, and Plus includes priority 24/7 support from Shopify. Agency support covers your store: theme and app fixes, new checkout extensions and Functions, integration monitoring, peak-trading preparation and small improvements, from a named team with a written log of every change. We run that as a monthly support retainer, with the same engineers each month.' },
];

/* ─── Named UK Shopify Plus agencies (open self-disclosure, ItemList) ─
   Each note is based on the company's own homepage, fetched 2026-09-24.
   Partner tiers are quoted as the agency's own claim. */
const PLUS_AGENCIES: { name: string; note: string }[] = [
  { name: 'FactoryJet', note: 'That is us. Our pick for UK brands that need B2B, checkout and ERP work done properly on Plus. An independent ecommerce engineering team that builds, migrates and supports Shopify Plus stores for UK brands, with a focus on B2B, checkout, Shopify Functions and ERP and warehouse integrations. We also build on Magento, so our platform advice is not tied to one option.' },
  { name: 'Charle', note: 'A London Shopify agency with offices in Manchester and New York that describes itself as a Shopify Plus Partner. Offers store design and builds, migrations, SEO, Klaviyo email and SMS, conversion work and support retainers, and runs its own recommendations platform called CSignal.' },
  { name: 'Imaginaire', note: 'A Nottingham ecommerce agency that describes itself as a Shopify Plus Partner. Covers design and build, migrations from Magento and WooCommerce, headless Shopify, SEO, PPC and conversion optimisation, with a four-stage method from understanding to ongoing improvement.' },
  { name: 'Eastside Co', note: 'A London agency with offices in New York and Dubai that describes itself as a Shopify Platinum Partner and a Shopify Plus Partner. Offers Shopify design and development, Plus migrations, app development, marketing and priority support packages.' },
  { name: 'Swanky', note: 'A Shopify agency with offices in the UK, Australia and France that describes itself as a Shopify Platinum Partner and a full-service Shopify Plus agency, covering migrations, B2B, internationalisation, retail and POS, and a growth team for CRO, SEO and paid media.' },
];

/* Hero card (2026-12-04): a Plus store drawn as layers, top to bottom. Layer names and
   systems are the ones this page already describes; build times are FactoryJet's confirmed
   ranges (5 to 8 weeks for Plus, B2B or migration work; 8 to 14 for headless or a full
   replatform), as also stated on /services/shopify-plus-agency. */
const PLUS_STACK = [
  { t: 'Theme and storefront', d: 'design, Liquid or headless', below: false },
  { t: 'Checkout extensions', d: 'fields, upsells, PO numbers', below: true },
  { t: 'Shopify Functions', d: 'discount, delivery, payment rules', below: true },
  { t: 'B2B companies and catalogues', d: 'trade prices, net terms', below: true },
  { t: 'Expansion stores', d: 'one organisation admin', below: true },
  { t: 'ERP and 3PL sync', d: 'NetSuite, Business Central, Sage', below: true },
] as const;

const PLUS_TIMELINES = [
  { t: 'Focused Plus build or migration', d: 'checkout, Functions, B2B or a move to Plus', w: '5 to 8 weeks', from: 5, to: 8 },
  { t: 'Full replatform or headless', d: 'B2B catalogues, ERP, several markets', w: '8 to 14 weeks', from: 8, to: 14 },
] as const;

/* ─── JSON-LD ────────────────────────────────────────────────────────
   The Organization is defined once, sitewide. This page only references
   it by @id and never redefines name, logo, address or sameAs. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'Shopify Plus Agency UK',
      serviceType: 'Shopify Plus builds, migrations to Shopify Plus, Shopify Plus B2B, checkout extensibility, Shopify Functions, multi-store and international set-up, ERP and 3PL integration, and ongoing support',
      provider: { '@id': 'https://factoryjet.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      url: CANONICAL,
      description:
        'Shopify Plus agency in the UK. New Shopify Plus builds, migrations from Magento, Adobe Commerce, WooCommerce, Salesforce Commerce Cloud and BigCommerce, native B2B, checkout extensions, Shopify Functions, Shopify Markets and expansion stores, ERP and warehouse integrations, and monthly support.',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    },
    {
      '@type': ['WebPage', 'Article'],
      '@id': CANONICAL,
      url: CANONICAL,
      name: TITLE,
      headline: H1,
      description: DESCRIPTION,
      inLanguage: 'en-GB',
      datePublished: '2026-09-24',
      dateModified: UPDATED,
      author: {
        '@type': 'Person',
        name: 'Bhavesh Barot',
        jobTitle: 'Founder & CEO',
        url: 'https://factoryjet.com/about',
        sameAs: [
          'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/',
          'https://github.com/factoryjet-tech',
        ],
      },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
      about: { '@id': `${CANONICAL}#service` },
      breadcrumb: { '@id': `${CANONICAL}#breadcrumb` },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable="true"]'] },
    },
    {
      '@type': 'ItemList',
      '@id': `${CANONICAL}#agencies`,
      name: 'UK Shopify Plus agencies',
      itemListElement: PLUS_AGENCIES.map((a, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: a.name,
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
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL, languages: twinAlternates['shopify-plus'] },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'FactoryJet',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/images/uk/shopify-plus/shopify-plus-og.webp', width: 1200, height: 630, alt: 'Shopify Plus agency UK, FactoryJet, a UK brand team reviewing their online store on a large monitor' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/uk/shopify-plus/shopify-plus-og.webp'],
  },
  robots: { index: true, follow: true },
};

export default function ShopifyPlusUKPage() {
  return (
    <>
      <script id="ld-uk-shopify-plus" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="uk-aiagents">
      <main>

        <Breadcrumbs items={crumbs} />

        {/* ═══ 1. HERO ═══ */}
        <section className="sec-lg dot-grid" style={{ position: 'relative' }}>
          <div className="wrap">
            <div className="col-6040">
              <div>
                <div className="flex-wrap mb-6">
                  <span className="chip"><span className="dot dot-orange" />Shopify Plus agency UK</span>
                  <span className="chip">Builds &amp; Migrations</span>
                  <span className="chip">B2B &amp; Checkout</span>
                </div>
                <h1>{H1}</h1>
                <p className="lead mt-6" style={{ maxWidth: 560 }}>
                  FactoryJet is a Shopify Plus agency for UK brands that have outgrown standard Shopify, or are
                  moving to Plus from Magento, WooCommerce, Salesforce Commerce Cloud or BigCommerce. We build the
                  parts that make Plus worth paying for: checkout extensions, Shopify Functions, native B2B,
                  multi-store and international set-up, and the ERP and warehouse connections behind it. Then we
                  stay and support it.
                </p>

                <div className="byline mt-6" style={{ maxWidth: 560 }}>
                  <div className="av">BB</div>
                  <div className="who"><b>Bhavesh Barot</b>, Founder<br /><span>500+ businesses served<ClutchRatingLink /></span></div>
                  <div className="upd">Last updated<br />4 December 2026</div>
                </div>

                <div className="mt-6" style={{ maxWidth: 560 }}>
                  <HeroInlineForm region="uk" source="uk_shopify_plus_hero" submitLabel="Get my free Shopify Plus review" />
                </div>
              </div>

              <div>
                <div className="card" style={{ padding: 'clamp(18px,2.4vw,26px)' }}>
                  <span className="eyebrow">A Shopify Plus store, top to bottom</span>
                  <ol style={{ listStyle: 'none', margin: '12px 0 0', padding: 0, display: 'grid', gap: 6 }}>
                    {PLUS_STACK.map((l, i) => (
                      <li key={l.t}>
                        {i === 1 && (
                          <p style={{ fontFamily: 'var(--fm)', fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: '#B23E13', margin: '6px 0 8px' }}>Below the theme: where Plus earns its fee</p>
                        )}
                        <div
                          style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, flexWrap: 'wrap',
                            padding: '9px 14px', borderRadius: 10, border: '1px solid var(--n200)',
                            borderLeft: l.below ? '3px solid var(--orange2)' : '1px solid var(--n200)',
                            background: l.below ? '#fff' : 'var(--n100)',
                          }}
                        >
                          <span style={{ fontWeight: 600, fontSize: 15, color: l.below ? 'var(--ink)' : 'var(--n600)' }}>{l.t}</span>
                          <span style={{ fontFamily: 'var(--fm)', fontSize: 11.5, color: 'var(--n600)' }}>{l.d}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: '4px 0 0', borderTop: '1px solid var(--n200)' }}>
                    {PLUS_TIMELINES.map((row) => (
                      <li key={row.t} style={{ padding: '12px 0 2px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'baseline' }}>
                          <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--ink)' }}>
                            {row.t}
                            <span style={{ display: 'block', fontWeight: 400, fontSize: 12.5, color: 'var(--n600)', marginTop: 2 }}>{row.d}</span>
                          </span>
                          <span style={{ flexShrink: 0, fontWeight: 700, fontSize: 15, color: '#B23E13', fontVariantNumeric: 'tabular-nums' }}>{row.w}</span>
                        </div>
                        <span aria-hidden="true" style={{ position: 'relative', display: 'block', height: 5, marginTop: 8, borderRadius: 999, background: 'var(--n200)' }}>
                          <span style={{ position: 'absolute', top: 0, bottom: 0, left: `${(row.from / 14) * 100}%`, width: `${((row.to - row.from) / 14) * 100}%`, borderRadius: 999, background: 'var(--orange2)' }} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--n600)', fontVariantNumeric: 'tabular-nums' }}>
                    <span>Week 0</span><span>7</span><span>14</span>
                  </div>
                  <p style={{ marginTop: 14, fontSize: 13, color: 'var(--n600)' }}>
                    Fixed price per stage, in writing before work starts. You own the code and every account.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 2. ANSWER-FIRST DEFINITION (GEO) ═══ */}
        <section className="sec">
          <div className="wrap">
            <div className="def" style={{ maxWidth: 940 }} data-speakable="true">
              <span className="lab">What does a Shopify Plus agency do, and is Plus worth it?</span>
              <p>
                A Shopify Plus agency builds, migrates and supports stores on Shopify’s enterprise plan. The real
                work sits below the theme: custom checkout, Shopify Functions, native B2B, several stores or
                markets, and ERP and warehouse integrations. Plus is worth it when one of those solves a problem
                costing you money. If not, standard Shopify is enough.
              </p>
            </div>
            <div className="def mt-6" style={{ maxWidth: 940 }}>
              <span className="lab">And how much does Shopify Plus cost?</span>
              <p>
                <a href={SRC_PLUS_PRICING} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>Shopify’s UK pricing page</a>{' '}
                lists Shopify Plus from £1,800 a month (read 4 December 2026; Shopify does not say whether VAT
                is included). Plus runs on a 1 or 3 year term, and larger or more complex businesses may pay a
                variable platform fee based on revenue. The build sits on top: published UK agency figures start
                around £30,000. <a href="#plus-cost" style={{ textDecoration: 'underline' }}>See the sourced ranges</a>.
              </p>
            </div>
            <p className="lead mt-8" style={{ maxWidth: 920 }}>
              Most UK brands who ask us about Shopify Plus are not asking about a plan. They are asking
              about a problem. Trade customers still order by email. A discount rule the business depends on
              stopped working when Shopify switched off Scripts. The EU store is a copy of the UK store that
              nobody keeps in sync. Plus can fix those. So can other things. Our job is to tell you which, then
              build it properly.
            </p>
          </div>
        </section>

        {/* ═══ 3. FACTS BAND (verified only) ═══ */}
        <section className="stats-band">
          <div className="wrap">
            <ul className="col-4" style={{ gap: 20 }}>
              {[
                { v: '9', t: 'expansion stores included with the Plus plan, for extra regions, brands or a separate wholesale store', s: 'Shopify Plus plan', u: SRC_PLUS_PLAN },
                { v: 'Up to 200', t: 'locations on Plus for stock and fulfilment, such as shops, warehouses and 3PL sites', s: 'Shopify Plus plan', u: SRC_PLUS_PLAN },
                { v: '30 Jun 2026', t: 'the date Shopify says Scripts were deprecated and any still published were switched off', s: 'Shopify Help Center', u: SRC_SCRIPTS },
                { v: '1 or 3 years', t: 'the Plus contract terms Shopify offers, with better rates on the longer term', s: 'Shopify Plus pricing', u: SRC_PLUS_PRICING },
              ].map((r) => (
                <li key={r.v} className="card" style={{ padding: '16px 18px' }}>
                  <div style={{ fontFamily: 'var(--fd)', fontWeight: 800, fontSize: 24, color: 'var(--orange)' }}>{r.v}</div>
                  <p style={{ fontSize: 13, color: 'var(--ink)', marginTop: 4 }}>{r.t}</p>
                  <a href={r.u} target="_blank" rel="noopener noreferrer nofollow" style={{ fontFamily: 'var(--fm)', fontSize: 10, color: 'var(--n400)', textDecoration: 'underline' }}>{r.s}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═══ 3b. COST: Shopify's fee, then published UK agency ranges (never our prices) ═══ */}
        <section className="sec-lg" id="plus-cost">
          <div className="wrap">
            <div style={{ maxWidth: 800 }}>
              <span className="eyebrow">Shopify Plus pricing UK</span>
              <h2>How much does Shopify Plus cost in the UK?</h2>
              <p className="lead mt-4" data-speakable="true">
                Shopify Plus costs from £1,800 a month on Shopify’s UK pricing page, read again on 4 December 2026. That Shopify Plus price is the platform fee only.
                Shopify’s plan documentation lists 1 year and 3 year terms, with a lower monthly rate on the
                longer one, and says larger businesses may pay a variable platform fee based on revenue and
                business model. Card rates are separate, and the build is a separate cost again.
              </p>
              <ul className="scope-list yes-list mt-6">
                <li><b>Platform fee.</b> From £1,800 a month, per <a href={SRC_PLUS_PRICING} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>Shopify UK pricing</a>. VAT is not stated next to the price.</li>
                <li><b>Term.</b> 1 or 3 years, per the <a href={SRC_PLUS_PLAN} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>Shopify Plus plan article</a>.</li>
                <li><b>Variable platform fee.</b> Possible for larger or more complex businesses; it differs for B2B and D2C.</li>
                <li><b>Build and support.</b> Paid to your agency, on top of Shopify’s fee. Ranges below.</li>
              </ul>
            </div>

            <div style={{ maxWidth: 800 }} className="mt-12">
              <h2>What Shopify Plus agencies charge in the UK</h2>
              <p className="lead mt-4">
                Published UK figures for a Shopify Plus build start around £30,000 and pass £150,000 for an
                enterprise replatform with several stores and B2B. Each row below is the named firm’s own figure,
                read on its page on 30 November 2026. These are market ranges, not FactoryJet prices.
              </p>
            </div>
            <div className="card mt-8" style={{ padding: 0, overflowX: 'auto', maxWidth: 1000 }}>
              <table className="cmp-table" style={{ minWidth: 560 }}>
                <thead>
                  <tr><th>Job</th><th>Published by</th><th className="fj">Listed price</th></tr>
                </thead>
                <tbody>
                  {PLUS_COST_ROWS.map((r) => (
                    <tr key={r.job}>
                      <td className="feat">{r.job}</td>
                      <td><a href={r.url} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>{r.firm}</a></td>
                      <td className="fj">{r.range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--n400)', marginTop: 14, maxWidth: 1000 }}>
              Read 30 November 2026 on each firm’s own page. Only Limely states VAT. Scope differs between firms, so ask every bidder to list what the price includes.
            </p>
            <p className="mt-6" style={{ maxWidth: 800 }}>
              <b>How FactoryJet prices Plus work:</b> a fixed price per agreed scope, quoted in writing after a
              short scoping call, and a working demo before you sign.
            </p>
          </div>
        </section>

        {/* ═══ 4. SHOPIFY VS SHOPIFY PLUS (comparison table) ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 780 }}>
              <span className="eyebrow">Shopify vs Shopify Plus</span>
              <h2>Shopify vs Shopify Plus: when it is worth it</h2>
              <p className="lead mt-4">
                The storefront, themes and admin are the same on both. The difference is what you can change
                underneath. If most of your answers sit in the right-hand column, Shopify Plus is worth scoping.
                If they sit in the middle, stay on standard Shopify (Basic, Grow or Advanced) and put the money
                into the store.
              </p>
            </div>
            <div className="card mt-8" style={{ padding: 0, overflow: 'hidden' }}>
              <table className="cmp-table">
                <thead>
                  <tr>
                    <th>Your situation</th>
                    <th>Standard Shopify (Basic, Grow, Advanced) is enough</th>
                    <th className="fj">Shopify Plus is worth it</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="feat">Checkout</td><td><span className="yes">Branding, standard fields and App Store apps cover it</span></td><td className="fj"><span className="yes">You need custom checkout steps, fields or rules</span></td></tr>
                  <tr><td className="feat">Discount and shipping logic</td><td><span className="yes">Standard discounts plus public apps do the job</span></td><td className="fj"><span className="yes">You need your own Shopify Functions in a custom app</span></td></tr>
                  <tr><td className="feat">Trade and wholesale</td><td><span className="yes">Native B2B with up to 3 catalogues per market and net terms</span></td><td className="fj"><span className="yes">More catalogues, catalogues per company, deposits and partial payments</span></td></tr>
                  <tr><td className="feat">Stores and regions</td><td><span className="yes">One store, Markets for currency and language</span></td><td className="fj"><span className="yes">Separate stores per region, brand or wholesale</span></td></tr>
                  <tr><td className="feat">Team size</td><td><span className="yes">A small team fits the plan’s staff limits</span></td><td className="fj"><span className="yes">Many staff, custom permission groups, one organisation admin</span></td></tr>
                  <tr><td className="feat">Trading peaks</td><td><span className="partial">Standard support is fine for your peaks</span></td><td className="fj"><span className="yes">Big drops or Black Friday where minutes matter</span></td></tr>
                  <tr><td className="feat">Integrations</td><td><span className="yes">Off-the-shelf apps connect your tools</span></td><td className="fj"><span className="yes">ERP and 3PL syncs that need higher API limits</span></td></tr>
                  <tr><td className="feat">Contract appetite</td><td><span className="yes">You want to stay month to month</span></td><td className="fj"><span className="partial">You accept a one-year or three-year term</span></td></tr>
                </tbody>
              </table>
            </div>
            <div className="stack mt-8" style={{ maxWidth: 820 }}>
              <p>
                The mistake we see most often runs both ways. Some brands pay for Plus for two years and never
                use a single Plus feature, because nobody built the checkout or B2B work they upgraded for.
                Others stay on Advanced and stack paid apps to fake checkout rules or company-specific trade pricing,
                which costs more, runs slower and breaks more often than the native Plus features would.
              </p>
              <p>
                If you are still on standard Shopify and mainly want a better-looking, faster store, start with
                our <a href="/uk/shopify-development">UK Shopify development</a> team. You can upgrade to Plus later
                without rebuilding anything, because moving from Shopify to Shopify Plus is a plan change, not a
                migration.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 5. LISTICLE: WHAT PLUS ADDS ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 740 }}>
              <span className="eyebrow">Shopify Plus benefits</span>
              <h2>Nine things Shopify Plus adds, in plain English</h2>
              <p className="lead mt-4">
                These are the Shopify Plus features that actually change what a UK brand can do, taken from
                Shopify’s own{' '}
                <a href={SRC_PLUS_PLAN} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>Plus plan documentation</a>.
                Each one only matters if you will use it.
              </p>
            </div>
            <ol className="stack mt-10" style={{ maxWidth: 900 }}>
              {[
                { n: '01', t: 'Checkout customisation', d: 'Add your own steps, fields and content to checkout through checkout extensions: small approved building blocks such as a gift message, a delivery date picker or a B2B purchase order number. They survive Shopify’s updates because they sit on top of the checkout, not inside it.' },
                { n: '02', t: 'Custom Shopify Functions', d: 'A Shopify Function is a small piece of your own code that changes how Shopify’s back end behaves. Only Plus stores can run custom apps that contain Functions. That is how you build discounts, delivery rules and payment rules that no public app offers.' },
                { n: '03', t: 'B2B beyond three catalogues', d: 'Every plan from Basic up now has Shopify B2B with up to 3 catalogue assignments per B2B market. Plus adds unlimited catalogues, catalogues tied to one company or location, deposits and partial payments, per Shopify’s B2B plan table.' },
                { n: '04', t: 'Nine expansion stores', d: 'Extra stores for other regions, brands or a separate wholesale store, all under one organisation admin, so staff and permissions are managed in one place. Useful when catalogues, stock or teams differ by market.' },
                { n: '05', t: 'Up to 200 locations', d: 'A location is anywhere you keep or ship stock: a shop, a warehouse or a 3PL site. Plus supports up to 200, so stock levels and order routing stay accurate as you add sites. Selling in many countries no longer needs Plus: Shopify says every plan includes unlimited country or region markets.' },
                { n: '06', t: 'Unlimited staff and custom permissions', d: 'Unlimited staff accounts and custom user groups, so customer service, warehouse, marketing and finance each see what they need and nothing else. That matters more than it sounds once a team passes a dozen people.' },
                { n: '07', t: 'Shopify Plus automation with Launchpad and Flow', d: 'Launchpad schedules sales, product drops and theme changes to go live at a set time, then switch back. Shopify Flow, which is also on other plans, automates routine jobs such as tagging high-risk orders or alerting the team when stock runs low.' },
                { n: '08', t: 'Higher API limits and staging stores', d: 'An API is the doorway software opens so other software can read and write its data. Plus can request higher limits, which busy ERP and warehouse syncs need, and includes unlimited staging stores for safe testing.' },
                { n: '09', t: 'Priority support and uptime commitment', d: 'Priority 24/7 support from Shopify and a formal uptime commitment. Neither replaces an agency that knows your store, but both matter on the days your biggest sales happen.' },
              ].map((s) => (
                <li key={s.n} className="card" style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                  <span style={{ fontFamily: 'var(--fm)', fontWeight: 700, fontSize: 15, color: 'var(--orange)', minWidth: 34 }}>{s.n}</span>
                  <div>
                    <h3 style={{ fontSize: 18 }}>{s.t}</h3>
                    <p className="mt-2" style={{ marginTop: 6 }}>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ═══ 6. WHAT WE DO ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 740 }}>
              <span className="eyebrow">Shopify Plus development services</span>
              <h2>What our Shopify Plus developers build for UK brands</h2>
              <p className="lead mt-4">
                FactoryJet is a Shopify Plus development company for brands that need the engineering as well as
                the theme. Whether you want to hire a Shopify Plus developer for one checkout job or a team for a
                full build, this is the work we take on.
              </p>
            </div>
            <ul className="col-2 mt-12" style={{ gap: 24 }}>
              <li className="card">
                <h3>New Shopify Plus builds</h3>
                <p className="mt-4">Design, theme build and the back end together: product structure, Markets, checkout, Functions and integrations planned as one system, so launch day is not the start of the fixing.</p>
              </li>
              <li className="card">
                <h3>Shopify Plus migration</h3>
                <p className="mt-4">Moving to Plus from Magento and Adobe Commerce, WooCommerce, Salesforce Commerce Cloud or BigCommerce. Data in test runs, custom logic rebuilt properly, and a full redirect map to protect your Google rankings.</p>
              </li>
              <li className="card">
                <h3>Shopify Plus B2B</h3>
                <p className="mt-4">Trade accounts moved off tag-based workarounds and onto native companies, catalogues and price lists, with payment terms and ERP sync, so wholesale buyers can order without emailing your sales team.</p>
              </li>
              <li className="card">
                <h3>Checkout extensions</h3>
                <p className="mt-4">Custom checkout fields, content, upsells and B2B purchase order numbers, built with Shopify’s checkout extensions so they keep working when Shopify updates the checkout.</p>
              </li>
              <li className="card">
                <h3>Shopify Functions</h3>
                <p className="mt-4">Custom discount, delivery, payment and basket rules written as Shopify Functions. If your old Scripts stopped working when Shopify switched them off, this is where we rebuild them.</p>
              </li>
              <li className="card">
                <h3>Multi-store and international</h3>
                <p className="mt-4">Shopify Markets for GBP, EUR and other currencies, expansion stores where regions differ, and duties and VAT settings checked against how you actually ship.</p>
              </li>
              <li className="card">
                <h3>ERP and 3PL integration</h3>
                <p className="mt-4">Orders, stock, prices and customer accounts flowing between Shopify Plus and NetSuite, Business Central, Sage, Brightpearl, Linnworks or your warehouse partner, with alerts when a sync fails.</p>
              </li>
              <li className="card">
                <h3>Shopify Plus support and monthly development</h3>
                <p className="mt-4">A monthly retainer from the same engineers: fixes, improvements, new extensions, peak-trading preparation and integration monitoring, with a written log of every change. Plus <a href="/uk/shopify-seo">Shopify SEO</a> when you need it. See <a href="/uk/shopify-maintenance-services">Shopify maintenance services in the UK</a>.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* ═══ 7. CHECKOUT + FUNCTIONS EXPLAINED ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">Checkout extensibility and Shopify Functions</span>
                <h2>Checkout and Shopify Functions, explained simply</h2>
                <div className="stack mt-6">
                  <p>
                    Think of your checkout as a building Shopify owns and maintains. In the past, Plus brands were
                    allowed to knock through the walls: they edited the checkout code directly and ran little
                    programs called Shopify Scripts to change discounts, shipping and payments. It worked, until
                    Shopify renovated and the knocked-through walls fell down.
                  </p>
                  <p>
                    Checkout extensibility is the new rule. You no longer edit the building. You add approved
                    fittings in marked spots: a field here, a message there, an upsell block after the delivery
                    step. Because Shopify knows where every fitting is, it can update the checkout without breaking
                    yours.
                  </p>
                  <p>
                    Shopify Functions replace the old Scripts. A Function is a small piece of custom code that runs
                    inside Shopify whenever a basket is priced, shipped or paid for. Shopify’s own
                    help centre says that{' '}
                    <a href={SRC_SCRIPTS} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>as of 30 June 2026 Scripts are deprecated</a>{' '}
                    and any still published have been switched off. If a promotion or shipping rule quietly stopped
                    working over the summer, that is probably why.
                  </p>
                </div>
              </div>
              <div className="card">
                <span className="eyebrow">What Functions and extensions usually do</span>
                <ul className="scope-list yes-list mt-4">
                  <li><b>Tiered and bundle discounts.</b> Buy three, get the fourth at a lower price, or trade-only discounts by company.</li>
                  <li><b>Delivery rules.</b> Hide next-day delivery for oversized items, or rename options to match your courier.</li>
                  <li><b>Payment rules.</b> Offer payment on account only to approved trade buyers.</li>
                  <li><b>Basket validation.</b> Block checkout below a trade minimum or above a stock limit.</li>
                  <li><b>Order routing.</b> Send orders to the right warehouse or store location.</li>
                  <li><b>Checkout fields.</b> Purchase order numbers, gift messages, delivery notes.</li>
                  <li><b>Post-purchase content.</b> Tracking, reorder prompts and surveys on the thank you page.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 8. UPGRADE + MIGRATION (summary; full detail on /uk/shopify-migration) ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 800 }}>
              <span className="eyebrow">Shopify to Shopify Plus</span>
              <h2>Shopify to Shopify Plus upgrades and Shopify Plus migration in the UK</h2>
              <p className="lead mt-4">
                Moving from Shopify to Shopify Plus is a plan change, not a migration. Your products, customers,
                orders and theme stay where they are; you sign Shopify’s Plus agreement and the features switch on.
                Nothing you upgraded for is built automatically, so plan the checkout extensions, Functions, B2B
                catalogues or expansion stores before you sign.
              </p>
              <ul className="scope-list num-list mt-6">
                <li><b>Upgrading from standard Shopify.</b> Nothing moves. The work is building the Plus features you pay for in the first 90 days.</li>
                <li><b>Magento to Shopify Plus migration.</b> From Magento or Adobe Commerce: customer groups, tier prices and custom modules mapped to B2B catalogues and Functions, with a full redirect map.</li>
                <li><b>From WooCommerce, BigCommerce or Salesforce Commerce Cloud.</b> Plugins or custom code replaced with native features, and integrations rewired and tested.</li>
              </ul>
              <p className="mt-6">
                Our <a href="/uk/shopify-migration">Shopify migration page for UK stores</a> covers the full
                step-by-step method, data and redirect planning, and published UK migration price ranges.
                If you are on Magento and not yet sure about leaving, our <a href="/uk/magento">UK Magento agency</a> page
                explains how we decide between staying and moving. For a custom front end on Plus, see{' '}
                <a href="/uk/headless-shopify-development">headless Shopify development in the UK</a>. If you are
                staying on your current plan and want a new design, see our <a href="/uk/ecommerce-redesign">UK ecommerce redesign</a> page.
              </p>
            </div>
          </div>
        </section>

        <MidPageCTA
          headline={'Not sure whether Shopify Plus is worth it for you?'}
          sub={'Tell us what is straining: trade orders, checkout rules, several regions, or a platform you want to leave. We will give you a free Shopify Plus review with a straight answer on whether Plus, standard Shopify or something else fits, and what the work involves.'}
          label={'Get my free Shopify Plus review'}
        />

        {/* ═══ 9. B2B (summary; full detail on /uk/shopify-plus-b2b) ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 800 }}>
              <span className="eyebrow">Shopify Plus B2B</span>
              <h2>Shopify Plus B2B: what Plus adds for trade selling</h2>
              <div className="stack mt-6">
                <p>
                  Shopify B2B is no longer Plus-only. Shopify’s{' '}
                  <a href={SRC_B2B_PLANS} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>B2B plan table</a>{' '}
                  (read 30 November 2026) shows company accounts, net terms and up to 3 catalogue assignments per
                  B2B market on Basic, Grow and Advanced. Plus adds unlimited catalogues, catalogues tied to one
                  company or location, and deposits and partial payments for larger trade orders.
                </p>
                <p>
                  As a Shopify Plus B2B agency, we connect those catalogues to the ERP that owns your trade prices.
                  The full plan table, UK net terms and VAT set-up, and how that ERP link works
                  are on our <a href="/uk/shopify-plus-b2b">Shopify Plus B2B page for UK wholesalers</a>. For B2B on
                  other platforms, see <a href="/uk/b2b-ecommerce">UK B2B ecommerce</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 10. INTERNATIONAL + VAT ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">Shopify Plus international</span>
                <h2>Selling in GBP and EUR: Shopify Markets, expansion stores and VAT</h2>
                <div className="stack mt-6">
                  <p>
                    Most UK brands going international should start with Shopify Markets. One store shows prices in
                    pounds, euros and other currencies, with local language, domain and duty settings per market.
                    It is less work to run than several stores, because there is one catalogue and one stock pool.
                  </p>
                  <p>
                    Plus expansion stores make sense when markets differ in substance: a separate catalogue for the EU, a
                    different brand, local stock from an EU warehouse, or a team that runs its own region. Each
                    expansion store has its own theme and apps, so it adds upkeep. We recommend the smallest set-up
                    that does the job.
                  </p>
                  <p>
                    Tax is where international plans go wrong. Since Brexit, a UK store selling to EU consumers has
                    to decide how import VAT is handled. For low-value goods, the EU Import One Stop Shop (IOSS) lets
                    VAT be collected at checkout and reported in one return, so the customer is not hit with charges
                    at the door. GOV.UK says businesses in{' '}
                    <a href={SRC_IOSS} target="_blank" rel="noopener noreferrer nofollow" style={{ textDecoration: 'underline' }}>Great Britain must ask an intermediary to register</a>{' '}
                    for IOSS on their behalf. Northern Ireland has its own rules too.
                  </p>
                  <p>
                    We are engineers, not tax advisers, so your accountant makes the tax decisions. We make sure
                    the store shows the right prices, collects the right VAT and duties, and passes clean data to
                    your accounts.
                  </p>
                </div>
              </div>
              <div className="card card-top-orange">
                <span className="eyebrow">Markets or expansion store?</span>
                <div className="scorecard-row"><div><div className="scorecard-metric">Same products, different currency</div><div className="scorecard-note">UK, Ireland, EU</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>Markets</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">Different catalogue per region</div><div className="scorecard-note">range, stock or pricing differ</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>Expansion</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">A second brand</div><div className="scorecard-note">own design and apps</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>Expansion</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">Wholesale alongside retail</div><div className="scorecard-note">shared stock and products</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>Native B2B</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">Separate trade portal</div><div className="scorecard-note">different look, trade only</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>Expansion</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 11. INTEGRATIONS + IMAGE ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">Shopify Plus integrations</span>
                <h2>Connecting Shopify Plus to your ERP, warehouse and back office</h2>
                <div className="stack mt-6">
                  <p>
                    A Shopify Plus store is rarely the only system that matters. Orders need to reach the
                    warehouse, stock needs to come back, invoices need to land in the accounts, and trade prices
                    need to match the ERP. When those links are weak, someone on your team fills the gap by hand,
                    and that is where late deliveries and wrong prices start.
                  </p>
                  <p>
                    We build integrations to handle failure properly: retries when a system is busy, alerts when a
                    sync stops, and a clear log of what moved. That is the difference between an integration you
                    trust and one your team double-checks every morning. Our page on{' '}
                    <a href="/uk/ecommerce-erp-integration">ecommerce ERP integration for UK businesses</a> covers
                    the ERP side in more depth.
                  </p>
                </div>
                <div className="card mt-8" style={{ padding: 8 }}>
                  <img src="/images/uk/shopify-plus/shopify-plus-packing.webp" width={1200} height={800} loading="lazy" decoding="async" alt="A bright UK packing station with parcels, mailers and a laptop showing an order list while an order is packed" style={{ width: '100%', height: 'auto', borderRadius: 12, display: 'block' }} />
                </div>
              </div>

              <div className="card">
                <span className="eyebrow">Where Shopify Plus plugs in</span>
                <p className="mt-2" style={{ fontSize: 14 }}>
                  The systems UK brands most often run alongside Shopify Plus. If a system has an API, an
                  integration is normally possible. We confirm your exact stack during the review.
                </p>
                <div className="mt-6">
                  <p style={{ fontFamily: 'var(--fm)', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: '#B23E13', marginBottom: 4 }}>Finance and ERP</p>
                  <ul className="int-group">
                    <li><b>NetSuite.</b> Orders, stock, pricing and trade accounts in one ERP.</li>
                    <li><b>Microsoft Dynamics 365 Business Central.</b> Stock and trade prices kept in step with the store.</li>
                    <li><b>Sage and Xero.</b> Orders, refunds, fees and payouts reconciled without re-typing. See <a href="/uk/shopify-xero-integration">Shopify Xero integration for UK stores</a>.</li>
                  </ul>
                </div>
                <div className="mt-6">
                  <p style={{ fontFamily: 'var(--fm)', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: '#B23E13', marginBottom: 4 }}>Orders, stock and fulfilment</p>
                  <ul className="int-group">
                    <li><b>Brightpearl and Linnworks.</b> Stock and order routing across Shopify and marketplaces.</li>
                    <li><b>Your 3PL.</b> A 3PL is a third-party logistics company that stores and ships your stock. We connect its warehouse system so orders flow out and tracking flows back.</li>
                    <li><b>A PIM.</b> One central place for product information, feeding clean data to every store and market.</li>
                  </ul>
                </div>
                <div className="mt-6">
                  <p style={{ fontFamily: 'var(--fm)', fontSize: 10, letterSpacing: '.12em', textTransform: 'uppercase', color: '#B23E13', marginBottom: 4 }}>Customers and marketing</p>
                  <ul className="int-group">
                    <li><b>Klaviyo.</b> Browsing, basket and order events for email and SMS flows.</li>
                    <li><b>Gorgias.</b> Customer service with order data beside every ticket.</li>
                    <li><b>AI agents.</b> Custom <a href="/uk/ai-agents">AI agents</a> that answer order questions from live Shopify data, built for you and owned by you. See{' '}
                      <a href="/uk/shopify-ai-agents">Shopify AI agents for UK stores</a>.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 12. AGENCY TYPES COMPARISON ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 780 }}>
              <span className="eyebrow">Choosing who builds it</span>
              <h2>Shopify Plus Partner agency vs freelancer vs engineering team vs in-house</h2>
              <p className="lead mt-4">
                There is no single right answer. Each option suits a different brand. Here is how they compare on
                the things that matter after launch, not just before it.
              </p>
            </div>
            <div className="card mt-8" style={{ padding: 0, overflow: 'hidden' }}>
              <table className="cmp-table">
                <thead>
                  <tr>
                    <th>What you care about</th>
                    <th>Large Plus Partner agency</th>
                    <th>Freelance developer</th>
                    <th className="fj">Engineering-led agency (us)</th>
                    <th>In-house team</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="feat">Best for</td><td>Big brand-led rebuilds with marketing attached</td><td>Small, clearly defined jobs</td><td className="fj">Plus builds and migrations heavy on B2B, checkout and integrations</td><td>Brands with constant, daily development needs</td></tr>
                  <tr><td className="feat">Who does the work</td><td><span className="partial">Varies by project and stage</span></td><td><span className="yes">The person you hired</span></td><td className="fj"><span className="yes">The same senior engineers throughout</span></td><td><span className="yes">Your own staff</span></td></tr>
                  <tr><td className="feat">Cover for holidays and peaks</td><td><span className="yes">Large team</span></td><td><span className="no">One person</span></td><td className="fj"><span className="yes">More than one engineer knows your store</span></td><td><span className="partial">Depends on team size</span></td></tr>
                  <tr><td className="feat">Platform advice</td><td><span className="partial">Often Shopify-only</span></td><td><span className="partial">Depends on the person</span></td><td className="fj"><span className="yes">We also build on Magento, so no reason to push Plus</span></td><td><span className="partial">Tied to what the team knows</span></td></tr>
                  <tr><td className="feat">ERP and 3PL integration depth</td><td><span className="partial">Often via partners</span></td><td><span className="partial">Varies</span></td><td className="fj"><span className="yes">Built and supported by us</span></td><td><span className="partial">Varies</span></td></tr>
                  <tr><td className="feat">After launch</td><td><span className="partial">Support tier or handover</span></td><td><span className="partial">If they are free</span></td><td className="fj"><span className="yes">Monthly support from the same team</span></td><td><span className="yes">Always there</span></td></tr>
                </tbody>
              </table>
            </div>
            <div className="stack mt-8" style={{ maxWidth: 820 }}>
              <p>
                A word on the Shopify Plus Partner badge. Shopify runs a partner programme, and agencies that meet
                its criteria can show partner tiers. FactoryJet is a registered Shopify Partner; we do not hold a
                Shopify Plus Partner tier. A tier is a useful signal. It is not a requirement: any
                competent developer can work on a Plus store once you grant them access. What makes a Shopify Plus expert is the B2B, checkout
                and integration work they have shipped. If your procurement needs a badged partner, Shopify’s
                directory lists Shopify Plus partners, and several agencies below describe themselves as one.
              </p>
              <p>
                If you are not sure yet what you need, an independent view helps before you commit to any agency.
                Our <a href="/uk/ecommerce-consultant">UK ecommerce consultant</a> service is built for exactly
                that. For the wider build picture, see our <a href="/uk/ecommerce-development">UK ecommerce development</a> work.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 13. WHO WE WORK WITH ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 740 }}>
              <span className="eyebrow">Who we work with</span>
              <h2>The UK brands Shopify Plus fits best</h2>
              <p className="lead mt-4">
                FactoryJet has worked in commerce since 2014 and served 500+ businesses, from direct-to-consumer
                brands to B2B sellers. Three kinds of UK brand make up
                most of our Shopify Plus conversations.
              </p>
            </div>
            <ul className="col-3 mt-12">
              <li className="svc-card">
                <h3>Growing DTC brands</h3>
                <p className="mt-4">Direct-to-consumer brands with big product drops, Black Friday peaks, subscription or bundle offers, and checkout or discount rules that standard Shopify cannot express.</p>
              </li>
              <li className="svc-card">
                <h3>Shopify Plus for manufacturers and wholesalers</h3>
                <p className="mt-4">Manufacturers, makers and wholesalers with trade buyers ordering by email or spreadsheet, who want both on one platform with native B2B and a proper ERP link.</p>
              </li>
              <li className="svc-card">
                <h3>Brands leaving an older platform</h3>
                <p className="mt-4">Merchants on Magento, Adobe Commerce, WooCommerce or Salesforce Commerce Cloud who want less platform upkeep, without losing the rules and integrations they depend on.</p>
              </li>
            </ul>
          </div>
        </section>

        {/* ═══ 14. LONDON + UK DEMAND ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <span className="eyebrow">Shopify Plus agency London and UK-wide</span>
            <h2 style={{ maxWidth: 780 }}>Looking for a Shopify Plus agency in London? We work across the UK</h2>
            <div className="mt-8" style={{ maxWidth: 780 }}>
              <div>
                <div className="stack">
                  <p>
                    A lot of UK ecommerce is run from London, so &quot;Shopify Plus agency London&quot; is a common
                    search. Builds, migrations, Functions and integrations happen in code and on staging stores, with
                    a shared ticket board you can read at any time.
                  </p>
                  <p>
                    So we work with brands in London, the South East, Manchester, Birmingham, Leeds, Scotland and
                    everywhere between, with the same senior Shopify Plus developers on every account. What matters
                    most is whether the person answering your ticket has seen your code before.
                  </p>
                </div>
                <div className="flex-wrap mt-6">
                  <a className="city-pill" href="/uk/london">London</a>
                  <a className="city-pill" href="/uk/manchester">Manchester</a>
                  <a className="city-pill" href="/uk/birmingham">Birmingham</a>
                  <a className="city-pill" href="/uk/leeds">Leeds</a>
                  <a className="city-pill" href="/uk/shopify-development">Shopify development</a>
                  <a className="city-pill" href="/uk/b2b-ecommerce">B2B ecommerce</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 15. COMPETITOR LISTICLE (self-disclosure, ItemList) ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 760 }}>
              <span className="eyebrow">The honest comparison</span>
              <h2>UK Shopify Plus agencies worth knowing</h2>
              <p className="lead mt-4">
                We would rather you compared than guessed. These Shopify Plus agencies show up again and again in
                UK searches, with FactoryJet first. Several hold Shopify partner tiers and run large marketing teams. Talk
                to a few and pick the fit. For a longer list, read{' '}
                <a href="/blog/best-shopify-plus-agencies-uk-2026">Shopify Plus agencies for UK brands, compared by buyer type</a>,
                and for build prices in pounds see{' '}
                <a href="/blog/ecommerce-website-cost-uk-2026">Shopify Plus cost in the UK</a>.
              </p>
            </div>
            <ul className="stack mt-10" style={{ maxWidth: 900 }}>
              {PLUS_AGENCIES.map((a, i) => (
                <li key={a.name} className="card" style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                  <span style={{ fontFamily: 'var(--fm)', fontWeight: 700, fontSize: 15, color: 'var(--orange)', minWidth: 30 }}>{i + 1}</span>
                  <div>
                    <h3 style={{ fontSize: 18 }}>{a.name}{a.name === 'FactoryJet' && <span style={{ fontFamily: 'var(--fm)', fontSize: 10, background: '#B23E13', color: '#fff', borderRadius: 999, padding: '2px 8px', marginLeft: 8, verticalAlign: 'middle' }}>That is us</span>}</h3>
                    <p className="mt-2" style={{ marginTop: 6 }}>{a.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p style={{ fontFamily: 'var(--fm)', fontSize: 11, color: 'var(--n400)', marginTop: 14 }}>
              Agencies named from live UK search results for Shopify Plus agency terms, September 2026. Notes and partner tiers are as each company describes itself on its own website. Listing is not endorsement.
            </p>
          </div>
        </section>

        {/* ═══ 16. ENGAGEMENT SHAPES (qualitative, no pricing) ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">Scope, not packages</span>
                <h2>How a Shopify Plus engagement with us is shaped</h2>
                <div className="stack mt-6">
                  <p>
                    Two brands on the same Shopify Plus plan can need completely different amounts of work. One
                    needs a checkout extension and a few Functions. The other is leaving Salesforce Commerce Cloud
                    with an ERP, a 3PL and four regions. So we do not sell fixed Shopify Plus packages. We look
                    first, then quote a fixed price per stage.
                  </p>
                </div>

                <h3 className="mt-8">The shapes our Shopify Plus work takes</h3>
                <ul className="scope-list num-list mt-4">
                  <li><b>Shopify Plus review.</b> A short, free look at your store or platform and your plans, ending in a straight answer on whether Plus is worth it and what the work involves.</li>
                  <li><b>Plus readiness or store audit.</b> A deeper written audit of theme, apps, checkout, old Scripts, integrations and data, with a ranked list of what to fix or build.</li>
                  <li><b>Build or migration project.</b> A defined project delivered in stages (discovery, build, migration, launch), so you always know what the next stage covers before it starts.</li>
                  <li><b>B2B or checkout project.</b> A focused build of native B2B, checkout extensions or Shopify Functions on an existing Plus store.</li>
                  <li><b>Monthly support retainer.</b> Ongoing Shopify Plus support from the same engineers, with an agreed monthly allowance of time.</li>
                </ul>

                <div className="mt-8">
                  <ModalCTAButton label="Get my free Shopify Plus review" region="uk" modalVariant="default" btnVariant="primary-light" />
                </div>
              </div>
              <div className="card card-top-orange">
                <span className="eyebrow">What moves the scope</span>
                <div className="scorecard-row"><div className="scorecard-metric">Custom design versus a refined theme</div><div className="scorecard-val" style={{ fontSize: 14 }}>Design</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Data and logic coming across</div><div className="scorecard-val" style={{ fontSize: 14 }}>Migration</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Systems connected to the store</div><div className="scorecard-val" style={{ fontSize: 14 }}>Reach</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">B2B, stores and markets</div><div className="scorecard-val" style={{ fontSize: 14 }}>Breadth</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Checkout and Functions work</div><div className="scorecard-val" style={{ fontSize: 14 }}>Depth</div></div>
                <div className="scorecard-row"><div className="scorecard-metric">Free review before you commit</div><div className="scorecard-val" style={{ color: 'var(--green)', fontSize: 14 }}>Always</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 17. FAQ (canonical Linear Minimal) ═══ */}
        <section className="sec-lg" id="faq">
          <div className="wrap">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">FAQ</span>
              <h2>Shopify Plus questions UK brands actually ask</h2>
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
                    <ul className="faq-list">{FAQ_ITEMS.filter((f) => f.category === c.key).map((f) => (
                      <li key={f.question}><details className="faq-item">
                        <summary>
                          <span className="q-text">{f.question}</span>
                          <span className="chevron">
                            <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          </span>
                        </summary>
                        <div className="faq-ans"><p>{f.answerContent ?? f.answer}</p></div>
                      </details></li>
                    ))}</ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 18. FINAL CTA ═══ */}
        <section className="dark-sec">
          <div className="wrap" style={{ textAlign: 'center', maxWidth: 640 }}>
            <span className="eyebrow">Ready when you are</span>
            <h2>Find out whether Shopify Plus is worth it for your brand</h2>
            <p className="mt-4">
              Send your name and work email. The founder replies within one business day to arrange a free Shopify Plus
              review: whether Plus fits, what the build or migration involves, and what to do first. No spam, no
              obligation.
            </p>
            <div className="mt-8" style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <ModalCTAButton label="Get my free Shopify Plus review" region="uk" modalVariant="default" btnVariant="primary-light" />
              <a className="btn btn-outline" href="/contact" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>Contact FactoryJet</a>
            </div>
          </div>
        </section>

      </main>
        <Footer />
      </div>
    </>
  );
}
