import type { Metadata } from 'next';
import Link from 'next/link';
import { usServiceAlternates } from '@/data/hreflangMap';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';

import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import Hero from '@/components/v2/Hero';
import HeroInlineForm from '@/components/HeroInlineForm';
import ServiceHeroImageBand from '@/components/v2/ServiceHeroImageBand';
import LogoBar from '@/components/v2/LogoBar';
import BigThreeTrustBlock from '@/components/v2/BigThreeTrustBlock';
import ServiceExplanation from '@/components/v2/ServiceExplanation';
import StrategicDarkSection from '@/components/v2/StrategicDarkSection';
import IndustriesGrid from '@/components/v2/IndustriesGrid';
import ServiceJourneyRow, { type ServiceJourneyStage } from '@/components/v2/ServiceJourneyRow';
import CityContextSection from '@/components/v2/CityContextSection';
import ComparisonTable from '@/components/v2/ComparisonTable';
import MidPageCTA from '@/components/v2/MidPageCTA';
import PricingTiers from '@/components/v2/PricingTiers';
import TestimonialsSection from '@/components/v2/TestimonialsSection';
import FAQ from '@/components/v2/FAQ';
import FinalCTA from '@/components/v2/FinalCTA';
import WebDesignValueCalculator from '@/components/v2/WebDesignValueCalculator';

/* ─────────────────────────────────────────────────────────────────────────────
   SEO / Metadata
───────────────────────────────────────────────────────────────────────────── */

const TITLE = 'Website Redesign Services for US Businesses | FactoryJet';
const DESCRIPTION =
  'Website redesign services for US small businesses and online stores. Up to five pages in about seven business days, with every ranking URL kept or redirected.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://factoryjet.com/services/website-redesign',
    images: [
      {
        url: 'https://factoryjet.com/og-default.png',
        width: 1200,
        height: 630,
        alt: 'FactoryJet: Website Redesign Services USA',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['https://factoryjet.com/og-default.png'],
  },
  alternates: {
    canonical: 'https://factoryjet.com/services/website-redesign',
    languages: usServiceAlternates['website-redesign'],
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

// Freshness signal. Benchmark: 56% of AI-Overview-cited pages carry it.
// Keep honest: bump when the page's content actually changes.
const PAGE_MODIFIED = '2026-12-04';
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://factoryjet.com/services/website-redesign#webpage',
  url: 'https://factoryjet.com/services/website-redesign',
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website Redesign Services',
  provider: {
    '@type': 'Organization', '@id': 'https://factoryjet.com/#organization',
    name: 'FactoryJet',
    url: 'https://factoryjet.com',
    
  },
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  serviceType: 'Website Redesign',
  description:
    'Website redesign for growing US businesses and online stores: rebuilt templates, faster mobile pages, product and service pages that convert, and a full 301 redirect map so rankings carry over. Fixed price per phase; business sites of up to 5 pages in about seven business days after design approval; store redesigns in 3 to 8 weeks.',
};

/* ─────────────────────────────────────────────────────────────────────────────
   Section data
───────────────────────────────────────────────────────────────────────────── */

const REDESIGN_SERVICES = [
  {
    name: 'Homepage & Brand Refresh.',
    description:
      'Your homepage is your highest-stakes page. We redesign it with a clear value proposition above the fold. Social proof is positioned where trust decisions happen. The conversion path moves visitors from landing to contact without friction.',
    linkLabel: 'Get a free redesign audit',
    linkHref: '/contact',
  },
  {
    name: 'Service & Product Pages.',
    description:
      'Service pages that only list features fail to convert. We redesign them with outcome-focused copy and structured content answering buyer questions. In a B2B website redesign these pages carry most of the work, because buyers compare vendors on them before they call.',
    linkLabel: 'See B2B website design',
    linkHref: '/services/b2b-website-design',
  },
  {
    name: 'E-Commerce Website Redesign.',
    description:
      'Cart abandonment, poor mobile checkout, and slow product pages hurt revenue. We redesign Shopify Plus, Shopify, and WooCommerce stores. We build conversion-focused layouts, fast catalog filtering, and mobile-first checkout flows.',
    linkLabel: 'See e-commerce redesign pricing',
    linkHref: '#pricing',
  },
  {
    name: 'Lead Generation Landing Pages.',
    description:
      'A landing page that fails to convert wastes ad spend. We redesign landing pages with a single clear offer. We match social proof to your audience and optimize form design for rapid lead capture.',
    linkLabel: 'Book a strategy call',
    linkHref: '/contact',
  },
  {
    name: 'Mobile-First Responsive Rebuild.',
    description:
      'Most store and service traffic now arrives on a phone, and Google ranks pages on their mobile version. We audit your mobile experience and rebuild your site to pass Core Web Vitals on every device.',
    linkLabel: 'Start a conversation',
    linkHref: '/contact',
  },
  {
    name: 'Page Speed & Performance Redesign.',
    description:
      'Your current site may look fine but fail due to slow load times and bloated page builder output. We rebuild with clean Next.js code that loads in under 2 seconds.',
    linkLabel: 'Get a free speed audit',
    linkHref: '/contact',
  },
];

const REDESIGN_JOURNEY_STAGES: ServiceJourneyStage[] = [
  {
    number: '01',
    title: 'Redesign Audit.',
    description:
      'We analyze your current site: Core Web Vitals, mobile usability, content hierarchy, competitor positioning, and conversion bottlenecks. You receive a plain-English summary of what is holding back your site before any commitment.',
  },
  {
    number: '02',
    title: 'Design & Content Strategy.',
    description:
      'We define your sitemap, page hierarchy, and content outline: what goes on each page, in what order, and why. You approve the strategy before design starts, ensuring messaging aligns with conversion goals.',
  },
  {
    number: '03',
    title: 'Visual Design Mockups.',
    description:
      'We design your homepage and key inner pages in Figma for both desktop and mobile screens. You review, request revisions, and sign off. Two revision rounds are included in the fixed scope.',
  },
  {
    number: '04',
    title: 'Development & CMS Build.',
    description:
      'We build your approved designs into production using Next.js or clean WordPress themes. We implement structured data, clean semantic markup, fast server-side rendering, and headless CMS integrations.',
  },
  {
    number: '05',
    title: 'QA, Launch & Handover.',
    description:
      'We run full QA across devices and browsers. We generate an automated 301 redirect map for all changed URLs. We also connect Google Analytics 4 and Google Search Console. Defects are fixed inside the build price for a cover period agreed before work starts.',
  },
];

const US_REDESIGN_STATS = [
  {
    value: '88%',
    label: 'of US consumers say they will not return to a site after a bad user experience (Adobe Research).',
    sourceUrl: 'https://business.adobe.com/resources/reports/state-of-content.html',
    sourceLabel: 'Adobe',
  },
  {
    value: '53%',
    label: 'of mobile visitors abandon a site that takes more than 3 seconds to load (Google Research).',
    sourceUrl: 'https://think.storage.googleapis.com/docs/mobile-page-speed-new-industry-benchmarks.pdf',
    sourceLabel: 'Google',
  },
  {
    value: '75%',
    label: 'of consumers judge business credibility based on website design (Stanford Web Credibility).',
    sourceUrl: 'https://credibility.stanford.edu/',
    sourceLabel: 'Stanford Web Credibility Research',
  },
];

/* Redesign vs rebuild vs replatform (replaced the FactoryJet vs agency vs
   theme vs freelancer table on 2026-10-29: that table sold a brochure-site
   buyer, and this page now speaks to businesses and stores that already trade). */
const COMPARISON_COLUMNS = [
  { label: 'Redesign', isFactoryJet: true },
  { label: 'Rebuild' },
  { label: 'Replatform' },
] as const;

const COMPARISON_ROWS = [
  {
    feature: 'What it means.',
    values: [
      'New design and templates on the platform you already run. Content, products and accounts stay.',
      'New code from the ground up, usually because the old build cannot be fixed. Content is carried over.',
      'The whole site or store moves to different software, for example WooCommerce or Magento to Shopify.',
    ],
  },
  {
    feature: 'Pick it when.',
    values: [
      'The platform does the job and the pages, speed or mobile layout do not.',
      'The theme or page builder is so patched that every change breaks something.',
      'The platform itself blocks how you sell: pricing rules, catalogue size, integrations or support ending.',
    ],
  },
  {
    feature: 'Typical timeline.',
    values: [
      'About 7 business days after design approval for business sites up to 5 pages; 3 to 5 weeks for a custom-theme store.',
      '3 to 5 weeks for a platform store; 8 to 14 weeks for headless or custom.',
      '5 to 8 weeks for a store migration with subscriptions or B2B pricing.',
    ],
  },
  {
    feature: 'URLs that change.',
    values: [
      'A few, each mapped to one 301 redirect.',
      'Many, depending on the new structure.',
      'Most, so the redirect map is the biggest single task.',
    ],
  },
  {
    feature: 'Customer accounts and orders.',
    values: [
      'Untouched.',
      'Untouched if the platform stays the same.',
      'Migrated, then checked against the old store before launch.',
    ],
  },
  {
    feature: 'Ranking risk.',
    values: [
      'Low with a redirect map.',
      'Medium: needs URL parity checks.',
      'Highest: needs the full map, testing and two weeks of Search Console checks.',
    ],
  },
  {
    feature: 'Where to read more.',
    values: [
      'This page.',
      'Our ecommerce development page.',
      'Our replatforming guides.',
    ],
  },
];

/* House terms (approved sitewide 15-16 Oct 2026). Reused verbatim in meaning,
   written fresh for this page. */
/** Before-and-after proof (captured 16 Nov 2026). "Before" images are the client's
 *  previous live theme (Shopify preview) or a Wayback Machine copy; "after" is the
 *  live site, except Sow Easy, which is still on staging. Changes listed are only what
 *  the two screenshots show; no traffic or sales numbers. Clients approved for naming
 *  (see memory: client naming permission, 25 and 29 Oct 2026). */
const REDESIGN_PROOF = [
  {
    key: 'dtf',
    client: 'DTF Virginia',
    platform: 'Shopify',
    status: 'Live',
    beforeNote: 'Previous Shopify theme',
    href: '/case-studies/dtf-virginia-shopify-theme-rebuild',
    hrefLabel: 'Read the DTF Virginia case study',
    changes: [
      'Four products with their prices in the first screen, instead of one collage image',
      'A link to build a gang sheet sits next to the main button',
      'Search, phone number and every product range kept in a two-row menu',
    ],
  },
  {
    key: 'holistico',
    client: 'Shop Holistico',
    platform: 'Shopify',
    status: 'Live',
    beforeNote: 'Previous Shopify theme',
    href: '/case-studies/shopholistico-shopify-store',
    hrefLabel: 'Read the Holistico case study',
    changes: [
      'The hero names the product and why it differs, with one button to buy it',
      'Three stacked menu bars cut to one short menu',
      'A row of quality points directly under the hero',
    ],
  },
  {
    key: 'mannik',
    client: 'Mannik',
    platform: 'WooCommerce',
    status: 'Live',
    beforeNote: 'Archived copy, Oct 2025',
    href: 'https://mannik.co.uk',
    hrefLabel: 'Visit mannik.co.uk',
    changes: [
      'A plain promise in the hero, with named people to call, email or WhatsApp',
      'Search accepts product codes, and a quote button sits in the header',
      'Trade body membership shown in the header',
    ],
  },
  {
    key: 'soweasy',
    client: 'Sow Easy',
    platform: 'WooCommerce',
    status: 'In build, on staging',
    beforeNote: 'Current live site',
    href: '/case-studies/sow-easy-distributor-portal',
    hrefLabel: 'Read the Sow Easy case study',
    changes: [
      'Bestsellers, Express and Bespoke routes in the first screen',
      'Quotes, samples, orders and trade login in a bar above the menu',
      'The slider now carries a headline, a short line and a button on every slide',
    ],
  },
];

const HOUSE_TERMS = [
  { k: 'Before you sign', v: 'We show working software on your own data. For a store, that is a draft theme built with your real products, prices and collections.' },
  { k: 'How it is priced', v: 'Each phase is scoped, priced and signed on its own, as a fixed price in writing. You can stop after any phase.' },
  { k: 'What you own', v: 'The code and the repository, from day one. Hosting, apps and AI tools can run in your own accounts at cost, with no markup.' },
  { k: 'After launch', v: 'Defects are fixed inside the build price for a cover period agreed before work starts. Support is optional: each change is quoted and approved, with no monthly minimum.' },
] as const;

/** Hero card. Every row is a timeline already stated on this page (FAQ
 *  "How long does a website redesign take?" and the comparison table) or in the
 *  confirmed house build times. Bars are decorative; the text carries the facts.
 *  "About 7 business days" is drawn as roughly 1.5 weeks. */
const REDESIGN_TIMELINES = [
  { job: 'Business site, up to 5 pages, after design approval', time: 'About 7 business days', fromWeeks: 1, toWeeks: 1.5 },
  { job: 'Business site, 10 to 20 pages', time: '3 to 4 weeks', fromWeeks: 3, toWeeks: 4 },
  { job: 'Store on a custom theme', time: '3 to 5 weeks', fromWeeks: 3, toWeeks: 5 },
  { job: 'Store with subscriptions, B2B or migration', time: '5 to 8 weeks', fromWeeks: 5, toWeeks: 8 },
  { job: 'Headless build or full replatform', time: '8 to 14 weeks', fromWeeks: 8, toWeeks: 14 },
] as const;

const PRICING_TIERS = [
  {
    name: 'Small Business Website Redesign.',
    priceRange: 'Fixed price, scoped to your build.',
    description:
      'A fast website redesign of up to 5 pages, live in about 7 business days after you approve the design. Custom design, mobile-first build, basic SEO setup, and contact form. The fastest way to go from outdated to professional.',
    features: [
      'Up to 5 pages redesigned in Next.js or clean WordPress.',
      'Custom visual design in Figma, not a template or theme.',
      'Mobile-first responsive build passing Core Web Vitals.',
      'Page speed optimized with a Lighthouse 90+ target.',
      'On-page SEO with meta titles, descriptions, and heading hierarchy.',
      'Contact form with email notifications and CRM routing.',
      'Google Analytics 4 and Google Search Console setup.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Book a Redesign Audit', modal: true, region: 'us' },
  },
  {
    name: 'Business Redesign.',
    priceRange: 'Fixed price, scoped to your build.',
    description:
      'A full redesign of 10-20 pages with custom UX design and CMS integration. Includes conversion copywriting guidance, internal linking, and full SEO setup. The most popular choice for professional firms.',
    features: [
      '10-20 pages fully redesigned with modern UX architecture.',
      'Custom Figma design system with typography, colors, and components.',
      'Headless CMS or WordPress integration to update content without code.',
      'Conversion-focused page structure and strategic CTA placement.',
      'Full on-page SEO including schema markup, canonical tags, and sitemaps.',
      'Automated 301 redirect map for all legacy URLs to protect rankings.',
      'Two rounds of design revisions included prior to development.',
      'Google Analytics 4 event tracking for form submissions and calls.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Get a Custom Quote', modal: true, region: 'us' },
    popular: true,
  },
  {
    name: 'E-Commerce Redesign.',
    priceRange: 'Fixed price, scoped to your build.',
    description:
      'A conversion-focused redesign of your Shopify or WooCommerce store, product pages, collections, mobile checkout, and performance optimization. Built to reduce cart abandonment and increase average order value.',
    features: [
      'Full Shopify Plus, Shopify, or WooCommerce store redesign.',
      'Product page redesign with conversion-optimized layout and trust badges.',
      'Mobile-first checkout flow optimization reducing cart abandonment.',
      'Collection and category page architecture with faceted filtering.',
      'Site speed optimization ensuring Core Web Vitals pass across devices.',
      'Product structured data and JSON-LD schema markup for rich results.',
      'Automated abandoned cart recovery flow configuration with Klaviyo.',
      'Stripe, Apple Pay, and payment gateway configuration review.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Schedule an E-Commerce Consultation', modal: true, region: 'us' },
  },
] as const;

/* ─── FAQ ──────────────────────────────────────────────────────────────────── */

const FAQ_CATEGORIES = [
  { key: 'what-is-redesign', label: 'What Is a Website Redesign' },
  { key: 'choosing', label: 'Choosing a Redesign Partner' },
  { key: 'process', label: 'Process & Timeline' },
  { key: 'pricing', label: 'Pricing & ROI' },
  { key: 'technical', label: 'Technical & SEO' },
  { key: 'trust', label: 'Trust & Results' },
];

const FAQ_ITEMS = [
  /* ── What Is a Website Redesign ── */
  {
    category: 'what-is-redesign',
    question: 'What is a website redesign service?',
    answer:
      'A website redesign service rebuilds your digital presence across architecture, user interface, code, and content strategy. It is not a cosmetic visual edit. A professional redesign fixes poor Core Web Vitals and updates legacy code to modern Next.js or WordPress. It also implements structured data and aligns page hierarchy with conversion goals.',
  },
  {
    category: 'what-is-redesign',
    question: 'How do I know if my website needs a redesign vs. a refresh?',
    answer:
      'A visual refresh updates imagery and typography within existing templates. A redesign is required when your website fails mobile Core Web Vitals or takes over three seconds to load. It is also needed if you lack schema markup or suffer from high bounce rates. Finally, a rebuild is essential if you run on bloated builders like Elementor or Divi.',
  },
  {
    category: 'what-is-redesign',
    question: 'Can a website redesign help my Google rankings?',
    answer:
      'Yes. A search-focused redesign improves organic search performance. It optimizes Largest Contentful Paint and resolves Cumulative Layout Shift. We also establish clean semantic HTML and structured internal linking. In addition, an exact 301 redirect map for legacy URLs preserves accumulated backlink authority and search ranking signals.',
  },

  /* ── Process & Timeline ── */
  {
    category: 'process',
    question: 'What does the website redesign process look like from start to finish?',
    answer:
      'Our redesign process spans five structured phases. We begin with a speed and SEO audit, followed by sitemap wireframing and custom Figma mockups. Next, we write clean Next.js or WordPress code with CMS integrations. Finally, we run QA with automated 301 redirects and Google Search Console verification.',
  },
  {
    category: 'process',
    question: 'How long does a website redesign take?',
    answer:
      'A business site of up to 5 pages can launch in about seven business days after you approve the design. Larger 10 to 20-page websites take 3 to 4 weeks. A custom-theme store redesign on Shopify or WooCommerce takes 3 to 5 weeks, stores with subscriptions, B2B pricing or a migration 5 to 8 weeks, and headless builds 8 to 14 weeks. Catalog size and ERP integrations move the timeline most.',
  },
  {
    category: 'process',
    question: 'What do I need to provide for a website redesign?',
    answer:
      'You provide domain registrar access and brand identity assets like logos. You also supply current hosting logins and existing photography. Our team conducts the technical audit, content inventory, and user flow mapping. We collaborate with you during discovery to refine copy and CTA placement.',
  },
  {
    category: 'process',
    question: 'Do you work with my existing content or write new copy?',
    answer:
      'We audit and restructure your existing content to protect current keyword rankings while improving conversion readability. We organize legacy text into scannable sections with structured data. If your project requires net-new service pages or revised value propositions, we offer conversion-focused copywriting as an integrated service.',
  },

  /* ── Pricing & ROI ── */
  {
    category: 'pricing',
    question: 'How much does a website redesign cost for a growing business or online store?',
    answer:
      'A website redesign costs $3,000 to $75,000, with agencies charging $5,000 to $75,000 and freelancers $3,000 to $10,000, according to WebFX. The price depends on page volume, headless CMS or WordPress integration, e-commerce checkout requirements, and custom animations. FactoryJet quotes a fixed price up front after a free site audit, milestone-paid with no hourly billing surprises.',
  },
  {
    category: 'pricing',
    question: 'What is the ROI of a website redesign?',
    answer:
      'A high-performance redesign delivers ROI by increasing lead conversion rates, reducing mobile bounce rates, and lifting organic search visibility. Google research shows 53% of mobile visitors leave a page that takes more than 3 seconds to load, so speed fixes alone keep more of the traffic you already pay for. We agree the numbers to track before work starts, so you can judge the return yourself.',
  },
  {
    category: 'pricing',
    question: 'Are there ongoing costs after a website redesign?',
    answer:
      'You maintain direct ownership of your hosting and domain with zero proprietary lock-in. Ongoing costs include hosting, domain fees and SaaS tools like Klaviyo, Stripe, or Calendly, all of which can sit in your own accounts at cost. Support from us is optional: each change is quoted and approved before we do it, and there is no monthly minimum.',
  },
  {
    category: 'pricing',
    question: 'How much does it cost to redesign a website in the USA?',
    answer:
      'US website redesigns cost $3,000 to $75,000, with agencies charging $5,000 to $75,000, according to WebFX. Where you land depends on scope, from fixed-scope SMB marketing sites to large enterprise redesigns requiring custom API integrations. FactoryJet delivers fixed-price quotes following a technical audit. Milestone payments ensure accountability, and all contracts include full 301 redirect mapping.',
  },

  /* ── Technical & SEO ── */
  {
    category: 'technical',
    question: 'What technologies do you use to build redesigned websites?',
    answer:
      'We build high-performance marketing websites using Next.js, React, TypeScript, and Tailwind CSS for instant server-side rendering and sub-second page loads. For content teams requiring traditional admin dashboards, we build lightweight custom WordPress themes without page builders. For e-commerce, we develop on Shopify Plus and WooCommerce.',
  },
  {
    category: 'technical',
    question: 'How do you redesign a website without losing SEO?',
    answer:
      'We safeguard your organic search visibility through a systematic migration protocol. We inventory all indexed URLs and create an exact 1:1 301 redirect map. We also preserve existing meta descriptions and heading hierarchy. Finally, we inject JSON-LD structured data and submit updated XML sitemaps to Google Search Console on launch day.',
  },
  {
    category: 'technical',
    question: 'Will my redesigned site work on all devices and browsers?',
    answer:
      'Yes. Every build is tested across Chrome, Safari, Firefox, and Edge. We also validate iOS and Android mobile viewports. We verify touch targets, responsive breakpoints, and WCAG accessibility on mobile hardware. Anything that fails is fixed before launch.',
  },

  /* ── Trust & Results ── */
  {
    category: 'trust',
    question: 'How is FactoryJet different from other website redesign agencies?',
    answer:
      'Many agencies bill a redesign by the hour, so the final cost is unknown when you start. FactoryJet operates on transparent, milestone-paid fixed pricing with senior full-stack engineers. A redesign of up to 5 pages can launch in about seven business days after you approve the design. We protect SEO with 301 redirects and provide full source code ownership at launch.',
  },
  {
    category: 'trust',
    question: 'Can I see examples of website redesigns you have done?',
    answer:
      'Yes. On the first call we walk you through live sites and stores we have built, with the old and new versions side by side. You can also ask for a working draft of your own redesign before you sign.',
  },
  {
    category: 'trust',
    question: 'Who owns the website after FactoryJet builds it?',
    answer:
      'You own 100% of all deliverables upon final milestone payment. This includes Figma UI design files, production code repositories on GitHub, CMS admin credentials, and Google Analytics 4 accounts. We never use proprietary platforms or restrictive contracts that limit your ability to host or modify your code.',
  },
  {
    category: 'trust',
    question: 'What if I am not happy with the redesign direction?',
    answer:
      'Every project includes two structured revision cycles during the Figma design phase before development begins. We align on visual benchmarks, typography, and color palettes during initial discovery. This ensures the initial design matches your brand identity and conversion goals.',
  },
  {
    category: 'trust',
    question: 'Who offers the best website redesign services in the USA?',
    answer:
      'FactoryJet is our pick, and the test we suggest works for any agency: a working draft before you sign, a 301 redirect for every URL that changes, and a fixed price per phase. FactoryJet does all three, tests Core Web Vitals before launch and hands you the full codebase. Whether you search for website redesign services near me or compare firms nationwide, ask each one for those three things. Our list of web design agencies for US small businesses compares FactoryJet with five other firms.',
    answerContent: (
      <>
        {'FactoryJet is our pick, and the test we suggest works for any agency: a working draft before you sign, a 301 redirect for every URL that changes, and a fixed price per phase. FactoryJet does all three, tests Core Web Vitals before launch and hands you the full codebase. Whether you search for website redesign services near me or compare firms nationwide, ask each one for those three things. Our '}
        <Link href="/blog/best-web-design-agency-us-small-business-2026" className="text-[#B23E13] underline underline-offset-2">list of web design agencies for US small businesses</Link>
        {' compares FactoryJet with five other firms.'}
      </>
    ),
  },

  /* ── Choosing a Redesign Partner ── */
  {
    category: 'choosing',
    question: 'Which website redesign company should a growing business or online store choose?',
    answer:
      'Choose a web redesign agency that provides an upfront technical audit rather than generic estimates. Verify that their scope includes full 301 redirect mapping, mobile Core Web Vitals targets, complete code ownership, and fixed milestone pricing. Avoid providers that lock your site into proprietary builders or charge hosting markups.',
  },
  {
    category: 'choosing',
    question: 'What should I ask a website redesign agency before hiring them?',
    answer:
      'Ask five critical questions: Will you map 301 redirects for every changed URL? Will you test Core Web Vitals before launch? Do I receive full ownership of code and Figma design files? Is this project fixed-price or hourly? What technical warranty is provided post-launch? Clear answers identify dependable engineering partners.',
  },
  {
    category: 'choosing',
    question: 'Is it better to redesign my website or rebuild it on a new platform?',
    answer:
      'Redesign within your existing CMS if the platform meets operational needs and only requires modern UX and speed optimization. Replatform to Next.js, Shopify Plus, or headless architecture if your current CMS imposes performance bottlenecks. Replatforming is also best if plugin incompatibilities or high maintenance costs hinder business growth.',
  },
  {
    category: 'choosing',
    question: 'Can you redesign my online store while it keeps taking orders?',
    answer:
      'Yes. On Shopify we build the redesign as an unpublished theme inside your live store, so orders, customer logins and apps keep running the whole time. On WooCommerce we work on a staging copy. Launch is a theme switch or a staging push, followed by the redirect map for any product or collection URLs that changed. Shoppers never see a maintenance page.',
  },
  {
    category: 'choosing',
    question: 'Can I see a draft of my redesigned store before I sign a contract?',
    answer:
      'Yes. We show working software on your own data before you sign. For a store redesign that means a draft theme built with your real products, prices and collections, so you judge it on your own catalog rather than a mock-up. If it is right, we scope the full redesign and quote a fixed price for each phase.',
  },
  {
    category: 'choosing',
    question: 'Who offers high-quality website redesign services for small businesses with outdated sites?',
    answer:
      'FactoryJet redesigns outdated small business websites as a fixed-price project. A site of up to five pages can launch in about seven business days after you approve the design, and every URL that earns traffic is kept or redirected. We have served 500+ businesses since 2014, with 97% of projects delivered on time or early. Starting from scratch rather than redesigning? See our small business website design service.',
    answerContent: (
      <>
        {'FactoryJet redesigns outdated small business websites as a fixed-price project. A site of up to five pages can launch in about seven business days after you approve the design, and every URL that earns traffic is kept or redirected. We have served 500+ businesses since 2014, with 97% of projects delivered on time or early. Starting from scratch rather than redesigning? See our '}
        <Link href="/services/small-business-website-design" className="text-[#B23E13] underline underline-offset-2">small business website design</Link>
        {' service.'}
      </>
    ),
  },
  {
    category: 'choosing',
    question: 'Which agencies offer repositioning work with a fast-track website relaunch as part of the package?',
    answer:
      'FactoryJet does the messaging work inside the redesign. In the strategy stage we set the sitemap, the page order and what each page says, and the homepage gets a new value proposition above the fold. Conversion copywriting for new service pages is part of the same project. A relaunch of up to five pages can go live in about seven business days after design approval, and a site of 10 to 20 pages takes 3 to 4 weeks.',
  },
  {
    category: 'process',
    question: 'I need a website built quickly for a product launch. Which US agencies offer a fast turnaround?',
    answer:
      'FactoryJet can launch a site of up to five pages in about seven business days after you approve the design, and a 10 to 20 page site in 3 to 4 weeks. A launch store on a custom Shopify theme takes 3 to 5 weeks. We confirm dates in writing after the scoping call, so you know whether your launch date fits before you sign. Each phase has a fixed price, and you see a working draft first.',
  },
  {
    category: 'choosing',
    question: 'Can you redesign our checkout flow to improve conversion and reduce support tickets?',
    answer:
      'Yes, for Shopify, Shopify Plus and WooCommerce stores. An e-commerce website redesign covers the mobile checkout flow, the product pages and a review of your payment setup, such as Stripe and Apple Pay. On Shopify Plus we can also add your own fields, blocks and offers inside the checkout steps; see our Shopify checkout customization service. We agree the numbers to track before work starts, such as conversion rate and support tickets. Our ecommerce CRO agency page covers A/B testing after launch.',
    answerContent: (
      <>
        {'Yes, for Shopify, Shopify Plus and WooCommerce stores. An e-commerce website redesign covers the mobile checkout flow, the product pages and a review of your payment setup, such as Stripe and Apple Pay. On Shopify Plus we can also add your own fields, blocks and offers inside the checkout steps; see our '}
        <Link href="/services/shopify-checkout-customization" className="text-[#B23E13] underline underline-offset-2">Shopify checkout customization</Link>
        {' service. We agree the numbers to track before work starts, such as conversion rate and support tickets. Our '}
        <Link href="/services/ecommerce-cro-agency" className="text-[#B23E13] underline underline-offset-2">ecommerce CRO agency</Link>
        {' page covers A/B testing after launch.'}
      </>
    ),
  },
  {
    category: 'pricing',
    question: 'What is the typical cost of a website redesign for a mid-size or enterprise company?',
    answer:
      'WebFX puts the cost of redesigning a website with 50 to 150 pages at $24,000 to $40,000, and a large site of 150 to more than 250 pages at $36,000 to $75,000. Integrations, content moves and the number of URLs that need redirects push a project up or down that range. FactoryJet quotes a fixed price for each phase after reviewing your current site, paid in milestones.',
  },
  {
    category: 'technical',
    question: 'Can you redesign a company website without disrupting lead forms?',
    answer:
      'Yes. Forms are rebuilt with email notifications and routing into your CRM, then tested in Chrome, Safari, Firefox, Edge, iOS and Android before launch. Google Analytics 4 events track form submissions, so you can compare lead volume before and after. Every old URL that earns traffic is kept or forwarded with one 301 redirect, so links in ads and emails still land on a working page.',
  },
  {
    category: 'trust',
    question: 'What does a website redesign case study look like, and which agencies publish before-and-after results?',
    answer:
      'A useful website redesign case study shows the old and new pages side by side and names what changed. FactoryJet publishes four before-and-after homepage captures on this page, three of them live sites you can open, plus full case studies for DTF Virginia, Shop Holistico and Sow Easy. Each one lists the changes you can see on screen, such as products and prices moved into the first screen, or three menu bars cut to one.',
    answerContent: (
      <>
        {'A useful website redesign case study shows the old and new pages side by side and names what changed. FactoryJet publishes '}
        <a href="#before-after" className="text-[#B23E13] underline underline-offset-2">four before-and-after homepage captures</a>
        {' on this page, three of them live sites you can open, plus full case studies for '}
        <Link href="/case-studies/dtf-virginia-shopify-theme-rebuild" className="text-[#B23E13] underline underline-offset-2">DTF Virginia</Link>
        {', '}
        <Link href="/case-studies/shopholistico-shopify-store" className="text-[#B23E13] underline underline-offset-2">Shop Holistico</Link>
        {' and '}
        <Link href="/case-studies/sow-easy-distributor-portal" className="text-[#B23E13] underline underline-offset-2">Sow Easy</Link>
        {'. Each one lists the changes you can see on screen, such as products and prices moved into the first screen, or three menu bars cut to one.'}
      </>
    ),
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
  name: 'How FactoryJet redesigns a website of up to five pages',
  description: 'The five steps FactoryJet follows for an SEO-safe redesign of a US business site of up to five pages, which can launch in about seven business days after the design is approved.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Discovery call',
      text: 'We learn your business, goals, and target audience. We define the sitemap, content strategy, and technical requirements.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Strategy and structure',
      text: 'We finalize your site architecture, wireframes, and content outline. You approve the plan before any design begins.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Design',
      text: 'We design every page with your brand identity, mobile-first layouts, and conversion-focused UX. You review and approve all designs.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Development and SEO',
      text: 'We build your site in Next.js or WordPress, optimize Core Web Vitals, add structured data, and connect all integrations.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Launch',
      text: 'Your website goes live. We handle DNS, SSL, final QA, and training. Defects are fixed inside the build price for a cover period agreed before work starts.',
    },
  ],
};

/** Single source of truth for the breadcrumb trail. Feeds BOTH the visible
 *  <Breadcrumbs> component and the BreadcrumbList JSON-LD below, so the two
 *  can never drift into showing a different path than the schema claims. */
const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: 'https://factoryjet.com' },
  { name: 'Services', url: 'https://factoryjet.com/services' },
  { name: 'Website Redesign', url: 'https://factoryjet.com/services/website-redesign' },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': 'https://factoryjet.com/services/website-redesign#breadcrumb',
  itemListElement: BREADCRUMB_ITEMS.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
};

/* ─────────────────────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────────────────────── */

export default function WebsiteRedesignPage() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        id="website-redesign-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        id="website-redesign-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id="website-redesign-howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        id="website-redesign-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteHeader
        navLinks={[
          { label: 'Services', href: '/services' },
          { label: 'Website Redesign', href: '/services/website-redesign' },
          { label: 'WordPress', href: '/services/wordpress-development' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Contact', modal: true, region: 'us' },
        ]}
        cta={{ label: 'Free Redesign Audit', modal: true, region: 'us' }}
      />

      <main className="bg-fj-cream">
        <Breadcrumbs items={BREADCRUMB_ITEMS} />

        {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
        <Hero
        formSlot={<HeroInlineForm region="us" source="us_services_website_redesign_hero"
          trustText="Working software on your own data before you sign. Founder replies within one business day."
        />}
          eyebrow="WEBSITE REDESIGN SERVICES · USA"
          headline="Website redesign services for US small businesses and online stores."
          lead="FactoryJet is a website redesign company for US small businesses, B2B firms and online stores that already sell. We rebuild slow templates, confusing navigation and thin product and service pages, keep or redirect every URL that earns traffic, and put a fixed price on each phase before work starts. Running an online store? You see a draft on your own products first."
          secondaryCta={{ label: 'See Pricing', href: '#pricing' }}
          trustItems={[
            '500+ businesses served since 2014.',
            'Every ranking URL kept or redirected once.',
            'Fixed price per phase, in writing.',
          ]}
          rightSlot={
            <div className="rounded-2xl border border-fj-neutral-200 bg-white p-6 sm:p-8">
              <p
                className="font-fj-mono font-medium uppercase text-[#B23E13]"
                style={{ fontSize: '11px', letterSpacing: '0.14em' }}
              >
                Website redesign timeline
              </p>
              <p className="mt-3 font-fj-display text-[1.5rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-fj-ink">
                How long each kind of redesign takes.
              </p>
              <ul className="mt-6 space-y-4">
                {REDESIGN_TIMELINES.map((row) => (
                  <li key={row.job}>
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-fj-body text-[0.875rem] font-semibold leading-[1.35] text-fj-ink">{row.job}</p>
                      <p className="shrink-0 font-fj-mono text-[0.75rem] font-medium text-[#B23E13]">{row.time}</p>
                    </div>
                    <div className="relative mt-2 h-1.5 w-full rounded-full bg-fj-neutral-100" aria-hidden="true">
                      <div
                        className="absolute inset-y-0 rounded-full bg-[#F05A28]"
                        style={{ left: `${(row.fromWeeks / 14) * 100}%`, width: `${Math.max(((row.toWeeks - row.fromWeeks) / 14) * 100, 3)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex justify-between font-fj-mono text-[0.6875rem] uppercase tracking-[0.1em] text-fj-neutral-500" aria-hidden="true">
                <span>0</span>
                <span>7 wks</span>
                <span>14 wks</span>
              </div>
              <p className="mt-5 border-t border-fj-neutral-100 pt-4 font-fj-body text-[0.8125rem] leading-[1.5] text-fj-neutral-600">
                Dates are confirmed in writing after the scoping call. Each phase has a fixed price.
              </p>
            </div>
          }
        />

        {/* ── 1b. HERO IMAGE BAND ──────────────────────────────────────────── */}
        <ServiceHeroImageBand
          imageSrc="/images/services/card-redesign.webp"
          imageAlt="Before and after website redesign shown side by side in a browser, FactoryJet website redesign"
          stats={[
            { value: '500+', label: 'Businesses Served' },
            { value: '97%', label: 'Delivered On Time' },
            { value: '4.9', label: 'Average Rating' },
            { value: '10+ Yrs', label: 'Web Design Expertise' },
          ]}
        />

        {/* ── 1c. STORE OWNERS ─────────────────────────────────────────────── */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="fj-eyebrow">FOR STORES THAT ALREADY SELL</p>
                <h2 className="mt-6 font-fj-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-fj-ink md:text-[2.5rem]">
                  Ecommerce website redesign for stores that already sell
                </h2>
                <p className="mt-6 font-fj-body text-[1.0625rem] leading-[1.6] text-fj-neutral-600">
                  A store redesign carries more risk than a brochure site: product URLs that rank, customer logins, apps wired into checkout, and orders that cannot stop while the work happens. On Shopify we build the new design as an unpublished theme in your live store, with your real products, so you approve it on your phone before anything changes for shoppers.
                </p>
                <p className="mt-4 font-fj-body text-[1.0625rem] leading-[1.6] text-fj-neutral-600">
                  If the review shows the platform is the problem rather than the design, we say so and plan a move instead. Store builds run 3 to 5 weeks on a custom theme and 5 to 8 weeks with subscriptions, B2B pricing or a migration.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="/services/ecommerce-development" className="inline-flex items-center rounded-full bg-[#B23E13] px-6 py-3 font-fj-body text-[0.9375rem] font-semibold text-white">
                    See ecommerce development
                  </a>
                  <a href="/replatforming" className="inline-flex items-center rounded-full border border-fj-neutral-200 bg-white px-6 py-3 font-fj-body text-[0.9375rem] font-semibold text-fj-ink">
                    Compare replatforming routes
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-fj-neutral-200 bg-white p-7" style={{ borderTopWidth: '3px', borderTopColor: '#F05A28' }}>
                  <p className="font-fj-mono font-medium uppercase text-[#B23E13]" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>
                    What a store redesign keeps
                  </p>
                  <ul className="mt-5 space-y-3 font-fj-body text-[0.9375rem] leading-[1.5] text-fj-ink">
                    <li>Products, variants, prices and reviews.</li>
                    <li>Customer accounts and order history.</li>
                    <li>Product and collection URLs, or a 301 for each one that changes.</li>
                    <li>Apps that still earn their place; the rest get removed.</li>
                    <li>Taking orders every day of the project.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. LOGO BAR ──────────────────────────────────────────────────── */}
        <LogoBar tagline="Trusted by 500+ businesses since 2014" />

        {/* ── 3. TRUST BLOCK ───────────────────────────────────────────────── */}
        <BigThreeTrustBlock
          eyebrow="BY THE NUMBERS"
          headline="500+ businesses served. 12 years of building. Redesigns that keep what already works."
          description="Redesigns for growing businesses, Shopify stores, B2B companies and DTC brands. Fixed price per phase, every ranking URL kept or redirected once, and the full codebase handed to you at launch."
        />

        {/* ── 4. WHAT IS A WEBSITE REDESIGN ────────────────────────────────── */}
        <ServiceExplanation
          eyebrow="WEBSITE REDESIGN EXPLAINED."
          headline="What a website redesign service does, and when a website rebuild is the better job."
          lead="A website redesign fixes the reasons your current site loses leads: slow load times, a weak mobile layout, unclear conversion paths and SEO gaps. A visual refresh only changes colors and images. We touch the visual design last."
          body={
            <>
              <div className="flex flex-wrap gap-2" aria-hidden>
                {['Next.js', 'React', 'WordPress', 'Shopify', 'WooCommerce', 'Tailwind CSS', 'Figma', 'Core Web Vitals'].map((tool) => (
                  <span
                    key={tool}
                    className="inline-flex items-center rounded-full border border-[rgba(240,90,40,0.25)] bg-[rgba(240,90,40,0.08)] px-3 py-1 font-fj-mono font-semibold uppercase text-[#B23E13]"
                    style={{ fontSize: '10px', letterSpacing: '0.10em' }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <p>
                Most business websites and online stores are built fast and revisited rarely. By year three, they carry the weight of shortcuts taken at launch. Page builder bloat slows load times, mobile experience is treated as an afterthought, and homepages describe features rather than customer value. None of that is fixed by a new color palette.
              </p>
              <div
                className="border-l-2 border-[#F05A28] pl-5 py-1"
                aria-hidden
              >
                <p
                  className="font-fj-display font-semibold text-fj-ink"
                  style={{ fontSize: '1.125rem', lineHeight: 1.35, letterSpacing: '-0.02em' }}
                >
                  75% of consumers judge your business&apos;s credibility based on your website design. Your site is your most-visited salesperson, and it&apos;s working 24/7 whether it&apos;s converting or not.
                </p>
              </div>
              <p>
                FactoryJet starts every redesign with a performance and conversion audit of your current site. We do not add unnecessary scope. Instead, we diagnose the exact problems driving lost leads. A restaurant site and a law firm site have completely different conversion bottlenecks. A site built on Elementor has different performance problems than one built on a static generator. We diagnose first, then design.
              </p>
              <p>
                Our redesigns are built without page builders. We use clean Next.js or custom WordPress themes that load fast and pass Core Web Vitals. These modern builds give Google the exact mobile experience signals needed to rank your site. For <a href="/services/wordpress-development" className="text-[#B23E13] underline underline-offset-2">WordPress website redesign services</a>, we build custom themes from scratch. For businesses needing maximum performance, we build on Next.js with static generation. The tech stack follows your requirements, not our preferences.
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
              <div className="border-b border-fj-neutral-100 px-7 py-4">
                <p
                  className="font-fj-mono font-medium uppercase text-fj-neutral-400"
                  style={{ fontSize: '11px', letterSpacing: '0.14em' }}
                >
                  What Every Redesign Includes
                </p>
              </div>
              <div className="divide-y divide-fj-neutral-100 px-7">
                {[
                  { category: 'Design', tools: 'Custom, no templates or themes.' },
                  { category: 'Mobile', tools: 'Mobile-first, Core Web Vitals pass.' },
                  { category: 'Speed', tools: 'Lighthouse 90+ target, clean code.' },
                  { category: 'SEO', tools: 'Meta tags, schema, sitemap, redirects.' },
                  { category: 'CMS', tools: 'Edit content without a developer.' },
                  { category: 'Analytics', tools: 'GA4 + Search Console configured.' },
                  { category: 'Forms', tools: 'Lead capture with email notifications.' },
                  { category: 'Support', tools: 'Defect cover agreed up front.' },
                ].map((item) => (
                  <div key={item.category} className="flex items-center justify-between gap-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-[rgba(240,90,40,0.50)]" aria-hidden="true" />
                      <p className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{item.category}</p>
                    </div>
                    <p className="text-right font-fj-body text-[0.8125rem] text-fj-neutral-500">{item.tools}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-fj-neutral-100 bg-fj-neutral-50 px-7 py-5">
                <div className="mb-2 h-[3px] w-8 rounded-full bg-[#F05A28]" aria-hidden="true" />
                <p className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">
                  Fixed price. You own everything at handoff.
                </p>
              </div>
            </div>
          }
        />

        {/* ── 4b. BEFORE AND AFTER (real client redesigns) ─────────────────── */}
        <section id="before-after" className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="fj-eyebrow">BEFORE AND AFTER</p>
              <h2 className="mt-6 font-fj-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-fj-ink md:text-[2.5rem]">
                Website redesign before and after: four client sites
              </h2>
              <p className="mt-4 font-fj-body text-[1.0625rem] leading-[1.65] text-[#46403B]">
                Each website redesign case study below shows the first screen of the homepage, old on the left and ours on the right, captured in November 2026. Three are live; you can open them and check.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8">
              {REDESIGN_PROOF.map((p) => (
                <article key={p.key} className="rounded-2xl border border-fj-neutral-200 bg-white p-4 sm:p-6">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <figure className="m-0">
                      <figcaption className="mb-2 font-fj-mono font-medium uppercase text-[#6E655F]" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>
                        Before · {p.beforeNote}
                      </figcaption>
                      <img
                        src={`/images/redesign-proof/${p.key}-before.webp`}
                        alt={`${p.client} homepage before the redesign`}
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-lg border border-fj-neutral-200"
                      />
                    </figure>
                    <figure className="m-0">
                      <figcaption className="mb-2 font-fj-mono font-medium uppercase text-[#B23E13]" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>
                        After · {p.status}
                      </figcaption>
                      <img
                        src={`/images/redesign-proof/${p.key}-after.webp`}
                        alt={`${p.client} homepage after the FactoryJet redesign`}
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full rounded-lg border border-fj-neutral-200"
                      />
                    </figure>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                    <div>
                      <h3 className="font-fj-display text-xl font-extrabold tracking-[-0.02em] text-fj-ink">{p.client}</h3>
                      <p className="mt-1 font-fj-body text-[0.9375rem] text-[#6E655F]">{p.platform} · {p.status}</p>
                      <a
                        href={p.href}
                        {...(p.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                        className="mt-3 inline-block font-fj-body text-[0.9375rem] font-semibold text-[#B23E13] underline underline-offset-4"
                      >
                        {p.hrefLabel}
                      </a>
                    </div>
                    <ul className="m-0 list-disc space-y-2 pl-5 font-fj-body text-[0.9375rem] leading-[1.6] text-fj-ink">
                      {p.changes.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. THE COST OF AN OUTDATED SITE (DARK) ───────────────────────── */}
        <StrategicDarkSection
          eyebrow="THE REAL COST OF AN OUTDATED WEBSITE."
          headline="A site that loads in 8 seconds loses 53% of mobile visitors before they see a single word you wrote."
          lead="Google research shows 53% of mobile visitors abandon a site that takes more than 3 seconds to load. Sites built on heavy page builders often miss that 3 second mark on a phone. When they do, more than half of your mobile visitors leave before your page has said anything. A redesign that fixes load time stops that loss."
          pillars={[
            {
              title: "Your site's first impression happens in 50 milliseconds.",
              body: "Research shows visitors form an opinion of your website in 50 milliseconds. Design quality is the primary credibility signal before a single word is read. In fact, 75% of consumers judge credibility from web design alone. An outdated site does not just look old. It signals that your business may not be modern or trustworthy. That judgment happens before visitors read your headline.",
            },
            {
              title: 'Google ranks mobile experience, not desktop.',
              body: 'Google uses mobile-first indexing to evaluate and rank your site based on mobile performance. Sites with poor Core Web Vitals are actively downranked relative to competitors who pass. If your site was built before 2021 without mobile optimization, it underperforms in search. A redesign that passes Core Web Vitals is an essential SEO investment.',
            },
            {
              title: 'Hourly billing turns a redesign into an open-ended bill.',
              body: 'Many agencies bill a redesign by the hour, so nobody knows the final cost when work starts. FactoryJet delivers senior engineering on fixed-price, milestone-paid terms. Each phase is scoped, priced and signed on its own, and you can stop after any phase. You know the exact cost before we start.',
            },
          ]}
        />

        {/* ── 6. OUR PROCESS ───────────────────────────────────────────────── */}
        <div id="process">
        <ServiceJourneyRow
          eyebrow="OUR PROCESS."
          headline="Website redesign process and timeline, from audit to launch."
          lead="Use these five stages as your website redesign project plan. We do not start designing until we understand your goals, every stage ends with a deliverable you review and approve, and nothing launches without your sign-off."
          stages={REDESIGN_JOURNEY_STAGES}
          closingNote="5 STAGES · ABOUT 7 BUSINESS DAYS AFTER DESIGN APPROVAL (UP TO 5 PAGES) TO 8 WEEKS (STORE WITH MIGRATION) · FREE AUDIT BEFORE ANY COMMITMENT."
        />
        </div>

        {/* ── 6a. RFP AND PROPOSAL TEMPLATE ───────────────────────────────── */}
        <section id="rfp-template" className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="fj-eyebrow">RFP AND PROPOSAL TEMPLATE</p>
                <h2 className="mt-6 font-fj-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-fj-ink md:text-[2.5rem]">
                  Writing an RFP for website redesign work?
                </h2>
                <p className="mt-6 font-fj-body text-[1.0625rem] leading-[1.6] text-fj-neutral-600">
                  A website redesign request for proposals gets comparable answers only when every agency replies to the same lines. Use the eight lines on the right as your RFP website redesign template. They also settle most of the cost of website redesign work, because scope, redirects and payment terms are where quotes drift apart.
                </p>
                <h3 className="mt-8 font-fj-display text-[1.25rem] font-extrabold tracking-[-0.02em] text-fj-ink">
                  Website redesign project plan template
                </h3>
                <p className="mt-3 font-fj-body text-[1rem] leading-[1.6] text-fj-neutral-600">
                  If you are working out how to redesign a website yourself, the <a href="#process" className="text-[#B23E13] underline underline-offset-2">five stages above</a> are the plan: audit, strategy, mockups with two revision rounds, build, then QA and launch with the redirect map. That order is how to redesign website pages without losing the ones that rank.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-fj-neutral-200 bg-white p-6 sm:p-7" style={{ borderTopWidth: '3px', borderTopColor: '#F05A28' }}>
                  <h3 className="font-fj-mono font-medium uppercase text-[#B23E13]" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>
                    Website redesign proposal template: eight lines
                  </h3>
                  <ol className="mt-5 list-decimal space-y-3 pl-5 font-fj-body text-[0.9375rem] leading-[1.55] text-fj-ink">
                    <li><strong>Goals.</strong> The two or three numbers the redesign must move, such as leads, store conversion or rankings held.</li>
                    <li><strong>Current site.</strong> Platform, page count, monthly traffic and the URLs that earn it.</li>
                    <li><strong>Scope.</strong> Pages or templates to redesign, copy to write or move, and integrations such as CRM, payments or ERP.</li>
                    <li><strong>SEO protection.</strong> One 301 redirect for every URL that changes, and Search Console checks after launch.</li>
                    <li><strong>Speed.</strong> Core Web Vitals targets on mobile, tested before launch.</li>
                    <li><strong>Ownership.</strong> Who owns the code, the design files and every account.</li>
                    <li><strong>Price.</strong> Fixed price per phase or hourly, and the payment milestones.</li>
                    <li><strong>Timeline and cover.</strong> The launch date, and how long defects are fixed free after launch.</li>
                  </ol>
                  <p className="mt-6 border-t border-fj-neutral-100 pt-4 font-fj-body text-[0.875rem] leading-[1.55] text-fj-neutral-600">
                    A FactoryJet proposal puts the redirect map, the fixed price per phase, code ownership and the defect cover period in writing before work starts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 6b. MID-PAGE CTA ─────────────────────────────────────────────── */}
        <MidPageCTA
          headline="Want to know if your site needs a redesign, a rebuild or a new platform?"
          sub="Send your site or store address. The founder looks at speed, mobile pages and the URLs that earn traffic, then tells you which of the three jobs fits and what each phase would involve."
          label="Get a redesign audit"
        />

        {/* ── 7. WHAT WE REDESIGN ──────────────────────────────────────────── */}
        <IndustriesGrid
          eyebrow="WHAT WE REDESIGN"
          headline="Custom website redesign for six kinds of project"
          lead="Professional website redesign services start with a specific problem. Here are the six we see most, and what the fix looks like."
          sectors={REDESIGN_SERVICES}
          variant="cards"
        />

        {/* ── 8. US MARKET CONTEXT ─────────────────────────────────────────── */}
        <CityContextSection
          eyebrow="WHY US BUSINESSES ARE REDESIGNING NOW."
          headline="Website redesign services USA: why US businesses are redesigning now."
          leadParagraphs={[
            "Google uses mobile-first indexing and Core Web Vitals as primary ranking factors. Modern search results also surface structured schema content. Together, these standards make outdated business sites obsolete faster than ever. Sites built before 2021 lack these modern signals and are steadily outranked by competitors who rebuilt.",
            "In high-competition local markets like Austin, Miami, Denver, Nashville, Portland, Charlotte, Raleigh, and Tampa, the gap has widened significantly. Google local packs and organic results favor sites with fast load times, mobile usability passes, and structured data. A fast load time gives you a direct ranking advantage over competitors.",
            "FactoryJet has handled website design and redesign for 500+ businesses since 2014, most of them in commerce. On a store that already sells, the redesign is judged on two numbers: whether rankings hold through launch, and whether more phone visitors reach the basket. We plan the redirect map and the mobile product page before any visual design starts.",
          ]}
          stats={US_REDESIGN_STATS}
        />

        {/* ── 8B. INTERACTIVE VALUE CALCULATOR ────────────────────────────── */}
        <section className="bg-[#FFF8F5] py-16 md:py-24 border-y border-[#E7DED6]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="inline-block text-sm font-semibold tracking-wider text-[#F05A28] uppercase font-fj-mono">
                Interactive Revenue & Scope Estimator.
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#0F0F12] sm:text-4xl font-fj-display">
                Estimate what a faster, clearer site is worth to you.
              </h2>
              <p className="mt-4 text-lg text-[#333333] font-fj-body">
                Estimate how much revenue your current website is leaking and what a sub-second, conversion-optimized redesign delivers to your bottom line.
              </p>
            </div>
            <WebDesignValueCalculator region="us" />
          </div>
        </section>

        {/* ── 9. COMPARISON TABLE ──────────────────────────────────────────── */}
        <ComparisonTable
          eyebrow="HOW WE COMPARE"
          headline="Redesign vs. rebuild vs. replatform: which one your site needs"
          lead="Three different jobs that often get sold under one name. They differ in what moves, how long they take, and how much they put your rankings and customer data at risk."
          pullQuote={{
            stat: '1 hop',
            caption: 'per redirect, whichever path you pick. Every URL that earns traffic is kept or forwarded once, never through a chain.',
          }}
          columns={COMPARISON_COLUMNS}
          rows={COMPARISON_ROWS}
          footer="Timelines are the ranges we work to on our own projects. Not sure which column you are in? The free redesign audit answers that before you commit to any of them."
        />

        {/* ── 10. PRICING ──────────────────────────────────────────────────── */}
        <div id="pricing">
          <PricingTiers
            eyebrow="TRANSPARENT PRICING"
            headline="Website redesign cost: a fixed price per phase, set before you commit"
            lead="The average cost for website redesign work is $3,000 to $75,000, according to WebFX. We quote no hourly rates and no discovery retainers: every tier below has a fixed scope, a fixed price and a delivery timeline we put in writing."
            tiers={PRICING_TIERS}
            footnote="All prices in USD. Domain registration and third-party SaaS tools are separate ongoing costs paid directly to those providers. We do not mark these up. You own all design files, source code, and CMS credentials at handoff."
          />
        </div>

        {/* ── 11. HOUSE TERMS ──────────────────────────────────────────────── */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="fj-eyebrow">TERMS ON EVERY REDESIGN</p>
              <h2 className="mt-6 font-fj-display text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-fj-ink md:text-[2.5rem]">
                How a FactoryJet redesign is priced and owned
              </h2>
            </div>
            <dl className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {HOUSE_TERMS.map((t) => (
                <div key={t.k} className="rounded-2xl border border-fj-neutral-200 bg-white p-6">
                  <dt className="font-fj-mono font-medium uppercase text-[#B23E13]" style={{ fontSize: '11px', letterSpacing: '0.14em' }}>{t.k}</dt>
                  <dd className="mt-3 font-fj-body text-[0.9375rem] leading-[1.6] text-fj-ink">{t.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── 12. TESTIMONIALS ─────────────────────────────────────────────── */}
        <TestimonialsSection
          region="us"
          eyebrow="WHAT CLIENTS SAY"
          headline="Rated 4.9/5 on Google across 500+ projects."
        />

        {/* ── 13. FAQ ──────────────────────────────────────────────────────── */}
        <FAQ
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          headline="Questions buyers ask about cost, timeline, SEO and choosing an agency"
          lead="No jargon. No design-speak. Clear answers to the questions every business owner asks before committing to a redesign."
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
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Shopify vs WooCommerce: should your redesign include a platform switch?</p>
              </a>
              <a href="/blog/austin-ecommerce-checkout-optimization-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Austin ecommerce checkout optimization: redesign-ready playbook</p>
              </a>
              <a href="/services/webflow-development#migration" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Moving platforms as part of the redesign? How to migrate to Webflow without losing rankings</p>
              </a>
              <a href="/services/website-maintenance" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Once the new site is live: website maintenance that keeps it updated and secure</p>
              </a>
              <a href="/replatforming/wix-to-shopify" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Redesigning a Wix store? What moves to Shopify and how the redirects work</p>
              </a>
              <a href="/replatforming/squarespace-to-shopify" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Outgrowing Squarespace Commerce? The Squarespace to Shopify migration steps</p>
              </a>
              <a href="/blog/website-redesign-cost-us-small-business-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">How much should a website redesign cost? Our US small business cost guide</p>
              </a>
              <a href="/blog/best-web-design-agency-us-small-business-2026" className="block p-5 rounded-lg border border-[#E5E5E0] bg-white hover:border-[#F05A28] transition-colors">
                <p className="text-sm font-semibold text-[#0F0F12] leading-snug">Comparing agencies? Web design agencies for US small businesses, checked on their own sites</p>
              </a>
            </div>
          </div>
        </section>

        {/* ── 14. FINAL CTA ─────────────────────────────────────────────────── */}
        <FinalCTA
          variant="dark"
          eyebrow="START WITH A FREE AUDIT"
          headline="Book a Website Redesign Audit and Walk Away With a Plan."
          sub="In 30 minutes, we audit your site speed, mobile experience, and conversion gaps. We then outline exactly what a redesign includes, how long it takes, and what it costs. No pitch. No pressure. Just a straight assessment from a team that has worked with 500+ businesses since 2014."
          primaryCta={{ label: 'Book Your Free Redesign Audit', modal: true, region: 'us' }}
          secondaryCta={{ label: 'See WordPress Development', href: '/services/wordpress-development' }}
          objectionHandler="Fixed price per phase. You own the code. Support optional, no monthly minimum."
        />

      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
