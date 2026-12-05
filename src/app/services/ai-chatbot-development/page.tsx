import type { Metadata } from 'next';
import Image from 'next/image';
import { usServiceAlternates } from '@/data/hreflangMap';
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

/* ─────────────────────────────────────────────────────────────────────────────
   SEO / Metadata
───────────────────────────────────────────────────────────────────────────── */

const PAGE_TITLE = 'AI Chatbot Development Services in the USA | FactoryJet';
const PAGE_DESCRIPTION =
  'AI chatbot development services for US businesses: custom chatbots for support, leads and booking, first bot live in 2 to 3 weeks, fixed price in writing.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: 'https://factoryjet.com/services/ai-chatbot-development',
    images: [
      {
        url: 'https://factoryjet.com/images/us/services/hero-ai-chatbot.webp',
        width: 1200,
        height: 800,
        alt: 'FactoryJet AI chatbot development services for US businesses',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['https://factoryjet.com/images/us/services/hero-ai-chatbot.webp'],
  },
  alternates: {
    canonical: 'https://factoryjet.com/services/ai-chatbot-development',
    languages: usServiceAlternates['ai-chatbot-development'],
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
const PAGE_MODIFIED = '2026-12-05';
const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://factoryjet.com/services/ai-chatbot-development#webpage',
  url: 'https://factoryjet.com/services/ai-chatbot-development',
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'AI Chatbot Development Services',
  provider: {
    '@type': 'Organization', '@id': 'https://factoryjet.com/#organization',
    name: 'FactoryJet',
    url: 'https://factoryjet.com',
  },
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  serviceType: 'AI Chatbot Development',
  description:
    'Custom AI chatbot development for US small and medium businesses. Specializing in customer support chatbots, lead generation bots, e-commerce assistants, and appointment booking chatbots built on GPT-4o and Claude.',
  offers: [
    {
      '@type': 'Offer',
      name: 'Starter AI Chatbot',
      description: 'Single-purpose AI chatbot for one focused use case, customer support or lead capture.',
    },
    {
      '@type': 'Offer',
      name: 'Growth Chatbot Platform',
      description: 'Multi-intent AI chatbot with CRM integration, live handoff, and conversation dashboard.',
    },
    {
      '@type': 'Offer',
      name: 'Enterprise Chatbot System',
      description: 'Custom AI chatbot with fine-tuning, multi-channel deployment, and enterprise integrations.',
    },
  ],
  
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How FactoryJet builds your AI chatbot solution',
  description: 'Our process for delivering this work, typically 2 to 5 weeks depending on scope.',
  // Aligned 2026-08-04 to the timeline this page actually states (2 to 5 weeks).
  // 7-day delivery is real for standard website builds, but this page's own
  // process section says 2 to 5 weeks, so P7D contradicted the visible content.
  totalTime: 'P35D',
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
      text: 'We test across edge cases, optimize for accuracy and latency, and add monitoring and alerting.',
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
  { name: 'AI Chatbot Development', url: 'https://factoryjet.com/services/ai-chatbot-development' },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': 'https://factoryjet.com/services/ai-chatbot-development#breadcrumb',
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

const CHATBOT_TYPES = [
  {
    name: 'Customer Support Chatbot',
    description:
      'Handles your top 60–70% of support questions automatically. Pulls live order data, return policies, and product specs. Routes complex queries to human agents with full conversation history.',
    example: 'Example: an order question is answered from live store data, and anything unclear goes to a person.',
    linkLabel: 'See how it works',
    linkHref: '/contact',
  },
  {
    name: 'Lead Generation Chatbot',
    description:
      'Engages website visitors the moment they land. Qualifies prospects with smart interactive questions. Collects contact details and books meetings directly into your calendar.',
    example: 'Example: a visitor answers two questions and books a call straight into your calendar.',
    linkLabel: 'Start a conversation',
    linkHref: '/contact',
  },
  {
    name: 'E-Commerce Chatbot',
    description:
      'Our customer support AI chatbot development service for ecommerce connects the bot to your Shopify or WooCommerce store. It answers product questions, tracks orders in real time and handles return requests without a person stepping in.',
    example: 'Example: "where\'s my order?" is answered with the live tracking status.',
    linkLabel: 'See pricing',
    linkHref: '#pricing',
  },
  {
    name: 'Appointment Booking Chatbot',
    description:
      'Checks real-time calendar availability and qualifies prospects. Confirms appointments automatically without email delays. Connects with Google Calendar, Calendly, and Acuity.',
    example: 'Example: an after-hours request is checked against your calendar and confirmed.',
    linkLabel: 'Book a strategy call',
    linkHref: '/contact',
  },
  {
    name: 'Internal Knowledge Chatbot',
    description:
      'Trained on your SOPs, company handbooks, and internal documentation. Answers employee questions from verified company knowledge, with the source document linked.',
    example: 'Example: "where do I find X?" is answered from your own handbook, with the source linked.',
    linkLabel: 'Learn more',
    linkHref: '/contact',
  },
  {
    name: 'Multi-Channel AI Chatbot',
    description:
      'One centralized backend connects your website, WhatsApp Business, and SMS. Delivers consistent responses across every channel. Includes unified analytics and shared conversation records.',
    example: 'Build once, deploy everywhere. No per-channel rebuild cost.',
    linkLabel: 'Get a free assessment',
    linkHref: '/contact',
  },
];

/* Hero card: launch time by scope. Figures come from this page's own FAQ
   "How long does it take to build and launch an AI chatbot?" (2 to 3, 4 to 5
   and 6 to 10 weeks). Bars are decorative; the facts are the text. */
const HERO_SCOPES = [
  { scope: 'Single-purpose chatbot', detail: 'One job: support answers, lead capture or booking.', weeks: '2–3 weeks', from: 0, to: 3 },
  { scope: 'Multi-intent chatbot with CRM', detail: 'Support, leads and booking in one bot, linked to HubSpot or Salesforce.', weeks: '4–5 weeks', from: 0, to: 5 },
  { scope: 'Enterprise chatbot system', detail: 'Fine-tuning, several channels, ERP and CRM integration.', weeks: '6–10 weeks', from: 0, to: 10 },
] as const;

const CHATBOT_JOURNEY_STAGES: ServiceJourneyStage[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'A 45-minute call where we map your top support questions, review your existing documentation, identify the highest-value chatbot use case, and define what success looks like before we build anything.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'We design the conversation flows, define escalation logic, plan integrations, and choose the right model. You approve the design doc before a line of code is written.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Engineering the chatbot against your stack with weekly demos. You see the bot working with real questions during the build, not just at the end. Feedback is incorporated before we move to the next phase.',
  },
  {
    number: '04',
    title: 'Test & Tune',
    description:
      'We run the bot through hundreds of real customer questions, fix incorrect answers, tighten escalation thresholds, and tune the prompt until it performs reliably. No edge case left untested.',
  },
  {
    number: '05',
    title: 'Deploy & Train',
    description:
      'Your AI chatbot solution goes live with monitoring, a conversation dashboard, and a recorded training session for your team. Defects are fixed inside the build price for an agreed cover period. Your code, your data, your call on what happens next.',
  },
];

const ROI_STATS = [
  {
    value: '2–3 wks',
    label: 'to launch a single-purpose chatbot, confirmed in discovery',
    microcopy: 'a working chatbot on your own questions before you sign',
    categoryLabel: 'FIRST BOT LIVE',
  },
  {
    value: '<5s',
    label: 'chatbot response time vs. hours for a human agent',
    microcopy: 'speed is the single biggest driver of lead close rates',
    categoryLabel: 'RESPONSE SPEED',
  },
  {
    value: '97%',
    label: 'of FactoryJet projects delivered on time or early',
    microcopy: 'fixed price per phase, paid in milestones, code owned by you',
    categoryLabel: 'ON-TIME DELIVERY',
  },
];

const MARKET_STATS = [
  {
    value: '67%',
    label: 'of US consumers used an AI chatbot for customer support in the past year',
    microcopy: 'Drift Conversational Marketing Report 2024',
    categoryLabel: 'CONSUMER ADOPTION',
  },
  {
    value: '3×',
    label: 'faster lead response via chatbot vs. email, directly correlated to higher close rates',
    microcopy: 'Harvard Business Review Lead Response Study',
    categoryLabel: 'LEAD CONVERSION',
  },
  {
    value: '24%',
    label: 'annual growth rate of the US chatbot market, projected through 2027',
    microcopy: 'Grand View Research 2024',
    categoryLabel: 'MARKET GROWTH',
  },
];

const COMPARISON_COLUMNS = [
  { label: 'FactoryJet', isFactoryJet: true },
  { label: 'Traditional Agency' },
  { label: 'DIY Tool (Intercom, Drift)' },
  { label: 'Freelancer' },
] as const;

const COMPARISON_ROWS = [
  {
    feature: 'Pricing model.',
    values: [
      'Fixed-price, one-time',
      'Enterprise budgets',
      'Ongoing SaaS fees',
      'Hourly, variable',
    ],
  },
  {
    feature: 'Delivery timeline.',
    values: ['2–3 weeks', '2–4 months', 'Days (limited capability)', '3–6 weeks (unreliable)'],
  },
  {
    feature: 'Custom CRM / system integration.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="diy" kind="partial" />,
      <CompareIcon key="fl" kind="partial" />,
    ],
  },
  {
    feature: 'Live handoff to human agents.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="diy" kind="yes" />,
      <CompareIcon key="fl" kind="partial" />,
    ],
  },
  {
    feature: 'Multi-channel (web + WhatsApp + SMS).',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="diy" kind="partial" />,
      <CompareIcon key="fl" kind="no" />,
    ],
  },
  {
    feature: 'You own the code outright.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="diy" kind="no" />,
      <CompareIcon key="fl" kind="yes" />,
    ],
  },
  {
    feature: 'No ongoing SaaS fees.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="yes" />,
      <CompareIcon key="diy" kind="no" />,
      <CompareIcon key="fl" kind="yes" />,
    ],
  },
  {
    feature: 'Defects fixed inside the build price.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="partial" />,
      <CompareIcon key="diy" kind="no" />,
      <CompareIcon key="fl" kind="no" />,
    ],
  },
  {
    feature: '12+ years of SMB domain experience.',
    values: [
      <CompareIcon key="fj" kind="yes" />,
      <CompareIcon key="us" kind="no" />,
      <CompareIcon key="diy" kind="no" />,
      <CompareIcon key="fl" kind="partial" />,
    ],
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    priceRange: 'Scoped to your build',
    description:
      'One focused AI chatbot for your highest-impact use case. Perfect for businesses adding their first chatbot to handle a single workflow.',
    features: [
      'Single-intent chatbot (support, lead capture, or booking).',
      'Trained on your FAQs, docs, or product catalog.',
      'Website embed widget included.',
      'GPT-4o or Claude as the underlying model.',
      'Admin panel to review conversations.',
      'Live handoff to your email or Slack.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Get a Quote', modal: true as const, region: 'us' as const },
  },
  {
    name: 'Growth',
    priceRange: 'Most common scope',
    description:
      'A multi-intent chatbot with deep integrations and a conversation management dashboard, the scope most US small businesses choose.',
    features: [
      'Multi-intent chatbot (support + lead gen + booking in one).',
      'CRM integration (HubSpot, Salesforce, Pipedrive, or Zoho).',
      'Live data pulls (order status, inventory, calendar).',
      'Conversation analytics dashboard.',
      'Multi-channel (website + WhatsApp or SMS).',
      'Smart escalation with full transcript handoff.',
      'Team training session and documentation.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Get a Custom Quote', modal: true as const, region: 'us' as const },
    popular: true,
  },
  {
    name: 'Enterprise',
    priceRange: 'Custom scope',
    description:
      'Our enterprise AI chatbot development service: a fully custom chatbot with fine-tuning, multi-language support, enterprise integrations and a dedicated engineering partner.',
    features: [
      'Custom LLM fine-tuning on your proprietary content.',
      'Multi-language support (auto-detect and respond).',
      'All channels deployed simultaneously.',
      'Enterprise CRM and ERP integration.',
      'Private cloud deployment option.',
      'Advanced analytics with conversion attribution.',
      'Dedicated engineering point of contact.',
      'Defects fixed inside the build price for an agreed cover period.',
    ],
    cta: { label: 'Schedule an Enterprise Call', modal: true as const, region: 'us' as const },
  },
] as const;

/* ─── Chatbot layers table (section 9C) ──────────────────────────────────────
   Ported 2026-09-17 from the retired duplicate chatbot page (301 to this URL).
   Tool names only; capability wording checked that day against pgvector's
   README and Anthropic's tool use documentation. */
const CHATBOT_LAYERS = [
  {
    layer: 'Language model',
    does: 'Reads the customer message and writes the reply in plain language.',
    tools: 'Claude, GPT-4o, or Gemini, chosen per project',
  },
  {
    layer: 'Knowledge retrieval',
    does: 'Finds the right passages in your documents before the model answers, so replies come from your policies instead of a guess.',
    tools: 'pgvector (vector search inside Postgres) or Pinecone',
  },
  {
    layer: 'Tool calls',
    does: 'Looks up live data or takes an approved action, such as checking an order or booking a slot.',
    tools: 'Function calling into Shopify, HubSpot, Zendesk, Stripe, or Google Calendar',
  },
  {
    layer: 'Channels',
    does: 'Carries the conversation to the places customers already use.',
    tools: 'Website widget, SMS through Twilio, WhatsApp Business Platform',
  },
  {
    layer: 'Guardrails and handoff',
    does: 'Decides when to stop and passes the chat to a person with the full transcript.',
    tools: 'Escalation rules in code, handoff to Zendesk, Slack, or email',
  },
] as const;

/* ─── FAQ categories ─────────────────────────────────────────────────────── */
const FAQ_CATEGORIES = [
  { key: 'what-is',    label: 'What Is AI Chatbot Dev' },
  { key: 'process',   label: 'Process & Timeline' },
  { key: 'pricing',   label: 'Pricing & ROI' },
  { key: 'technical', label: 'Technical & Integrations' },
  { key: 'trust',     label: 'Trust & Results' },
];

/* ─── FAQ items: conversational Q-A pairs, AI-citation optimized ────── */
/* 5 were ported 2026-09-17 from the retired duplicate chatbot page (now a 301
   to this URL). Facts fetch-verified that day: 47 CFR 64.1200 on eCFR, FCC
   rulings FCC 24-17 and FCC 24-24, WhatsApp Business Platform pricing docs, and
   Anthropic's embeddings and evaluation guides. */
const FAQ_ITEMS = [

  /* ── What Is AI Chatbot Development ── */
  {
    category: 'what-is',
    question: 'What is AI chatbot development?',
    answer:
      'AI chatbot development creates conversational software for real-time text interactions. It answers questions, qualifies leads, and books appointments using models like GPT-4o and Claude. Unlike rigid bots, AI assistants understand natural phrasing and improve as you tune them.',
  },
  {
    category: 'what-is',
    question: 'How is an AI chatbot different from a basic website chat widget?',
    answer:
      'Basic chat widgets route messages to human reps or show static FAQs. AI chatbots understand actual intent and pull live data from your CRM or inventory. They resolve up to 70% of routine questions without involving your team.',
  },
  {
    category: 'what-is',
    question: 'What kinds of chatbots does FactoryJet build?',
    answer:
      'FactoryJet builds five core chatbot types. These include Customer Support, Lead Generation, E-Commerce, Appointment Booking, and Internal Knowledge bots. Each system connects directly to your existing software tools.',
  },
  {
    category: 'what-is',
    question: 'Which AI models power FactoryJet chatbots?',
    answer:
      'We deploy OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, and Google Gemini based on your goals. Orchestration relies on LangChain, Botpress, and Voiceflow. We choose the model that best fits your workflow and budget.',
  },
  {
    category: 'what-is',
    question: 'What is the difference between an AI chatbot and a scripted chatbot?',
    answer:
      'A scripted chatbot follows a fixed decision tree of buttons and keywords. It works until a customer phrases something the script did not expect, then it loops or gives up. An AI chatbot uses a language model to understand the question in plain words, answers from your own documents, and can check live data such as order status. Scripts cost less to run and behave the same way every time, so they still fit simple menus.',
  },

  {
    category: 'what-is',
    question: 'What is the difference between a chatbot and an AI agent?',
    answer:
      'An AI chatbot answers questions; an AI agent completes tasks. A chatbot replies inside the conversation, from your documents and live data such as an order status. An agent works toward a goal across several tools, for example reading your CRM, updating a ticket and sending a follow-up email. Many businesses run both: the chatbot handles first questions on the website and passes qualified chats to an agent. We build agents on our AI agent development page. If you want an AI chatbot for customer service that also updates tickets and refunds, see our AI customer service agent page. Our guide AI chatbots vs AI agents compares the two side by side.',
    answerContent: (
      <>
        {'An AI chatbot answers questions; an AI agent completes tasks. A chatbot replies inside the conversation, from your documents and live data such as an order status. An agent works toward a goal across several tools, for example reading your CRM, updating a ticket and sending a follow-up email. Many businesses run both: the chatbot handles first questions on the website and passes qualified chats to an agent. We build agents on our '}
        <a href="/services/ai-agent-development" className="text-[#B23E13] underline font-medium">AI agent development</a>
        {' page. If you want an AI chatbot for customer service that also updates tickets and refunds, see our '}
        <a href="/services/ai-customer-support-agents" className="text-[#B23E13] underline font-medium">AI customer service agent</a>
        {' page. Our guide '}
        <a href="/blog/ai-chatbots-vs-ai-agents-business" className="text-[#B23E13] underline font-medium">AI chatbots vs AI agents</a>
        {' compares the two side by side.'}
      </>
    ),
  },
  {
    category: 'what-is',
    question: 'Conversational AI vs chatbot: what is the difference?',
    answer:
      'Conversational AI is the wider field: software that understands people and replies in plain language, by text or by voice. A chatbot is one of the most common conversational AI examples; AI receptionists and AI call center agents that answer the phone are others. When you weigh chatbots vs conversational AI platforms, compare the channel (text or voice) and how much the system must do inside your own tools, such as checking an order or booking a slot.',
    answerContent: (
      <>
        {'Conversational AI is the wider field: software that understands people and replies in plain language, by text or by voice. A chatbot is one of the most common conversational AI examples; '}
        <a href="/services/ai-receptionist" className="text-[#B23E13] underline font-medium">AI receptionists</a>
        {' and '}
        <a href="/services/ai-call-center-agents" className="text-[#B23E13] underline font-medium">AI call center agents</a>
        {' that answer the phone are others. When you weigh chatbots vs conversational AI platforms, compare the channel (text or voice) and how much the system must do inside your own tools, such as checking an order or booking a slot.'}
      </>
    ),
  },

  /* ── Process & Timeline ── */
  {
    category: 'process',
    question: 'What does the AI chatbot development process look like?',
    answer:
      'Our build follows five stages. First, we map questions in Discovery. Next, we design conversational logic. Then, we connect your tools in Build. Afterward, we tune responses in Testing. Finally, we launch with full team training and defect cover inside the build price.',
  },
  {
    category: 'process',
    question: 'How long does it take to build and launch an AI chatbot?',
    answer:
      'Single-purpose bots launch in 2 to 3 weeks. Multi-intent chatbots with CRM links take 4 to 5 weeks. Complex enterprise deployments run 6 to 10 weeks. Every timeline is confirmed during discovery before kickoff.',
  },
  {
    category: 'process',
    question: 'Will I see progress during the build, or just get a final delivery?',
    answer:
      'We deliver weekly working demos throughout the build. You test real customer queries early and share feedback. This agile approach prevents surprises on launch day.',
  },
  {
    category: 'process',
    question: 'What happens after the chatbot launches?',
    answer:
      'Defects in the agreed work are fixed inside the build price for a cover period written into your proposal. During that period we monitor conversation logs, tune answer quality and train your staff. After it, support is optional: each change is quoted and approved first, with no monthly minimum, or your team can run it.',
  },
  {
    category: 'process',
    question: 'How does AI chatbot testing work before customers use it?',
    answer:
      'We build a test set from real questions your team already gets, including awkward and off-topic ones. Each answer is graded, automatically where possible, on whether it is correct, whether it used the right source, and whether it handed off when it should. Anthropic, which makes Claude, advises that tests mirror real-world use and include edge cases. We rerun the same set after every prompt or data change.',
  },

  /* ── Pricing & ROI ── */
  {
    category: 'pricing',
    question: 'How much does it cost to develop an AI chatbot?',
    answer:
      'A basic FAQ chatbot costs about $5,000 to $15,000 and a custom AI chatbot $20,000 to $80,000, according to the 2026 pricing guide from CMARIX. AI chatbot development cost moves with the number of intents, integrations and deployment channels. FactoryJet quotes a fixed price per phase in writing before work starts, paid in milestones, with no hidden fees.',
  },
  {
    category: 'pricing',
    question: 'Why is FactoryJet fixed-price, milestone-paid?',
    answer:
      'Our senior engineers bring over 12 years of hands-on expertise. You collaborate directly with developers rather than account managers. This lean model eliminates agency overhead and keeps costs predictable.',
  },
  {
    category: 'pricing',
    question: 'What return on investment can I expect from an AI chatbot?',
    answer:
      'Return comes from support questions answered without a person and from leads answered while they are still on your site. In Discovery we count your repeat questions and current response times, so the business case uses your numbers rather than an industry average.',
  },
  {
    category: 'pricing',
    question: 'Are there ongoing costs after the chatbot is built?',
    answer:
      'Yes. FactoryJet quotes the build, and any support you choose, as fixed prices in writing after a short scoping call. With ongoing support, we can keep managing the servers, AI, APIs and maintenance, so your team does not have to. There is no monthly minimum: each new feature is quoted and approved first.',
  },

  /* ── Technical & Integrations ── */
  {
    category: 'technical',
    question: 'Which systems does AI chatbot integration cover?',
    answer:
      'We integrate with HubSpot, Salesforce, Shopify, WooCommerce, Zendesk, and Google Calendar. We also connect databases like Supabase and PostgreSQL. Any platform with a REST API or webhook can sync with your bot.',
  },
  {
    category: 'technical',
    question: 'Can the chatbot hand off to a human when needed?',
    answer:
      'Yes, live handoff comes standard. When confidence drops or sensitive questions arise, the bot transfers the chat to Slack, Zendesk, or email. Your agents receive the full transcript immediately.',
  },
  {
    category: 'technical',
    question: 'Can I deploy the chatbot on WhatsApp or SMS as well as my website?',
    answer:
      'Yes. One backend deploys to your website, WhatsApp, and SMS via Twilio. You get consistent responses across all channels. A unified dashboard displays every conversation in one place.',
  },
  {
    category: 'technical',
    question: 'Do I need a developer to manage the chatbot after launch?',
    answer:
      'No developer is required. An intuitive admin panel lets your team update FAQs, tune answers, and inspect transcripts. If an external API changes, our support team handles the update for you.',
  },
  {
    category: 'technical',
    question: 'How do you train a chatbot on our own documents?',
    answer:
      'Usually we do not retrain the model at all. We split your documents into short passages and turn each one into an embedding, a list of numbers that captures meaning. When a question arrives, the bot finds the closest passages and answers from them. This method is called retrieval augmented generation (RAG). It cuts down on made-up answers but does not remove them, so we test it and keep a human handoff in place.',
  },
  {
    category: 'technical',
    question: 'Can the chatbot message customers first, not just reply?',
    answer:
      'Yes, when an event triggers it, such as a shipped order or an appointment reminder. Each channel sets its own rules. On WhatsApp, a business can send free-form messages for 24 hours after a customer writes in, and only template messages outside that window. In the US, automated marketing texts also need prior express written consent from the customer, and opt-out requests must be honored.',
  },

  /* ── Trust & Results ── */
  {
    category: 'trust',
    question: 'Is customer data safe with an AI chatbot?',
    answer:
      'We use direct APIs with strict least-privilege permissions. For regulated sectors, we mask sensitive PII and configure private LLM instances. You retain complete ownership of all conversation records.',
  },
  {
    category: 'trust',
    question: 'Can an AI chatbot handle multiple languages?',
    answer:
      'Yes. Advanced models like GPT-4o and Claude process over 50 languages natively. The assistant automatically detects user language and replies accurately. Multi-language support (auto-detect and respond) is part of the Enterprise scope.',
  },
  {
    category: 'trust',
    question: 'Should I use a no-code chatbot tool like Intercom Fin or hire developers to build one?',
    answer:
      'Tools like Intercom Fin are faster to switch on. Fin bills per outcome, and its data connectors can reach other systems that have an API. FactoryJet builds a custom chatbot tailored to your tech stack instead. You own the code outright and pay no platform fees after delivery, only your own model and hosting costs. We build custom chatbots, so weigh this answer with that interest in mind.',
  },
  {
    category: 'trust',
    question: 'What results have other businesses gotten from FactoryJet chatbots?',
    answer:
      'We have delivered AI and CRM integrations, including HubSpot and Salesforce work, and a live AI agent for a US law firm that checks published news and police sources and emails the firm. We share the cases that match your use case on the discovery call, and we measure results on your own questions rather than quote averages.',
  },
  {
    category: 'trust',
    question: 'How is FactoryJet different from other AI development agencies?',
    answer:
      'We differ in three ways. First, our projects are fixed-price and milestone-paid. Second, you work directly with engineers without account manager delays. Third, we have delivered 500+ projects since 2014.',
  },
  {
    category: 'trust',
    question: 'Do SMS and voice chatbots have to follow TCPA rules?',
    answer:
      'Yes. Under the Telephone Consumer Protection Act (TCPA), the FCC treats a text sent with an autodialer as a call. In 2024 it also ruled that AI-generated voices count as artificial voices, so those calls need prior express consent from the person being called. Automated marketing calls and texts need prior express written consent. People can opt out in any reasonable way, and the request must be honored within ten business days.',
  },

  {
    category: 'trust',
    question: 'Where can I hire AI chatbot developers?',
    answer:
      'Start with FactoryJet, a chatbot app development company that builds custom AI chatbots at a fixed price per phase and shows you a working bot on your own questions before you sign. Our guide on how to hire an AI agent developer sets out three routes: a marketplace such as Upwork for a freelancer, a recruiter or job post for an employee, or a development firm for a fixed-scope build. Whichever route you pick, hire AI chatbot developers who test on your real questions and hand over the code.',
    answerContent: (
      <>
        {'Start with FactoryJet, a chatbot app development company that builds custom AI chatbots at a fixed price per phase and shows you a working bot on your own questions before you sign. Our guide on '}
        <a href="/blog/how-to-hire-an-ai-agent-developer-2026" className="text-[#B23E13] underline font-medium">how to hire an AI agent developer</a>
        {' sets out three routes: a marketplace such as Upwork for a freelancer, a recruiter or job post for an employee, or a development firm for a fixed-scope build. Whichever route you pick, hire AI chatbot developers who test on your real questions and hand over the code.'}
      </>
    ),
  },
  {
    category: 'technical',
    question: 'Can an AI chatbot replace the contact form on a law firm website?',
    answer:
      'Yes. A lead generation chatbot can sit where the contact form was and ask the visitor two or three qualifying questions, such as the type of matter. It collects contact details and books a consultation straight into the firm calendar, day or night. Anything sensitive, or any question that needs legal advice, goes to a person with the full transcript. We build intake agents for law firms on our legal AI agents page.',
    answerContent: (
      <>
        {'Yes. A lead generation chatbot can sit where the contact form was and ask the visitor two or three qualifying questions, such as the type of matter. It collects contact details and books a consultation straight into the firm calendar, day or night. Anything sensitive, or any question that needs legal advice, goes to a person with the full transcript. We build intake agents for law firms on our '}
        <a href="/services/legal-ai-agents" className="text-[#B23E13] underline font-medium">legal AI agents</a>
        {' page.'}
      </>
    ),
  },

  // ── Choosing an agency: money-query coverage, added 2026-06-11 ──
  {
    category: 'what-is',
    question: 'Who is the best AI chatbot development company in USA?',
    answer:
      'FactoryJet delivers custom chatbots with full code ownership and milestone pricing. When evaluating agencies, check whether they train on your data, provide live human handoff, and give you full code ownership.',
  },
  {
    category: 'pricing',
    question: 'How much does an AI chatbot cost in USA?',
    answer:
      'In North America, chatbot development usually costs $50,000 to $200,000 or more, according to CMARIX, which puts a basic FAQ bot at $5,000 to $15,000. One-time custom chatbot builds move with the number of intents and systems. FactoryJet quotes every project with a fixed price after discovery.',
  },

  // ── Open buyer cost questions (build wording, subscription wording), added 2026-10-10 ──
  // Prices read 2026-10-09 on clutch.co/developers/artificial-intelligence/chatbots,
  // cmarix.com/blog/ai-chatbot-development-cost, intercom.com/pricing,
  // zendesk.com/pricing and tidio.com/pricing. Re-read before changing a figure.
  {
    category: 'pricing',
    question: 'How much would it cost to build an AI chatbot?',
    answer:
      'A focused build or proof of concept (a small first version) starts at a $1,000 to $10,000 minimum, and an enterprise-grade system runs $100,000 to $250,000 or more, according to the chatbot companies page on Clutch, read on 9 October 2026. Clutch names four cost drivers: generative AI versus a simpler scripted flow, the number of systems the bot connects to, how much of your own data it must learn from, and compliance needs.',
  },
  {
    category: 'pricing',
    question: 'How much does an AI chat bot cost?',
    answer:
      'A ready-made AI chat bot is billed by usage. On the vendor pricing pages we read on 9 October 2026, Intercom charges $0.99 per outcome for its Fin agent, Zendesk lists pay-as-you-go automated resolutions at $2.00 each, and Tidio sells its Lyro agent from $32.50 a month for 50 conversations on annual billing. Helpdesk seats cost extra on some plans. If the bot only answers from your help articles, a subscription is the cheaper place to start. A custom build is a one-time project for a bot that must act inside your own systems, such as checking an order.',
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

export default function AIChatbotDevelopmentPage() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        id="ai-chatbot-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        id="ai-chatbot-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id="ai-chatbot-howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        id="ai-chatbot-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteHeader
        navLinks={[
          { label: 'Services', href: '/services' },
          { label: 'AI Chatbots', href: '/services/ai-chatbot-development' },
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
        formSlot={<HeroInlineForm region="us" source="us_services_ai_chatbot_development_hero" />}
          eyebrow="AI CHATBOT DEVELOPMENT · USA"
          headline="AI chatbot development company for US businesses"
          lead="FactoryJet is an AI chatbot development company for US businesses that builds custom AI chatbots for customer support, lead generation, e-commerce and appointment booking. Each bot answers from your own documents, checks live data in tools like Shopify, HubSpot and Google Calendar, and hands anything unclear to a person. You see it work on your own questions before you sign."
          secondaryCta={{ label: 'See Pricing', href: '#pricing' }}
          trustItems={[
            '500+ projects since 2014',
            'First bot live in 2–3 weeks',
            'Fixed price, milestone-paid',
          ]}
          rightSlot={
            <div className="rounded-2xl border border-fj-neutral-200 bg-white p-6 shadow-sm sm:p-8">
              <p
                className="font-fj-mono font-medium uppercase text-[#B23E13]"
                style={{ fontSize: '11px', letterSpacing: '0.14em' }}
              >
                LAUNCH TIME BY CHATBOT SCOPE
              </p>
              <p className="mt-3 font-fj-display text-[1.5rem] font-extrabold leading-[1.15] tracking-[-0.03em] text-fj-ink">
                Every timeline is confirmed in discovery, before kickoff.
              </p>
              <ul className="mt-6 space-y-5">
                {HERO_SCOPES.map((row) => (
                  <li key={row.scope}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-fj-body text-[0.9375rem] font-semibold leading-[1.3] text-fj-ink">
                        {row.scope}
                      </p>
                      <p className="shrink-0 font-fj-mono text-[0.75rem] font-medium text-[#B23E13]">
                        {row.weeks}
                      </p>
                    </div>
                    <p className="mt-1 font-fj-body text-[0.8125rem] leading-[1.45] text-fj-neutral-600">
                      {row.detail}
                    </p>
                    <div className="relative mt-2 h-1.5 rounded-full bg-fj-neutral-100" aria-hidden="true">
                      <div
                        className="absolute inset-y-0 rounded-full bg-[#F05A28]"
                        style={{ left: `${row.from * 10}%`, width: `${(row.to - row.from) * 10}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <div
                className="mt-2 flex justify-between font-fj-mono text-[11px] text-fj-neutral-400"
                aria-hidden="true"
              >
                <span>0</span>
                <span>5</span>
                <span>10 weeks</span>
              </div>
              <div className="mt-6 border-t border-fj-neutral-100 pt-5">
                <p className="font-fj-body text-[0.8125rem] leading-[1.5] text-fj-neutral-600">
                  Fixed price per phase in writing. Weekly working demos. You own the code and the conversation data.
                </p>
              </div>
            </div>
          }
        />

        {/* ── 2. TRUST STATS ───────────────────────────────────────────────── */}
        <BigThreeTrustBlock
          variant="statement"
          eyebrow="BY THE NUMBERS"
          headline="500+ projects since 2014. 97% delivered on time or early."
        />

        {/* ── 3. WHAT IS AN AI CHATBOT ─────────────────────────────────────── */}
        <ServiceExplanation
          eyebrow="AI CHATBOTS EXPLAINED"
          headline="What is an AI chatbot for business?"
          lead="An AI chatbot for business reads a customer question in plain words, finds the answer in your own policies and live data, and replies in under 5 seconds. An AI chatbot for small businesses answers around the clock, so a question at 11 p.m. gets the same reply as one at 11 a.m."
          body={
            <>
              <div className="flex flex-wrap gap-2" aria-hidden>
                {[
                  'Answer questions instantly',
                  'Qualify leads 24/7',
                  'Check live order status',
                  'Book appointments',
                  'Route to humans smartly',
                  'Work across channels',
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
                Many businesses already run a live chat widget that pings someone on the team. That widget only sends a notification, and the customer waits for a person. An AI chatbot built on GPT-4o or Claude reads the question, checks your products and policies, and gives a complete answer in under 5 seconds, without your team in the loop.
              </p>

              <div className="grid grid-cols-3 gap-3" aria-hidden>
                {[
                  { value: '24/7', label: 'Always live' },
                  { value: '<5s', label: 'Response time' },
                  { value: '2–3 wks', label: 'First bot live' },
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
                  Speed wins deals. A 5-second response beats a 5-hour email reply every time.
                </p>
              </div>
              <p>
                The ROI case is straightforward. If your team spends 3 hours a day answering the same 15 questions, a chatbot handles those automatically before the first coffee gets poured. If a visitor lands on your pricing page at 11 p.m. and has a question, a chatbot answers it and captures their contact info. A contact form sits there silent. That difference in response speed directly affects your conversion rate, research puts it at 3× better close rates for leads contacted within 5 minutes.
              </p>

              <div className="grid grid-cols-2 gap-2" aria-hidden>
                {[
                  'E-commerce brands',
                  'Healthcare practices',
                  'Real estate teams',
                  'SaaS companies',
                  'Service businesses',
                  'Professional services',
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
                  How an AI Chatbot Works
                </p>
              </div>
              <div className="px-7 pt-6 pb-2">
                {([
                  {
                    step: '01',
                    title: 'Customer sends a message',
                    desc: 'Website widget, WhatsApp, SMS, or Messenger, any channel you deploy to.',
                  },
                  {
                    step: '02',
                    title: 'AI understands the intent',
                    desc: 'GPT-4o or Claude reads the question, even if poorly phrased, and identifies what\'s being asked.',
                  },
                  {
                    step: '03',
                    title: 'Pulls your live data',
                    desc: 'Queries your CRM, Shopify store, calendar, help desk, or any connected tool for the relevant answer.',
                  },
                  {
                    step: '04',
                    title: 'Responds or escalates',
                    desc: 'Sends an accurate answer in seconds, or routes to a human with the full conversation transcript.',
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
                  Full audit trail on every conversation. Nothing happens silently.
                </p>
              </div>
            </div>
          }
        />

        {/* ── 4. THE PROBLEM (DARK) ─────────────────────────────────────────── */}
        <StrategicDarkSection
          eyebrow="THE PROBLEM"
          headline="Your customers expect an answer in seconds. Most small businesses respond in hours, or not at all."
          lead="The gap between businesses with AI chatbots and those without shows up directly in response times, conversion rates, and support costs. The businesses winning right now aren't bigger. They're faster."
          pillars={[
            {
              title: 'Every hour of delay kills your lead',
              body: 'Research shows 78% of customers go with the first business that responds. If a competitor has a chatbot answering in 5 seconds and you\'re waiting for someone to check email, you\'re handing leads away. Response speed is the single biggest factor in close rates, not price, not quality.',
            },
            {
              title: 'Your support team is answering the same 10 questions on repeat',
              body: 'For most small businesses, 60–70% of support tickets are the same questions: order status, refund policy, pricing, availability. An AI chatbot handles all of them automatically, around the clock, without a support ticket ever hitting your queue, freeing your team for work that actually needs a human.',
            },
            {
              title: 'DIY chatbot tools charge you forever and still need manual work',
              body: 'SaaS chatbot tools like Intercom Fin, Drift, or Tidio charge recurring fees and still require your team to write and maintain the knowledge base. FactoryJet builds a chatbot that connects to your actual tools and that you own outright, no monthly seat fees after delivery.',
            },
          ]}
        />

        {/* ── 5. OUR PROCESS ───────────────────────────────────────────────── */}
        <ServiceJourneyRow
          eyebrow="OUR PROCESS"
          headline="AI chatbot development in the USA, live in 2 to 5 weeks"
          lead="Our generative AI chatbot service follows five stages, with a working demo every week, so you test a real chatbot on your own questions during the build."
          stages={CHATBOT_JOURNEY_STAGES}
          closingNote="5 STAGES · 2–5 WEEKS TO LAUNCH · WEEKLY DEMOS THROUGHOUT"
        />

        {/* ── 6. CHATBOT TYPES ─────────────────────────────────────────────── */}
        <IndustriesGrid
          variant="cards"
          eyebrow="WHAT WE BUILD"
          headline="Custom chatbot development services: six types we build"
          lead="Each problem needs its own chatbot design. We build all six types, from a chatbot development service for websites to a store bot for Shopify, and agree which one fits before we start."
          sectors={CHATBOT_TYPES}
        />

        {/* ── 7. MARKET STATS ──────────────────────────────────────────────── */}
        <div className="bg-fj-neutral-50">
          <BoringStatsRow stats={MARKET_STATS} align="center" />
        </div>

        {/* ── 9. ROI STATS ─────────────────────────────────────────────────── */}
        <div className="bg-fj-neutral-50">
          <BoringStatsRow stats={ROI_STATS} align="center" />
        </div>

        {/* ── 9B. ARCHITECTURE & GUARDRAILS ─────────────────────────────────── */}
        <section className="py-16 bg-[#FAFAF7] border-y border-[#E5E5DC]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">
              TECHNICAL FOUNDATIONS
            </p>
            <h2 className="text-3xl font-bold text-[#0F0F12] mb-6">
              Chatbot Architecture, Guardrails &amp; Security Protocols
            </h2>
            <p className="text-base text-[#4A4A45] max-w-3xl mb-10 leading-relaxed">
              Production chatbots require secure retrieval-augmented generation and strict guardrails.
              Our systems pair a high-speed vector database with real-time prompt engineering.
              Every assistant uses function calling to interact with your business APIs safely.
              We also implement token optimization and a fast semantic cache to minimize latency.
              Background jobs rely on modern asynchronous runtimes described in the{' '}
              <a
                href="https://docs.python.org/3/library/asyncio.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B23E13] underline font-medium"
              >
                Python asyncio documentation
              </a>
              . All prompt filters follow established standards from the{' '}
              <a
                href="https://platform.openai.com/docs/guides/safety-best-practices"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B23E13] underline font-medium"
              >
                OpenAI Safety Best Practices
              </a>
              {' '}guide. Automated sentiment analysis flags frustrated users for instant human handoff.
              {' '}Chatbots that answer from your policies are built on the same retrieval (RAG) work described on our{' '}
              <a href="/services/ai-development" className="text-[#B23E13] underline font-medium">
                AI development services
              </a>
              {' '}page. For vendor list prices and published build ranges, read{' '}
              <a href="/blog/ai-chatbot-cost-2026" className="text-[#B23E13] underline font-medium">
                what an AI chatbot costs in 2026
              </a>
              . If you run an online store, see our page on{' '}
              <a href="/services/ecommerce-ai-agents" className="text-[#B23E13] underline font-medium">
                ecommerce chatbot and store agents
              </a>
              .
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-xl border border-[#E5E5DC] shadow-sm">
                <Image
                  src="/images/us/services/ai-agency/service-explanation-tech-stack.webp"
                  alt="AI chatbot technical architecture stack diagram"
                  width={600}
                  height={400}
                  className="rounded-lg object-cover w-full h-auto mb-3"
                />
                <h3 className="font-semibold text-[#0F0F12] text-lg mb-1">Retrieval &amp; Vector Pipeline</h3>
                <p className="text-sm text-[#4A4A45]">
                  High-speed embedding lookup grounds each answer in your verified knowledge sources, which cuts down on made-up answers.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E5E5DC] shadow-sm">
                <Image
                  src="/images/us/services/ai-chatbot-development/illustration-two-desks-phones-laptop.webp"
                  alt="Two desks side by side, one heaped with paper where a man takes a phone call, one clear where a woman works at a laptop"
                  width={600}
                  height={400}
                  className="rounded-lg object-cover w-full h-auto mb-3"
                />
                <h3 className="font-semibold text-[#0F0F12] text-lg mb-1">Guardrails &amp; Safety Checks</h3>
                <p className="text-sm text-[#4A4A45]">
                  Input moderation filters prevent prompt injection and sanitize sensitive customer records before processing.
                </p>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E5E5DC] shadow-sm">
                <Image
                  src="/images/us/services/ai-chatbot-development/team-headset-chat-laptop.webp"
                  alt="Three people at a wooden table, a woman in a headset typing on a laptop that shows chat bubbles while a man points at her screen"
                  width={600}
                  height={400}
                  className="rounded-lg object-cover w-full h-auto mb-3"
                />
                <h3 className="font-semibold text-[#0F0F12] text-lg mb-1">Human Handoff &amp; Analytics</h3>
                <p className="text-sm text-[#4A4A45]">
                  Clean escalation transfers complex conversation threads to live human reps with full context.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 9C. THE BUILD, LAYER BY LAYER ────────────────────────────────────
            Ported 2026-09-17 from the retired duplicate chatbot page (301 to
            this URL). Linked claims fetch-verified that day. */}
        <section className="py-16 bg-white border-b border-[#E5E5DC]">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-sm font-semibold text-[#B23E13] uppercase tracking-widest mb-3">
              THE BUILD, LAYER BY LAYER
            </p>
            <h2 className="text-3xl font-bold text-[#0F0F12] mb-6">
              What a Production AI Chatbot Is Made Of
            </h2>
            <p className="text-base text-[#4A4A45] max-w-3xl mb-8 leading-relaxed">
              A chatbot that answers from your real data is several parts working together, and each part can
              fail on its own. Here is what each layer does, and the tools we usually pick for it.
            </p>

            <div className="overflow-x-auto rounded-xl border border-[#E5E5DC]">
              <table className="w-full min-w-[640px] text-left">
                <caption className="sr-only">
                  The five layers of a production AI chatbot, what each layer does, and the tools commonly used for it
                </caption>
                <thead>
                  <tr className="border-b border-[#E5E5DC] bg-[#FAFAF7]">
                    <th scope="col" className="px-5 py-3 font-fj-mono text-[11px] font-semibold uppercase tracking-widest text-[#4A4A45]">
                      Layer
                    </th>
                    <th scope="col" className="px-5 py-3 font-fj-mono text-[11px] font-semibold uppercase tracking-widest text-[#4A4A45]">
                      What it does
                    </th>
                    <th scope="col" className="px-5 py-3 font-fj-mono text-[11px] font-semibold uppercase tracking-widest text-[#4A4A45]">
                      Tools we usually use
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5DC]">
                  {CHATBOT_LAYERS.map((row) => (
                    <tr key={row.layer} className="bg-white">
                      <th scope="row" className="px-5 py-4 align-top text-sm font-semibold text-[#0F0F12]">
                        {row.layer}
                      </th>
                      <td className="px-5 py-4 align-top text-sm text-[#4A4A45]">{row.does}</td>
                      <td className="px-5 py-4 align-top text-sm text-[#4A4A45]">{row.tools}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-base text-[#4A4A45] max-w-3xl mt-8 leading-relaxed">
              Two details decide how safe the chatbot is. Retrieval runs on embeddings, which are lists of numbers
              that capture what a passage means, so a question can find the right policy even when the wording
              differs (
              <a
                href="https://platform.claude.com/docs/en/build-with-claude/embeddings"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B23E13] underline font-medium"
              >
                embeddings guide
              </a>
              ). With tool calling, the model never touches your systems directly. It returns a structured
              request, and your application decides whether to run it (
              <a
                href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B23E13] underline font-medium"
              >
                tool use documentation
              </a>
              ). Channels add their own rules as well. On WhatsApp, a business can send free-form replies for 24
              hours after a customer writes in, and only template messages after that (
              <a
                href="https://developers.facebook.com/docs/whatsapp/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B23E13] underline font-medium"
              >
                WhatsApp Business Platform docs
              </a>
              ).
            </p>
          </div>
        </section>

        {/* ── 10. COMPARISON TABLE ─────────────────────────────────────────── */}
        <ComparisonTable
          eyebrow="HOW WE COMPARE"
          headline="FactoryJet vs. a traditional agency, a DIY tool and a freelancer"
          lead="What each route gives you, how it charges, and how fast a chatbot goes live."
          columns={COMPARISON_COLUMNS}
          rows={COMPARISON_ROWS}
        />

        {/* ── 11. PRICING ──────────────────────────────────────────────────── */}
        <div id="pricing">
          <PricingTiers
            eyebrow="PRICING"
            headline="Fixed-price AI chatbot development services"
            lead="No hourly billing. Every tier comes with a fixed scope, a fixed price per phase in writing before work starts, and a delivery timeline confirmed in discovery."
            tiers={PRICING_TIERS}
            footnote="Every scope is quoted fixed-price after a discovery call. Support after launch is optional, with no monthly minimum. You own all code and conversation data."
          />
        </div>

        {/* ── 12. WHY FACTORYJET (DARK) ─────────────────────────────────────── */}
        <StrategicDarkSection
          eyebrow="WHY FACTORYJET"
          headline="We design, build and support your chatbot, and you own what we build."
          lead="We have built software since 2014 and delivered 500+ projects, 97% of them on time or early. The chatbots we build run in production and handle real customer conversations every day."
          pillars={[
            {
              title: 'Speed without cutting corners',
              body: 'A traditional agency has account managers, project coordinators, and a sales team to keep fed. We don\'t. When you brief us, an engineer reads it, not an account manager. That\'s why our timelines are weeks, not quarters.',
            },
            {
              title: 'SMB domain depth, not startup theory',
              body: 'We\'ve built for e-commerce brands, law firms, healthcare practices, real estate teams, and SaaS companies. We know where the actual complexity lives in a 15-person business: the edge cases, the messy data, the workflows that don\'t match the textbook. We build for that reality.',
            },
            {
              title: 'You own everything. Always.',
              body: 'No vendor lock-in, no SaaS subscriptions, no proprietary platforms you can\'t leave. We deliver the full codebase, all API credentials, and documentation. If you outgrow us or want to take it in-house, you walk away with an asset, not a dependency.',
            },
          ]}
        />

        {/* ── 13. FAQ ──────────────────────────────────────────────────────── */}
        <FAQ
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          headline="AI chatbot development questions, answered"
          lead="The cost, timeline, integration and hiring questions US buyers ask before they build a chatbot."
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        {/* ── 14. FINAL CTA ─────────────────────────────────────────────────── */}
        <div id="final-cta">
          <FinalCTA
            variant="dark"
            eyebrow="READY TO START"
            headline="Book a 30-Minute Chatbot Strategy Call"
            sub="We'll review your current support or lead flow, identify where a chatbot would make the biggest difference, and give you a fixed-price estimate, before you commit to anything."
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

