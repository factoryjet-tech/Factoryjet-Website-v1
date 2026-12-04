import type { Metadata } from 'next';
import { twinAlternates } from '@/data/hreflangMap';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';

import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import Hero from '@/components/v2/Hero';
import HeroInlineForm from '@/components/HeroInlineForm';
import BigThreeTrustBlock from '@/components/v2/BigThreeTrustBlock';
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

/* ─────────────────────────────────────────────────────────────────────────────
   SEO / Metadata
───────────────────────────────────────────────────────────────────────────── */

const PAGE_TITLE = 'AI Integration Services USA: CRM, ERP and Apps | FactoryJet';
const PAGE_DESCRIPTION =
  'AI integration services for US businesses: Claude, GPT and Gemini connected to your CRM, ERP, help desk and store. One integration goes live in 1 to 3 weeks.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://factoryjet.com/services/ai-integration-services',
    images: [
      {
        url: 'https://factoryjet.com/images/us/services/hero-ai-integration.webp',
        width: 1200,
        height: 800,
        alt: 'FactoryJet AI integration services for US businesses',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['https://factoryjet.com/images/us/services/hero-ai-integration.webp'],
  },
  alternates: {
    canonical: 'https://factoryjet.com/services/ai-integration-services',
    languages: twinAlternates['ai-integration-services'],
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
   JSON-LD Schema (Service + HowTo + Breadcrumb), faqSchema is declared after
   FAQ_ITEMS below, since it derives mainEntity from that array via .map()
───────────────────────────────────────────────────────────────────────────── */

// Freshness signal. Benchmark: 56% of AI-Overview-cited pages carry it.
// Keep honest: bump when the page's content actually changes.
const PAGE_MODIFIED = '2026-12-04';
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://factoryjet.com/services/ai-integration-services#webpage',
  url: 'https://factoryjet.com/services/ai-integration-services',
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AI Integration Services',
  provider: {
    '@type': 'Organization', '@id': 'https://factoryjet.com/#organization',
    name: 'FactoryJet',
    url: 'https://factoryjet.com',
  },
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  serviceType: 'AI Integration Services',
  description:
    'AI integration services for US small and medium businesses, connecting GPT, Claude and other AI models to existing CRM, e-commerce, support desk, and custom software platforms.',
  offers: [
    {
      '@type': 'Offer',
      name: 'Starter AI Integration',
      description: 'Single-system AI integration for one focused use case.',
    },
    {
      '@type': 'Offer',
      name: 'Growth AI Integration Platform',
      description: 'Multi-system AI integration with unified API layer and monitoring dashboard.',
    },
    {
      '@type': 'Offer',
      name: 'Enterprise AI Integration',
      description: 'Custom AI integration with fine-tuning, legacy system APIs, and compliance requirements.',
    },
  ],
  
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How FactoryJet builds your AI integration solution',
  description: 'Our process for delivering this work, typically 1 to 6 weeks depending on scope.',
  // Aligned 2026-08-04 to the timeline this page actually states (1 to 6 weeks).
  // 7-day delivery is real for standard website builds, but this page's own
  // process section says 1 to 6 weeks, so P7D contradicted the visible content.
  totalTime: 'P42D',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Stage 1 | Discovery & Use-Case Mapping',
      text: 'We audit your workflows, identify the highest-ROI automation opportunities, and define the exact scope of your AI solution.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Stage 2 | Architecture & Data Planning',
      text: 'We design the AI architecture, select the right models and APIs, and map your data sources and integration points.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Stage 3 | Build & Integrate',
      text: 'We build your AI agents or automation workflows and integrate them with your existing tools, CRM, and business systems.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Stage 4 | Testing & Optimization',
      text: 'We run full testing across edge cases, optimize for accuracy and latency, and add monitoring and alerting.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Stage 5 | Launch & Training',
      text: 'Your AI solution goes live. We train your team, provide documentation, and fix defects inside the build price for a cover period agreed before work starts.',
    },
  ],
};

/** Single source of truth for the breadcrumb trail. Feeds BOTH the visible
 *  <Breadcrumbs> component and the BreadcrumbList JSON-LD below, so the two
 *  can never drift into showing a different path than the schema claims. */
const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: 'https://factoryjet.com' },
  { name: 'Services', url: 'https://factoryjet.com/services' },
  { name: 'AI Integration Services', url: 'https://factoryjet.com/services/ai-integration-services' },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': 'https://factoryjet.com/services/ai-integration-services#breadcrumb',
  itemListElement: BREADCRUMB_ITEMS.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
};

/* ─────────────────────────────────────────────────────────────────────────────
   Section data
───────────────────────────────────────────────────────────────────────────── */

const INTEGRATION_TYPES = [
  {
    name: 'AI CRM integration services',
    description:
      'We add AI-powered workflows directly inside HubSpot, Salesforce, Pipedrive, or Zoho. Sales reps generate email drafts with one click based on contact history. AI handles lead scoring and summarizes call notes without leaving your CRM.',
    example: 'Example: a follow-up draft appears on the contact record for the rep to edit and send.',
    linkLabel: 'See CRM AI agents',
    linkHref: '/services/crm-ai-agents',
  },
  {
    name: 'E-commerce AI integration',
    description:
      'We connect AI directly to Shopify, WooCommerce, or BigCommerce. A Shopify ChatGPT integration drafts product descriptions and SEO metadata for every new SKU. Analyze customer review sentiment to surface instant buying recommendations.',
    example: 'Example: each new SKU gets a description and SEO fields drafted for your team to approve.',
    linkLabel: 'Explore ecommerce solutions',
    linkHref: '/services/ecommerce-development',
  },
  {
    name: 'AI chatbot integration for support desks',
    description:
      'We integrate AI with Zendesk, Intercom, Freshdesk, or Help Scout. Incoming tickets are classified and tagged by topic and urgency before an agent opens them. Draft replies pull verified answers from your documentation.',
    example: 'Example: tickets arrive tagged by topic and urgency, with a draft reply attached.',
    linkLabel: 'Explore AI chatbot services',
    linkHref: '/services/ai-chatbot-development',
  },
  {
    name: 'Document AI integration',
    description:
      'Extract structured data from PDFs, scanned forms, contracts, and invoices automatically. Connect document storage in Google Drive or Box directly to QuickBooks and your CRM. Fields the AI is unsure of go to a person instead of being guessed.',
    example: 'Example: invoice fields land in QuickBooks, with unclear values flagged for a person.',
    linkLabel: 'See AI agent development',
    linkHref: '/services/ai-agent-development',
  },
  {
    name: 'Custom AI integration services for internal apps',
    description:
      'Embed GPT, Claude or custom fine-tuned models directly into your internal web app or admin panel via REST API. AI features appear as native parts of your existing interface. Your team requires no new logins.',
    example: 'Most single integrations go live in 1–3 weeks from kickoff.',
    linkLabel: 'See web app development',
    linkHref: '/services/web-application-development',
  },
  {
    name: 'Database and analytics AI integration',
    description:
      'Add natural-language queries to your existing databases. Ask questions in plain English and receive accurate SQL results instantly. Anomaly detection flags unusual revenue or inventory patterns before issues escalate.',
    example: 'Example: an alert when revenue or stock moves outside the range you set.',
    linkLabel: 'Explore AI SEO & data',
    linkHref: '/services/ai-seo',
  },
];

const INTEGRATION_JOURNEY_STAGES: ServiceJourneyStage[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We audit your software stack and pinpoint high-value integration points. We map data flows and calculate expected ROI before writing code. This takes a single 60-minute session.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We outline the API architecture and prompt engineering strategy. We define how outputs surface inside your software. You approve the technical design before build starts.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We handle development with weekly live demos. You see AI working inside your actual software tools. Our team incorporates your feedback at each step.',
  },
  {
    number: '04',
    title: 'Deploy & Monitor',
    description:
      'We manage production rollout with quality monitoring dashboards and full prompt libraries. Defects are fixed inside the build price for a cover period agreed before work starts. We also provide clear staff training.',
  },
];

// Replaced word-only "stats" (Demo first / Defect cover / Fixed Price) on 2026-12-04 with
// figures this page already states: 1 to 3 weeks (FAQ "How long does it take to integrate AI
// into existing software?") and the confirmed house claims 97% on time and 4.9 rating.
const ROI_STATS = [
  {
    value: '1–3 wks',
    label: 'from kickoff to one AI integration running in production.',
    microcopy: 'builds across 3 to 5 tools take 4 to 6 weeks.',
    categoryLabel: 'TIME TO LIVE',
  },
  {
    value: '97%',
    label: 'of FactoryJet projects delivered on time or early.',
    microcopy: 'across 500+ projects since 2014.',
    categoryLabel: 'ON-TIME DELIVERY',
  },
  {
    value: '4.9',
    label: 'average client rating.',
    microcopy: 'fixed price per phase, paid in milestones.',
    categoryLabel: 'CLIENT RATING',
  },
];

const MARKET_STATS = [
  {
    value: '85%',
    label: 'of US SMBs say they want AI features in their existing software but have not integrated yet.',
    microcopy: 'Salesforce SMB AI Adoption Report 2024.',
    categoryLabel: 'INTEGRATION GAP',
  },
  {
    value: '4×',
    label: 'productivity improvement in tasks where humans work alongside AI vs. without it.',
    microcopy: 'Stanford Human-AI Collaboration Study.',
    categoryLabel: 'PRODUCTIVITY LIFT',
  },
];

const COMPARISON_COLUMNS = [
  { label: 'FactoryJet', isFactoryJet: true },
  { label: 'Traditional Agency' },
  { label: 'SaaS AI Add-On (Copilot, etc.)' },
  { label: 'In-House Developer' },
] as const;

const COMPARISON_ROWS = [
  {
    feature: 'Pricing model.',
    values: [
      'Fixed-price, one-time.',
      'Enterprise budgets.',
      'Per-user SaaS fees.',
      'Hidden staff-time cost.',
    ],
  },
  {
    feature: 'Delivery timeline.',
    values: ['1–3 weeks.', '2–4 months.', 'Hours (limited capability).', '4–12 weeks.'],
  },
  {
    feature: 'Custom to your specific workflow.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="saas" kind="no" />,
      <CompareIcon key="inhouse" kind="yes" />,
    ],
  },
  {
    feature: 'Connects to your existing CRM / stack.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="saas" kind="partial" />,
      <CompareIcon key="inhouse" kind="yes" />,
    ],
  },
  {
    feature: 'Prompt engineering optimized for your data.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="saas" kind="no" />,
      <CompareIcon key="inhouse" kind="partial" />,
    ],
  },
  {
    feature: 'You own the integration code.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="saas" kind="no" />,
      <CompareIcon key="inhouse" kind="yes" />,
    ],
  },
  {
    feature: 'No ongoing per-user SaaS fees.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="saas" kind="no" />,
      <CompareIcon key="inhouse" kind="yes" />,
    ],
  },
  {
    feature: 'Defects fixed inside the build price.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="saas" kind="no" />,
      <CompareIcon key="inhouse" kind="no" />,
    ],
  },
  {
    feature: '12+ years of SMB domain experience.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="no" />,
      <CompareIcon key="saas" kind="no" />,
      <CompareIcon key="inhouse" kind="partial" />,
    ],
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    priceRange: 'Scoped to your build',
    description:
      'A focused AI integration that adds one AI capability to one existing tool. Best for businesses testing AI with a clear, bounded first use case.',
    features: [
      'Single-system AI integration (CRM, e-commerce, support desk, or custom app).',
      'GPT or Claude as the underlying model.',
      'Custom prompt engineering optimized for your data and tone.',
      'API integration with output validation.',
      'Lightweight monitoring for output quality.',
      'Full integration documentation and code ownership.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Get a Quote', modal: true as const, region: 'us' as const },
  },
  {
    name: 'Growth',
    priceRange: 'Most common scope',
    description:
      'AI integrated across 3–5 tools in your stack with a unified API layer and output quality dashboard. The most popular tier for US SMBs ready to go all-in on AI.',
    features: [
      'Multi-system AI integration (CRM + e-commerce + support desk).',
      'Unified AI API layer with shared model management.',
      'Output quality monitoring dashboard.',
      'Fine-tuned prompts with A/B testing for best-performing versions.',
      'Human-in-the-loop review flows where needed.',
      'Team training and full prompt library documentation.',
      'Defects fixed inside the build price for an agreed cover period.',
      'Optional support after launch, each change quoted, no monthly minimum.',
    ],
    cta: { label: 'Get a Custom Quote', modal: true as const, region: 'us' as const },
    popular: true,
  },
  {
    name: 'Enterprise',
    priceRange: 'Custom scope',
    description:
      'Full-stack AI integration with custom model fine-tuning, legacy system APIs, compliance requirements, and a dedicated engineering partner.',
    features: [
      'Custom LLM fine-tuning on your proprietary content and terminology.',
      'Legacy system and ERP integration.',
      'Private cloud deployment option (no data to third-party model providers).',
      'Advanced output quality analytics.',
      'Dedicated engineering point of contact.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Schedule an Enterprise Call', modal: true as const, region: 'us' as const },
  },
] as const;

/* Hero card data (2026-12-04). Model names come from the "Which AI models" FAQ, tool names
   from the platforms FAQ and the CRM and ERP data sync card, build times from the
   "How long does it take to integrate AI into existing software?" FAQ. */
const HERO_STACK = [
  { t: 'AI model', d: 'Claude, GPT, Gemini, or an open-weight model on servers you control', ours: false },
  { t: 'Integration layer', d: 'API connector or custom MCP server. Approved actions only, least-privilege access, every request logged.', ours: true },
  { t: 'Your existing tools', d: 'HubSpot, Salesforce, Shopify, Zendesk, QuickBooks, NetSuite, custom apps', ours: false },
] as const;

const HERO_TIMELINES = [
  { t: 'One tool, one task', w: '1–3 weeks', from: 1, to: 3 },
  { t: 'Three to five tools', w: '4–6 weeks', from: 4, to: 6 },
  { t: 'Enterprise, fine-tuned models', w: '8–12 weeks', from: 8, to: 12 },
] as const;

/* ─── FAQ categories ─────────────────────────────────────────────────────── */
const FAQ_CATEGORIES = [
  { key: 'what-is',    label: 'What Is AI Integration' },
  { key: 'process',   label: 'Process & Timeline' },
  { key: 'pricing',   label: 'Pricing & ROI' },
  { key: 'technical', label: 'Technical & Security' },
  { key: 'trust',     label: 'Trust & Results' },
];

/* ─── FAQ items: 25 conversational Q-A pairs ─────────────────────────────── */
const FAQ_ITEMS = [

  /* ── What Is AI Integration ── */
  {
    category: 'what-is',
    question: 'What are AI integration services?',
    answer:
      'AI integration services connect modern AI models like GPT, Claude and Gemini to your existing business software. This enables your current tools to generate text, classify requests, extract data, and summarize records with real intelligence. Rather than replacing your software, we add AI capabilities directly to what you already use. Your CRM drafts client follow-ups. Your e-commerce store generates product copy. Your help desk tags incoming tickets automatically.',
  },
  {
    category: 'what-is',
    question: 'How is AI integration different from building a custom AI app from scratch?',
    answer:
      'Building from scratch creates an entirely new application. In contrast, AI integration adds smart capabilities to tools you already own. Most businesses start with integrations because they cost less, launch faster, and yield immediate returns. Custom builds can follow later when off-the-shelf software cannot meet your unique business requirements.',
  },
  {
    category: 'what-is',
    question: 'What kinds of AI integrations does FactoryJet build?',
    answer:
      'We build six core integration types. First is CRM AI for email drafts and lead scoring in HubSpot and Salesforce. Second is E-Commerce AI for product descriptions and recommendations on Shopify. Third is Support Desk AI for ticket classification in Zendesk and Intercom. Fourth is Document AI for extracting data from PDFs. Fifth is Custom App AI for internal tools via API. Sixth is Data Intelligence for natural-language queries and anomaly detection.',
  },
  {
    category: 'what-is',
    question: 'Which AI models can you integrate: GPT, Claude, Gemini or others?',
    answer:
      'We integrate OpenAI GPT models, Anthropic Claude and Google Gemini, and open-weight models such as Mistral and Llama. We pick the model per task and keep it behind your own integration layer, so it can be swapped when a provider retires a version. Selection depends on your goals, budget, and privacy standards. For most businesses, GPT or Claude provides the best mix of speed, accuracy, and value. For regulated environments, we can run open-weight models on servers you control, and we map where any other service, such as email or logging, sends data.',
  },

  /* ── Process & Timeline ── */
  {
    category: 'process',
    question: 'What does the AI integration process look like?',
    answer:
      'Our process runs in four clear stages. First is Discover: we audit your stack and identify high-value integration points. Second is Design: we map API architecture and prompt engineering. Third is Build: we develop connectors with weekly demos in your actual tools. Fourth is Deploy: we launch with monitoring, full documentation, and defect cover inside the build price. Most builds require zero UI changes.',
  },
  {
    category: 'process',
    question: 'How long does it take to integrate AI into existing software?',
    answer:
      'A single focused integration goes from kickoff to production in 1–3 weeks. This includes automated email drafts or ticket triage. Multi-system builds connecting 3–5 platforms take 4–6 weeks. Complex enterprise integrations with fine-tuned models run 8–12 weeks. Delivery timelines depend on your total system count and API documentation quality.',
  },
  {
    category: 'process',
    question: 'Will my team see progress during the build?',
    answer:
      'Yes, you receive weekly live demos throughout the project. You see the AI working inside your actual software tools, not in an artificial test sandbox. Early demos show workflow details nobody wrote down. We build in ample time to adapt and refine features at each step.',
  },
  {
    category: 'process',
    question: 'What happens after the AI integration is deployed?',
    answer:
      'Defects in the agreed work are fixed inside the build price for a cover period written into your proposal. During that period we monitor output accuracy, refine prompt instructions, adapt to vendor API updates and train your team. After it, support is optional: each change is quoted and approved first, with no monthly minimum, or your team can run it.',
  },

  /* ── Pricing & ROI ── */
  {
    category: 'pricing',
    question: 'How much do AI integration services cost?',
    answer:
      'FactoryJet AI integrations are a fixed price per phase, quoted in writing after a short call, with zero hourly billing. Key cost drivers include system count, API complexity, and custom fine-tuning needs. Enterprise integrations with compliance rules and legacy systems are scoped individually.',
  },
  {
    category: 'pricing',
    question: 'Why is FactoryJet fixed-price, milestone-paid?',
    answer:
      'Our engineering team brings 12+ years of focused expertise. Same quality of API architecture, prompt engineering, and delivery without the overhead that inflates traditional agency invoices. We\'ve served US businesses for 12 years. You brief an engineer; that engineer builds it. No account management layers, no inflated overhead.',
  },
  {
    category: 'pricing',
    question: 'What is the ROI from AI integration services?',
    answer:
      'ROI comes from two main sources: hours saved on repeat work and fewer manual errors. We estimate both for your workflow in the Discover stage, before you commit, so the business case uses your numbers rather than an industry average.',
  },
  {
    category: 'pricing',
    question: 'Are there ongoing costs after the integration is built?',
    answer:
      'You pay AI model API costs directly to OpenAI, Anthropic, or Google at raw cost with zero agency markup. Support after launch is optional: each change, such as prompt tuning or a new connector, is quoted and approved first, with no monthly minimum. FactoryJet charges zero ongoing platform fees once your project is deployed.',
  },

  /* ── Technical & Security ── */
  {
    category: 'technical',
    question: 'What software platforms can AI be integrated with?',
    answer:
      'We integrate AI into standard CRMs like HubSpot and Salesforce. We connect e-commerce stores on Shopify, BigCommerce, and WooCommerce. We support Zendesk, QuickBooks, Google Drive, PostgreSQL, and custom web apps via REST API. If your software has an API or webhook, we connect AI to it.',
  },
  {
    category: 'technical',
    question: 'How do you ensure AI outputs are accurate and on-brand?',
    answer:
      'We enforce accuracy through four mechanisms. First is prompt engineering with explicit constraints. Second is automated output validation before data reaches staff. Third is human-in-the-loop review where a person approves drafts. Fourth is continuous usage monitoring and tuning.',
  },
  {
    category: 'technical',
    question: 'Can you integrate AI into a custom-built internal tool or legacy system?',
    answer:
      'Yes, provided your system has a viable data interface. This includes a readable database, a callable API, or structured file exports. We frequently integrate AI into custom admin portals, legacy CRMs, and older ERP platforms. Our team documents every integration point clearly during handoff.',
  },
  {
    category: 'technical',
    question: 'Will AI integration require changes to the software my team uses?',
    answer:
      'Usually no changes are required. Most integrations run as a secure background service. The AI processes records and returns results directly into your existing interface via native APIs. Your team continues working in their familiar software, now augmented with automated intelligence.',
  },

  /* ── Trust & Results ── */
  {
    category: 'trust',
    question: 'Is our data safe when connecting AI to our existing tools?',
    answer:
      'We protect your data using OAuth and API token authentication. We enforce least-privilege permissions and maintain structured request logs. For highly regulated industries, we deploy private AI models that process data on your infrastructure without sharing records with third-party providers.',
  },
  {
    category: 'trust',
    question: 'Can you fine-tune an AI model on our specific business data?',
    answer:
      'Yes, we offer custom model fine-tuning on Enterprise projects. We train models on your historical support tickets, product catalogs, brand voice, and internal terminology. The resulting model produces outputs that reflect your exact brand persona. This is valuable for high-volume customer emails and public product descriptions.',
  },
  {
    category: 'trust',
    question: 'What are the most common first AI integrations US small businesses build?',
    answer:
      'We see four common starting points. First is CRM email draft generation for one-click sales follow-ups. Second is support ticket auto-classification before an agent opens the queue. Third is automatic product description and metadata generation for new SKUs. Fourth is document data extraction from invoices and intake forms.',
  },
  {
    category: 'trust',
    question: 'What results have other businesses gotten from FactoryJet AI integrations?',
    answer:
      'We have delivered AI and CRM integrations, including HubSpot and Salesforce work, and a live AI agent for a US law firm that checks published news and police sources and emails the firm. We share the cases that match your tools on the discovery call, and we measure results on your own workflow rather than quote averages.',
  },
  {
    category: 'trust',
    question: 'Can AI integration work for a small team with no technical staff?',
    answer:
      'Yes, non-technical teams make up the majority of our clients. Most integrations operate quietly in the background. Results appear right where your staff already works, so no one needs to learn new software. Managers inspect output quality through a simple dashboard without needing developer support.',
  },
  {
    category: 'trust',
    question: 'How is FactoryJet different from a large AI development agency?',
    answer:
      'We provide three distinct advantages. First is pricing: a fixed price paid by milestone, from specialized engineers who have supported US businesses for 12+ years. Second is speed: direct access to the engineers building your solution without account layers. Third is SMB depth: over 500 projects since 2014. We understand how to integrate AI inside a 15-person firm effectively.',
  },
  // Added 2026-10-10 from a US buyer search seen in Search Console. Clutch and GoodFirms lines
  // restate help.clutch.co and goodfirms.co as read on 2026-10-09. The 54 of 910 count is from
  // our own run of US buyer questions that day.
  {
    category: 'trust',
    question: 'Where can I read company reviews on AI integration for small business?',
    answer:
      'Read them on Clutch and GoodFirms, which publish client reviews of service firms. Clutch\'s help center says it checks each reviewer\'s identity and work history, and publishes reviews it cannot confirm as Not Verified. GoodFirms says every review is verified before it is published. In each review, check the verified label, the date, the project size and whether the work matches yours, such as AI added to a CRM or help desk. Of 910 AI answers to US buyer questions we collected on October 9, 2026, 54 cited clutch.co. FactoryJet\'s client reviews are on both sites.',
  },
  // Added 2026-10-29 for buyer question N20 (connecting an agent to a CRM), which had no live
  // FAQ above 0.6 similarity in the 9 Oct 2026 buyer-question map. Salesforce delivery confirmed
  // by Bhavesh 17 Oct 2026; HubSpot delivery confirmed by Bhavesh 29 Oct 2026.
  {
    category: 'technical',
    question: 'Can an AI agent read and update HubSpot or Salesforce records?',
    answer:
      'Yes. Both CRMs publish APIs that let an agent read contacts, companies and deals, then write back fields, notes and tasks, using an access token limited to the objects you approve. We have delivered both HubSpot and Salesforce integrations. A typical agent reads a new lead, adds company details, updates the lead status and logs a short summary on the record. Anything that changes the record owner or a deal value waits for a person to approve it, and every write is logged.',
  },
  {
    category: 'technical',
    question: 'What access does an AI agent need to connect to our CRM?',
    answer:
      'A dedicated integration account, never a staff login. In Salesforce that is usually a connected app with OAuth and its own permission set. In HubSpot it is a private app with the scopes you choose. Give it read access to the objects it needs and write access only to the fields it updates. You can then switch it off in one place, and the CRM history shows every change it made under its own name.',
  },
  // Added 2026-12-04: US buyer question with 83 saved AI answers (answer-observations.csv). Figures from COMPARISON_ROWS and the timeline FAQ on this page.
  {
    category: 'trust',
    question: 'How do AI consulting firms that build agentic AI compare with traditional systems integrators?',
    answer:
      'The difference is scope and speed. A traditional systems integrator runs large programs across many systems, and the comparison on this page puts a traditional agency at enterprise budgets and 2 to 4 months. A firm that builds agentic AI, such as FactoryJet, starts with one workflow: a single integration goes from kickoff to production in 1 to 3 weeks, at a fixed price per phase, and you own the code. Hire a systems integrator to replace core platforms. Hire an AI build firm when your systems stay and you want AI working inside them.',
  },
  // Added 2026-12-04: 92 saved AI answers. ERP list and the RFQ sentence restate src/app/services/erp-ai-agents/page.tsx.
  {
    category: 'technical',
    question: 'Who implements AI agents inside ERP systems like NetSuite, SAP or Odoo?',
    answer:
      'FactoryJet does. We build agents inside Odoo, NetSuite, SAP Business One, ERPNext and custom ERPs. A typical agent reads an incoming request such as an RFQ, a purchase order or a supplier invoice, looks up prices, stock and terms in the ERP, and drafts the record for a person to approve. Our ERP AI agents page covers each system, and distributors on NetSuite can go straight to NetSuite AI agents.',
    answerContent: (
      <>
        {'FactoryJet does. We build agents inside Odoo, NetSuite, SAP Business One, ERPNext and custom ERPs. A typical agent reads an incoming request such as an RFQ, a purchase order or a supplier invoice, looks up prices, stock and terms in the ERP, and drafts the record for a person to approve. Our '}
        <a href="/services/erp-ai-agents" className="font-semibold underline underline-offset-2 text-[#B23E13]">ERP AI agents</a>
        {' page covers each system, and distributors on NetSuite can go straight to '}
        <a href="/services/netsuite-ai-agents" className="font-semibold underline underline-offset-2 text-[#B23E13]">NetSuite AI agents</a>
        {'.'}
      </>
    ),
  },
  // Added 2026-12-04: 92 saved AI answers. Restates src/app/services/ai-quoting-software/page.tsx and erp-ai-agents/page.tsx.
  {
    category: 'technical',
    question: 'Which company can build an AI agent that automates RFQs and quotes from our ERP?',
    answer:
      'FactoryJet builds quoting agents that read an RFQ wherever it arrives, whether an email, PDF, drawing or form, then look up prices, stock and terms in your ERP and draft the quote for a person to approve. Nothing is sent to the customer until your team signs it off. Our page on AI quoting software or a custom quoting agent explains when ready-made quoting software is enough and when a custom agent fits your ERP better.',
    answerContent: (
      <>
        {'FactoryJet builds quoting agents that read an RFQ wherever it arrives, whether an email, PDF, drawing or form, then look up prices, stock and terms in your ERP and draft the quote for a person to approve. Nothing is sent to the customer until your team signs it off. Our page on '}
        <a href="/services/ai-quoting-software" className="font-semibold underline underline-offset-2 text-[#B23E13]">AI quoting software or a custom quoting agent</a>
        {' explains when ready-made quoting software is enough and when a custom agent fits your ERP better.'}
      </>
    ),
  },
  // Added 2026-12-04: 14 saved AI answers; coverage-mapping.csv assigns this question to this page.
  {
    category: 'trust',
    question: 'Where can I find a list of vendors offering ERP AI integration services?',
    answer:
      'Start with FactoryJet, which connects AI to Odoo, NetSuite, SAP Business One, ERPNext and custom ERPs, and our guide to AI agents inside NetSuite, Odoo and SAP Business One sets out what each system allows. For a wider vendor list, read verified client reviews on Clutch and GoodFirms, and shortlist only firms that can show a working demo on your own ERP data before you sign.',
    answerContent: (
      <>
        {'Start with FactoryJet, which connects AI to Odoo, NetSuite, SAP Business One, ERPNext and custom ERPs, and our guide to '}
        <a href="/blog/ai-agents-erp-netsuite-odoo-sap-business-one-2026" className="font-semibold underline underline-offset-2 text-[#B23E13]">AI agents inside NetSuite, Odoo and SAP Business One</a>
        {' sets out what each system allows. For a wider vendor list, read verified client reviews on Clutch and GoodFirms, and shortlist only firms that can show a working demo on your own ERP data before you sign.'}
      </>
    ),
  },
  // Added 2026-12-04: "find me a consultant for ai integration services in milwaukee" (13 saved AI answers). Facts from INTEGRATION_JOURNEY_STAGES.
  {
    category: 'process',
    question: 'Do I need an AI integration consultant in my own city?',
    answer:
      "No. An AI integration runs through your software's APIs, so the work does not depend on where the consultant sits. What matters is whether they have built on your CRM, ERP or help desk before. FactoryJet runs discovery in a single 60-minute session, shows the AI working inside your own tools in a live demo every week, and quotes a fixed price per phase. Ask any AI integration consultant, local or not, for a demo on your own data before you sign.",
  },
  // Added 2026-12-04: 93 saved AI answers. Ranges quoted from src/lib/legacy-pages/Blog/posts/how-long-to-implement-an-ai-agent-2026.tsx.
  {
    category: 'process',
    question: 'How long does it take to implement an AI agent in a business?',
    answer:
      'A pilot on one narrow job usually takes 2 to 6 weeks, and a production agent with permissions, logging and approvals usually takes 6 to 12 weeks, in the published timelines of the 11 firms we compared. Connecting AI to one tool you already use is faster: a single FactoryJet integration goes from kickoff to production in 1 to 3 weeks. Our guide on how long it takes to implement an AI agent breaks the ranges down by firm.',
    answerContent: (
      <>
        {'A pilot on one narrow job usually takes 2 to 6 weeks, and a production agent with permissions, logging and approvals usually takes 6 to 12 weeks, in the published timelines of the 11 firms we compared. Connecting AI to one tool you already use is faster: a single FactoryJet integration goes from kickoff to production in 1 to 3 weeks. Our guide on '}
        <a href="/blog/how-long-to-implement-an-ai-agent-2026" className="font-semibold underline underline-offset-2 text-[#B23E13]">how long it takes to implement an AI agent</a>
        {' breaks the ranges down by firm.'}
      </>
    ),
  },
  // Added 2026-12-04 for the terms "chatgpt integration service" (70/mo) and the Search Console query "chatbot integration service". Facts from the model and platform FAQs above.
  {
    category: 'what-is',
    question: 'Do you offer a ChatGPT integration service for our existing software?',
    answer:
      "Yes. We connect OpenAI GPT models, or Claude and Gemini when they suit the task better, to your CRM, store, help desk or internal app through each tool's API. A first build usually drafts replies, tags tickets or writes product copy inside the software your team already uses. If you also want a chat window on your website, the chatbot is built by our AI chatbot development team, and the chatbot integration service that links it to your help desk or CRM is done here.",
    answerContent: (
      <>
        {"Yes. We connect OpenAI GPT models, or Claude and Gemini when they suit the task better, to your CRM, store, help desk or internal app through each tool's API. A first build usually drafts replies, tags tickets or writes product copy inside the software your team already uses. If you also want a chat window on your website, the chatbot is built by our "}
        <a href="/services/ai-chatbot-development" className="font-semibold underline underline-offset-2 text-[#B23E13]">AI chatbot development</a>
        {' team, and the chatbot integration service that links it to your help desk or CRM is done here.'}
      </>
    ),
  },
  // Added 2026-12-04: dental clinic question (6 saved AI answers). Restates src/app/services/healthcare-ai-agents/page.tsx.
  {
    category: 'technical',
    question: 'I run a dental clinic. Who can set up an AI receptionist that books appointments into our practice software?',
    answer:
      'FactoryJet builds AI receptionists for dental clinics that answer calls and book appointments directly into the practice software. We configure the agent against your Dentrix, Eaglesoft or Open Dental appointment book through a two-way API connector, so new bookings land in the same schedule your front desk already uses. Dental scheduling has its own rules that general medical scheduling does not, and we set those up with you. Our healthcare AI agents page covers the full build.',
    answerContent: (
      <>
        {'FactoryJet builds AI receptionists for dental clinics that answer calls and book appointments directly into the practice software. We configure the agent against your Dentrix, Eaglesoft or Open Dental appointment book through a two-way API connector, so new bookings land in the same schedule your front desk already uses. Dental scheduling has its own rules that general medical scheduling does not, and we set those up with you. Our '}
        <a href="/services/healthcare-ai-agents" className="font-semibold underline underline-offset-2 text-[#B23E13]">healthcare AI agents</a>
        {' page covers the full build.'}
      </>
    ),
  },
  // Added 2026-12-04. Definition restates src/lib/legacy-pages/Blog/posts/custom-mcp-server-erp-crm-mid-sized-companies-2026.tsx (FAQ lines 56 and 116).
  {
    category: 'technical',
    question: 'What is an MCP server, and when do you need one instead of a direct API integration?',
    answer:
      'An MCP server speaks the Model Context Protocol, the open standard for connecting AI applications to outside systems. It usually wraps one or more of your APIs and presents them as named tools that AI clients such as Claude or ChatGPT can find and call, limited to the actions you approve. A direct API integration suits one feature calling one model. An MCP server suits several AI clients or agents sharing the same systems. Our custom MCP server guide covers the build.',
    answerContent: (
      <>
        {'An MCP server speaks the Model Context Protocol, the open standard for connecting AI applications to outside systems. It usually wraps one or more of your APIs and presents them as named tools that AI clients such as Claude or ChatGPT can find and call, limited to the actions you approve. A direct API integration suits one feature calling one model. An MCP server suits several AI clients or agents sharing the same systems. Our '}
        <a href="/blog/custom-mcp-server-erp-crm-mid-sized-companies-2026" className="font-semibold underline underline-offset-2 text-[#B23E13]">custom MCP server guide</a>
        {' covers the build.'}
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

/* ─────────────────────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────────────────────── */

export default function AIIntegrationServicesPage() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        id="ai-integration-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        id="ai-integration-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id="ai-integration-howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        id="ai-integration-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteHeader
        navLinks={[
          { label: 'Services', href: '/services' },
          { label: 'AI Integration', href: '/services/ai-integration-services' },
          { label: 'AI Agents', href: '/services/ai-agent-development' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Contact', modal: true, region: 'us' },
        ]}
        cta={{ label: 'Book a Call', modal: true, region: 'us' }}
      />

      <main className="bg-fj-cream">
        <Breadcrumbs items={BREADCRUMB_ITEMS} />

        {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
        <Hero
        formSlot={<HeroInlineForm region="us" source="us_services_ai_integration_services_hero" />}
          eyebrow="AI INTEGRATION SERVICES · USA"
          headline="AI integration services for US businesses."
          lead="FactoryJet is an AI integration company for US businesses that want Claude, GPT or Gemini working inside the CRM, ERP, help desk and store they already use. We connect each model through the tool's API or a custom MCP server (a small service that shows the AI only the actions you approve). One integration goes live in 1 to 3 weeks, at a fixed price per phase."
          secondaryCta={{ label: 'See Pricing', href: '#pricing' }}
          trustItems={[
            '500+ projects since 2014',
            'Fixed price per phase',
            'You own the code',
          ]}
          rightSlot={
            /* Hero card (2026-12-04): where the AI sits, drawn as three layers, plus the build
               times this page states in its timeline FAQ. Every label is a fact already on the page. */
            <div className="w-full rounded-2xl border border-fj-neutral-200 bg-white p-5 shadow-sm sm:p-7">
              <p
                className="font-fj-mono font-medium uppercase text-[#B23E13]"
                style={{ fontSize: '11px', letterSpacing: '0.14em' }}
              >
                Where the AI sits
              </p>
              <ol className="mt-4 space-y-0">
                {HERO_STACK.map((layer, i) => (
                  <li key={layer.t}>
                    {i > 0 && <span aria-hidden="true" className="ml-6 block h-3 w-px bg-fj-neutral-200" />}
                    <div
                      className={`rounded-xl border border-fj-neutral-200 px-4 py-3 ${layer.ours ? 'border-l-[3px] border-l-[#F05A28] bg-white' : 'bg-fj-neutral-50'}`}
                    >
                      <p className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <span className={`font-fj-body text-[0.9375rem] font-semibold ${layer.ours ? 'text-fj-ink' : 'text-fj-neutral-600'}`}>
                          {layer.t}
                        </span>
                        {layer.ours && (
                          <span className="font-fj-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#B23E13]">
                            What we build
                          </span>
                        )}
                      </p>
                      <p className="mt-1 font-fj-body text-[0.8125rem] leading-[1.45] text-fj-neutral-500">{layer.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ul className="mt-5 border-t border-fj-neutral-100 pt-1">
                {HERO_TIMELINES.map((row) => (
                  <li key={row.t} className="pt-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-fj-body text-[0.875rem] font-semibold text-fj-ink">{row.t}</span>
                      <span className="shrink-0 font-fj-body text-[0.875rem] font-bold tabular-nums text-[#B23E13]">{row.w}</span>
                    </div>
                    <span aria-hidden="true" className="relative mt-2 block h-[5px] rounded-full bg-fj-neutral-100">
                      <span
                        className="absolute inset-y-0 rounded-full bg-[#F05A28]"
                        style={{ left: `${(row.from / 12) * 100}%`, width: `${((row.to - row.from) / 12) * 100}%` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
              <div aria-hidden="true" className="mt-1.5 flex justify-between font-fj-mono text-[11px] tabular-nums text-fj-neutral-400">
                <span>Week 0</span>
                <span>6</span>
                <span>12</span>
              </div>
            </div>
          }
        />

        {/* ── 2. TRUST STATS ───────────────────────────────────────────────── */}
        <BigThreeTrustBlock
          variant="statement"
          eyebrow="BY THE NUMBERS"
          headline="An AI integration company with 500+ projects since 2014."
        />

        {/* ── 3. WHAT IS AI INTEGRATION ────────────────────────────────────── */}
        <ServiceExplanation
          eyebrow="AI INTEGRATION EXPLAINED"
          headline="AI integration for business means adding AI to the software you already have."
          lead="Integrating AI into existing software keeps your team in the tools they know. We add the AI through each tool's API, so nothing gets replaced and nobody learns a new login."
          body={
            <>
              <div className="flex flex-wrap gap-2" aria-hidden>
                {[
                  'Generate email drafts in CRM.',
                  'Write product descriptions.',
                  'Classify support tickets.',
                  'Extract document data.',
                  'Score leads automatically.',
                  'Natural-language data queries.',
                ].map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center rounded-full border border-[rgba(240,90,40,0.25)] bg-[rgba(240,90,40,0.08)] px-3 py-1 font-fj-mono font-semibold uppercase text-[#B23E13]"
                    style={{ fontSize: '10px', letterSpacing: '0.10em' }}
                  >
                    {cap}
                  </span>
                ))}
              </div>
              <p>
                Generative AI integration services add models that write, classify, extract and summarize to software you already pay for. Many businesses spend months on AI pilots that never reach daily work. The faster path is simple. Keep the tools your team already knows. Add AI capabilities directly via API. Your sales team stays in HubSpot. Your support team stays in Zendesk. The AI operates automatically behind the scenes. If your store data needs to reach HubSpot first, see our{' '}
                <a href="/services/shopify-hubspot-integration" className="font-semibold underline underline-offset-2 text-[#B23E13]">
                  Shopify HubSpot integration
                </a>
                {' '}service.
              </p>
              <p>
                If the job needs more than one app, answers from your own documents or a custom interface, see our{' '}
                <a href="/services/ai-development" className="font-semibold underline underline-offset-2 text-[#B23E13]">
                  custom AI development services
                </a>
                . If you have not picked the use case yet, start with an{' '}
                <a href="/services/ai-consulting#readiness" className="font-semibold underline underline-offset-2 text-[#B23E13]">
                  AI readiness assessment
                </a>
                . Deciding which framework runs the integration? Our{' '}
                <a href="/comparisons/n8n-vs-langchain-vs-crewai-enterprise" className="font-semibold underline underline-offset-2 text-[#B23E13]">
                  n8n vs LangChain vs CrewAI comparison
                </a>{' '}
                covers when each one fits. For AI integration in healthcare, such as booking appointments directly inside a practice&apos;s EHR system, see our{' '}
                <a href="/services/healthcare-ai-agents" className="font-semibold underline underline-offset-2 text-[#B23E13]">
                  healthcare AI agents
                </a>{' '}
                page.
              </p>

              <div className="grid grid-cols-3 gap-3" aria-hidden>
                {[
                  { value: '1–3wk', label: 'To first integration.' },
                  { value: '500+', label: 'Projects since 2014.' },
                  { value: '97%', label: 'On time or early.' },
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

              <div className="border-l-2 border-[#F05A28] pl-5 py-1" aria-hidden>
                <p
                  className="font-fj-display font-semibold text-fj-ink"
                  style={{ fontSize: '1.1875rem', lineHeight: 1.35, letterSpacing: '-0.02em' }}
                >
                  AI adoption fails when it requires new tools. It succeeds when it enhances existing ones.
                </p>
              </div>
              <p>
                We connect GPT, Claude and specialized models using native APIs. A sales rep gets a personalized email draft with one click in HubSpot. A support agent opens Zendesk to find tickets pre-classified with drafted replies. A Shopify store creates optimized product descriptions upon adding a new SKU. Familiar workflows deliver AI-powered efficiency. If you want the agent built on Anthropic&apos;s models, see our{' '}
                <a href="/services/claude-ai-agent-development" className="font-semibold underline underline-offset-2 text-[#B23E13]">
                  Claude AI agent development
                </a>{' '}
                page.
              </p>

              <div className="grid grid-cols-2 gap-2" aria-hidden>
                {[
                  'HubSpot & Salesforce.',
                  'Shopify & WooCommerce.',
                  'Zendesk & Intercom.',
                  'Custom web apps.',
                  'QuickBooks & Xero.',
                  'Internal databases.',
                ].map((ind) => (
                  <div
                    key={ind}
                    className="flex items-center gap-2.5 rounded-lg border border-fj-neutral-200 bg-white px-3.5 py-2.5"
                  >
                    <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F05A28]" />
                    <p
                      className="font-fj-body font-medium text-fj-neutral-600"
                      style={{ fontSize: '0.8125rem' }}
                    >
                      {ind}
                    </p>
                  </div>
                ))}
              </div>
            </>
          }
          rightSlot={
            <div className="w-full overflow-hidden rounded-2xl border border-fj-neutral-200 bg-white shadow-sm">
              <div className="border-b border-fj-neutral-100 px-7 py-4">
                <p
                  className="font-fj-mono font-medium uppercase text-fj-neutral-400"
                  style={{ fontSize: '11px', letterSpacing: '0.14em' }}
                >
                  How an AI Integration Works
                </p>
              </div>
              <div className="px-7 pt-6 pb-2">
                {([
                  {
                    step: '01',
                    title: 'User triggers an action.',
                    desc: 'A user clicks a button in their current software. Alternatively, a background webhook fires for a new record.',
                  },
                  {
                    step: '02',
                    title: 'Integration fetches context.',
                    desc: 'The system pulls relevant data from your software. This includes contact history, product details, and ticket context.',
                  },
                  {
                    step: '03',
                    title: 'AI model processes and generates.',
                    desc: 'GPT or Claude processes the context. It generates a draft, classification, or extraction using engineered prompts.',
                  },
                  {
                    step: '04',
                    title: 'Output surfaces in your existing UI.',
                    desc: 'The output surfaces directly inside your tool. Staff see a draft email in HubSpot or a tagged ticket in Zendesk.',
                  },
                ] as const).map((item, i, arr) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex shrink-0 flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B23E13] font-fj-mono text-[11px] font-bold text-white">
                        {item.step}
                      </div>
                      {i < arr.length - 1 && (
                        <div
                          className="my-1.5 w-px bg-fj-neutral-200"
                          style={{ minHeight: '28px', flex: '1 0 auto' }}
                        />
                      )}
                    </div>
                    <div className={i < arr.length - 1 ? 'pb-5 pt-0.5' : 'pb-7 pt-0.5'}>
                      <p
                        className="font-fj-body font-semibold text-fj-ink"
                        style={{ fontSize: '0.9375rem', lineHeight: 1.3 }}
                      >
                        {item.title}
                      </p>
                      <p
                        className="mt-1 font-fj-body text-fj-neutral-500"
                        style={{ fontSize: '0.875rem', lineHeight: 1.5 }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-fj-neutral-100 px-7 py-4">
                <p className="font-fj-body text-[0.8125rem] text-fj-neutral-400">
                  Your team uses the same software. The AI is the invisible layer that makes it smarter.
                </p>
              </div>
            </div>
          }
        />

        {/* ── 4. THE PROBLEM (DARK) ─────────────────────────────────────────── */}
        <StrategicDarkSection
          eyebrow="THE PROBLEM"
          headline="Why AI tools go unused, and what integration changes."
          lead="Staff use AI when it shows up inside the tools they already work in, with your own records behind it."
          pillars={[
            {
              title: 'Generic AI tools don\'t know your data',
              body: 'ChatGPT and off-the-shelf AI copilots are powerful but generic. They do not know your customer records, catalog, or internal tone. The result is outputs that need heavy manual editing. Because of that friction, staff abandon generic tools within weeks. Custom AI integration connects language models to your actual database, making outputs reliable from day one.',
            },
            {
              title: 'SaaS AI add-ons charge per seat, forever',
              body: 'Microsoft Copilot and Salesforce Einstein charge monthly seat fees. Intercom Fin charges per conversation. These recurring fees compound quickly. A 20-person team can spend tens of thousands annually on seat add-ons. FactoryJet builds these capabilities into your software for a fixed, one-time price. You only pay raw model usage at provider API rates.',
            },
            {
              title: 'Custom integrations used to require expensive engineering teams',
              body: 'Connecting AI to legacy CRMs or custom databases requires real engineering. It cannot be solved with basic no-code tools. Traditional agencies charge steep ongoing retainers for this work. In contrast, FactoryJet delivers production-grade middleware and prompt engineering at predictable, milestone-paid pricing.',
            },
          ]}
        />

        {/* ── 5. OUR PROCESS ───────────────────────────────────────────────── */}
        <ServiceJourneyRow
          eyebrow="OUR PROCESS"
          headline="Our AI integration consulting process, in four stages"
          lead="One integration goes live in 1 to 3 weeks, builds across 3 to 5 tools take 4 to 6 weeks, and enterprise builds with fine-tuned models take 8 to 12. You see a live demo inside your own software every week."
          stages={INTEGRATION_JOURNEY_STAGES}
          closingNote="4 STAGES · 1–12 WEEKS DEPENDING ON SCOPE · WEEKLY DEMOS THROUGHOUT"
        />

        {/* ── 6. INTEGRATION TYPES ─────────────────────────────────────────── */}
        <IndustriesGrid
          variant="cards"
          eyebrow="WHAT WE BUILD"
          headline="Six AI integration solutions we build"
          lead="Six ways AI connects to the tools you already run, from AI CRM integration to natural-language database queries. Each one gets custom prompt engineering and clean APIs."
          sectors={INTEGRATION_TYPES}
        />

        {/* ── 6.5. INTEGRATION ARCHITECTURE & CODE CONNECTIONS ──────────── */}
        <section className="bg-white py-14 md:py-20 border-t border-b border-fj-neutral-200">
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#B23E13]">
              API & MIDDLEWARE ARCHITECTURE
            </p>
            <h2 className="fj-display mt-3.5 text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-fj-ink">
              Enterprise AI integration: middleware and secure API connectors
            </h2>
            <p className="mt-4 max-w-[760px] font-fj-body text-base leading-relaxed text-fj-neutral-600">
              We design production middleware connecting language models to your operational software.
              Our pipelines follow official{' '}
              <a
                href="https://platform.openai.com/docs/guides/function-calling"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2 text-[#B23E13]"
              >
                OpenAI Function Calling APIs
              </a>{' '}
              and{' '}
              <a
                href="https://docs.anthropic.com/en/docs/build-with-claude/tool-use"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2 text-[#B23E13]"
              >
                Anthropic Claude Tool Use
              </a>
              . Every connection enforces strict JSON schemas and role permissions, and every request is logged.
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col rounded-2xl border border-fj-neutral-200 bg-fj-cream p-5">
                <img
                  src="/images/us/services/hero-ai-integration.webp"
                  alt="Enterprise AI API integration connecting CRM and ERP databases"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-48 w-full rounded-xl object-cover border border-fj-neutral-200 shadow-sm"
                />
                <h3 className="fj-display mt-4 text-lg font-bold text-fj-ink">CRM & ERP Data Sync</h3>
                <p className="mt-2 font-fj-body text-sm text-fj-neutral-600">
                  Bi-directional data pipelines synchronizing HubSpot, Salesforce, NetSuite, and QuickBooks with AI models.
                  {' '}For NetSuite, Odoo and SAP Business One specifics, read{' '}
                  <a
                    href="/blog/ai-agents-erp-netsuite-odoo-sap-business-one-2026"
                    className="font-semibold underline underline-offset-2 text-[#B23E13]"
                  >
                    AI agents inside NetSuite, Odoo and SAP Business One
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-fj-neutral-200 bg-fj-cream p-5">
                <img
                  src="/images/us/services/hero-ai-workflow.webp"
                  alt="Automated AI workflow and asynchronous background processing queue"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-48 w-full rounded-xl object-cover border border-fj-neutral-200 shadow-sm"
                />
                <h3 className="fj-display mt-4 text-lg font-bold text-fj-ink">Asynchronous Event Queues</h3>
                <p className="mt-2 font-fj-body text-sm text-fj-neutral-600">
                  High-throughput background jobs handling document processing, ticket routing, and automated email drafting.
                </p>
              </div>

              <div className="flex flex-col rounded-2xl border border-fj-neutral-200 bg-fj-cream p-5">
                <img
                  src="/images/us/services/ai-integration-in-app-side-panel.webp"
                  alt="A woman at a desk turning from a wide monitor that shows an app window with a side panel of chat bubbles"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-48 w-full rounded-xl object-cover object-top border border-fj-neutral-200 shadow-sm"
                />
                <h3 className="fj-display mt-4 text-lg font-bold text-fj-ink">In-App Native Interfaces</h3>
                <p className="mt-2 font-fj-body text-sm text-fj-neutral-600">
                  Embedded chrome extensions, sidebar copilots, and modal assistants operating directly in your daily tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 6.6. MID-PAGE CTA ── */}
        <MidPageCTA
          headline="Name the tool and the task. We will say how AI connects to it."
          sub="Tell us which CRM, store or help desk you use and one task your team repeats every day. We reply with how an agent would connect through that tool's API, what a person still approves, and a fixed quote if there is work for us."
          label="Scope my AI integration"
        />

        {/* ── 7. MARKET STATS ──────────────────────────────────────────────── */}
        <div className="bg-fj-neutral-50">
          <BoringStatsRow stats={MARKET_STATS} align="center" />
        </div>

        {/* ── 9. ROI STATS ─────────────────────────────────────────────────── */}
        <div className="bg-fj-neutral-50">
          <BoringStatsRow stats={ROI_STATS} align="center" />
        </div>

        {/* ── 10. COMPARISON TABLE ─────────────────────────────────────────── */}
        <ComparisonTable
          eyebrow="HOW WE COMPARE"
          headline="Choosing an AI integration agency, a SaaS add-on or an in-house developer"
          lead="Cost, capability and timeline across your four options. An AI agent integration platform or SaaS add-on bills per seat or per conversation every month; FactoryJet builds the integration once at a fixed price and hands you the code."
          columns={COMPARISON_COLUMNS}
          rows={COMPARISON_ROWS}
        />

        {/* ── 11. PRICING ──────────────────────────────────────────────────── */}
        <div id="pricing">
          <PricingTiers
            eyebrow="PRICING"
            headline="Fixed-Price AI Integration. You Own the Code."
            lead="Three tiers based on the number of systems and complexity of integration. Every tier includes custom prompt engineering, code ownership, and defect cover after launch."
            tiers={PRICING_TIERS}
            footnote="AI model API costs go directly to the provider. No FactoryJet platform fees after delivery."
          />
        </div>

        {/* ── 12. WHY FACTORYJET (DARK) ─────────────────────────────────────── */}
        <StrategicDarkSection
          eyebrow="WHY FACTORYJET"
          headline="We connect AI to your real tools. Not to a polished demo."
          lead="We bring 12 years of production experience for US businesses. We understand legacy APIs, undocumented fields, and irregular data. We build integrations that work reliably in that reality."
          pillars={[
            {
              title: 'Prompt engineering written for your data',
              body: 'An AI integration is only as good as the prompts behind it. Generic prompts give weak outputs your team will ignore. We invest heavily in prompt engineering. We build prompts that know your products, brand tone, and business rules. Every delivery includes a prompt library so you see how the AI is guided.',
            },
            {
              title: 'We know your software stack',
              body: 'We have integrated AI into HubSpot, Shopify, Salesforce, Zendesk, QuickBooks, and custom web applications. We know the API quirks, rate limits, and webhook behaviors. We do not learn your stack on your dime. Instead, we bring seasoned experience directly to your build.',
            },
            {
              title: 'No vendor lock-in. You own everything.',
              body: 'We use no proprietary platforms and no recurring middleware fees. We deliver complete integration code, credentials, and full documentation. You also receive a prompt library you can edit directly. If you take work in-house later, you retain full ownership of every asset.',
            },
          ]}
        />

        {/* ── 13. FAQ ──────────────────────────────────────────────────────── */}
        <FAQ
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          headline="Questions about integrating AI into existing software"
          lead="The questions US buyers ask us and AI assistants most often, answered in plain words."
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        {/* ── 14. FINAL CTA ─────────────────────────────────────────────────── */}
        <div id="final-cta">
          <FinalCTA
            variant="dark"
            eyebrow="READY TO ADD AI TO YOUR STACK"
            headline="Book a 30-Minute AI Integration Strategy Call"
            sub="We will audit your software stack and pinpoint high-value integration opportunities. You get a fixed-price estimate before committing to anything."
            primaryCta={{ label: 'Get a Quote', modal: true, region: 'us' }}
            secondaryCta={{ label: 'See All AI Services', href: '/services' }}
            objectionHandler="Free call, fixed price per phase, no hidden fees."
          />
        </div>

      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}

