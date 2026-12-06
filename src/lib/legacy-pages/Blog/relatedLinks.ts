/**
 * relatedLinks - deterministic internal-linking engine for blog posts.
 *
 * Why this exists: a July 2026 link audit found 72 of 102 blog posts had ZERO inbound
 * in-content links, and the post template emitted no outbound links to money pages.
 * The blog is the only asset ranking pos 4-13, so that authority was going nowhere.
 *
 * This module derives, for any post:
 *   1. related posts    -> sibling blog links (fixes the orphan problem, both directions)
 *   2. related services -> links into /services/* money pages (passes authority down)
 *
 * Everything is pure and deterministic (no Math.random, no Date.now) so static export
 * output is stable across builds.
 */
import type { BlogPost } from './data.types';

export interface RelatedService {
  href: string;
  label: string;
  blurb: string;
}

/* ---------------------------------------------------------------------------
   Service map. Each entry: keywords that may appear in a post slug or title,
   mapped to the canonical money page that should receive the link.
   Order matters only for tie-breaks; scoring below handles specificity.
--------------------------------------------------------------------------- */
interface ServiceRule {
  href: string;
  label: string;
  blurb: string;
  keywords: string[];
  /** higher = more specific, wins ties over generic parents */
  weight: number;
  /**
   * Geo-scoped target. A rule with a market is only ever offered to posts whose
   * own market resolves to the same value, and it outranks the market-neutral
   * (US) equivalent for those posts. Without this every UK post sent its whole
   * block to US service pages, which is both wrong for the reader and the reason
   * the /uk/* hubs received no internal links at all.
   *
   * 'australia' is stricter than 'uk': an Australian post is offered ONLY
   * Australian pages (see getRelatedServices), never a US fallback, because the
   * AU header and footer promise an all-/au experience.
   */
  market?: 'uk' | 'australia';
}

const SERVICE_RULES: ServiceRule[] = [
  // --- AI SEO / GEO / AEO ---
  {
    href: '/services/ai-seo',
    label: 'AI SEO',
    blurb: 'Get named and quoted by ChatGPT, Perplexity, Gemini and Google AI Overviews.',
    // 'aio' is deliberately NOT mirrored onto the /ai-visibility-checker rule below:
    // it would tie the checker with the money page and the href tie-break would push
    // the checker above it, which is the exact inversion that rule's weight guards against.
    keywords: ['ai seo', 'geo', 'aeo', 'aio', 'generative engine', 'answer engine', 'ai search', 'ai overview', 'chatgpt', 'perplexity', 'ai visibility', 'ai citation'],
    weight: 3,
  },
  // --- SEO family ---
  {
    href: '/services/seo-consulting',
    label: 'SEO Consulting',
    blurb: 'Audits, strategy and roadmaps for teams with in-house resource.',
    keywords: ['seo consult', 'seo strategy', 'seo roadmap'],
    weight: 3,
  },
  {
    href: '/services/white-label-seo',
    label: 'White Label SEO',
    blurb: 'SEO work for agencies, delivered under the agency\'s brand.',
    keywords: ['white label seo', 'white-label seo', 'seo reseller', 'seo outsourcing', 'outsource seo'],
    weight: 4,
  },
  {
    href: '/services/seo-copywriting',
    label: 'SEO Copywriting',
    blurb: 'Service, location, product and blog pages written from search data and checked by a person.',
    keywords: ['seo copywriting', 'seo copywriter', 'seo content writing', 'seo writing', 'content writing', 'copywriting'],
    weight: 4,
  },
  {
    href: '/services/seo-audit',
    label: 'SEO Audit',
    blurb: 'Find what is holding the site back before spending on content or links.',
    keywords: ['seo audit', 'technical seo', 'site audit'],
    weight: 3,
  },
  // 'technical seo' also sits on the SEO Audit rule above. Weight 4 puts this page
  // first on a post that says it, and the audit page stays in the block behind it.
  {
    href: '/services/technical-seo',
    label: 'Technical SEO',
    blurb: 'Crawling, indexing, Core Web Vitals and migrations, fixed in code.',
    keywords: ['technical seo', 'core web vitals', 'without losing seo'],
    weight: 4,
  },
  {
    href: '/services/international-seo',
    label: 'International SEO',
    blurb: 'Site structure, hreflang and keyword research for sites that sell in more than one country.',
    keywords: ['international seo', 'hreflang', 'multilingual seo', 'global seo', 'multiple countries', 'cctld'],
    weight: 4,
  },
  {
    href: '/services/law-firm-seo',
    label: 'Law Firm SEO',
    blurb: 'SEO built for the practice areas and case types that actually pay.',
    keywords: ['law firm seo', 'attorney seo', 'lawyer seo', 'legal seo', 'law firm marketing', 'personal injury seo'],
    weight: 4,
  },
  {
    href: '/services/local-seo',
    label: 'Local SEO',
    blurb: 'Show up in the map pack and in searches near you.',
    keywords: ['local seo', 'map pack', 'near me'],
    weight: 3,
  },
  {
    href: '/services/google-business-profile-optimization',
    label: 'Google Business Profile Optimization',
    blurb: 'Your Google listing fixed, filled and kept inside Google\'s rules.',
    keywords: ['google business profile', 'google my business', 'gbp', 'gmb', 'google maps'],
    weight: 4,
  },
  {
    href: '/services/ecommerce-seo',
    label: 'Ecommerce SEO',
    blurb: 'Organic growth for online stores, from category pages to product schema.',
    keywords: ['ecommerce seo', 'woocommerce seo', 'store seo', 'product page seo'],
    weight: 3,
  },
  {
    href: '/services/shopify-seo',
    label: 'Shopify SEO',
    blurb: 'Technical and content SEO built around how Shopify actually works.',
    keywords: ['shopify seo'],
    weight: 4,
  },
  {
    href: '/services/small-business-seo',
    label: 'Small Business SEO',
    blurb: 'Search growth scoped to a small team and a real budget.',
    keywords: ['small business seo', 'seo for small business', 'seo cost', 'how long does seo', 'seo tips'],
    weight: 3,
  },
  // /services/seo was merged into /services/ai-seo on 2026-09-23. This generic
  // 'seo' rule now points at the hub. It shares an href with the AI SEO rule
  // above, so BY_HREF keeps the first rule per href (the AI SEO label) and the
  // seen-set in getRelatedServices never emits the hub twice.
  {
    href: '/services/ai-seo',
    label: 'SEO and AI Search',
    blurb: 'Search strategy, technical fixes and content that compounds.',
    keywords: ['seo'],
    weight: 1,
  },
  // --- Web design family ---
  {
    href: '/services/website-redesign',
    label: 'Website Redesign',
    blurb: 'Modernise an existing site without throwing away its search equity.',
    keywords: ['redesign', 'rebuild site', 'website refresh'],
    weight: 3,
  },
  {
    href: '/services/small-business-website-design',
    label: 'Small Business Web Design',
    blurb: 'Websites for small teams that need to look credible and convert.',
    // The plural earns a second hit so this rule clears /best-ecommerce-platforms outright
    // on lead-gen posts that also say "platform comparison". Both scored 13 before, and the
    // alphabetical href tie-break handed the lead to the ecommerce page.
    keywords: ['small business website', 'small business web design', 'website cost', 'lead generation website', 'lead generation websites'],
    weight: 3,
  },
  {
    href: '/services/wordpress-development',
    label: 'WordPress Development',
    blurb: 'Custom block themes and headless WordPress your team can manage.',
    keywords: ['wordpress', 'gutenberg', 'elementor'],
    weight: 3,
  },
  {
    href: '/services/web-design',
    label: 'Web Design',
    blurb: 'Design and build for sites that have to earn their keep.',
    keywords: ['web design', 'website design', 'webflow', 'web designer', 'ux', 'landing page'],
    weight: 2,
  },
  // --- Ecommerce family ---
  {
    href: '/services/shopify-development',
    label: 'Shopify Development',
    blurb: 'Custom themes and headless Shopify storefronts.',
    keywords: ['shopify'],
    weight: 2,
  },
  {
    href: '/services/shopify-theme-development',
    label: 'Shopify Theme Development',
    blurb: 'Custom Online Store 2.0 Liquid themes, with the code in your GitHub.',
    keywords: ['shopify theme', 'theme development'],
    weight: 5,
  },
  {
    href: '/services/woocommerce-development',
    label: 'WooCommerce Development',
    blurb: 'WooCommerce builds and rescues for stores on WordPress.',
    keywords: ['woocommerce'],
    weight: 3,
  },
  {
    href: '/services/magento-development',
    label: 'Magento Development',
    blurb: 'Adobe Commerce and Magento builds for complex catalogues.',
    keywords: ['magento', 'adobe commerce'],
    weight: 3,
  },
  {
    href: '/services/ecommerce-marketing-agency',
    label: 'Ecommerce Marketing',
    blurb: 'Paid acquisition for online stores: ads, feeds, marketplaces and retention.',
    keywords: ['ecommerce marketing', 'ecommerce ads', 'google ads', 'paid social', 'ppc', 'advertising', 'flash sale', 'checkout optimization'],
    weight: 3,
  },
  {
    href: '/services/ecommerce-development',
    label: 'Ecommerce Development',
    blurb: 'Online stores built for catalogue depth, speed and conversion.',
    keywords: ['ecommerce', 'online store', 'bigcommerce', 'headless', 'b2b ecommerce', 'dtc'],
    weight: 2,
  },
  // --- Marketplaces ---
  {
    href: '/services/amazon-agency',
    label: 'Amazon Agency',
    blurb: 'Listings, ads and account management for Amazon sellers.',
    keywords: ['amazon'],
    weight: 3,
  },
  {
    href: '/services/walmart-marketplace-agency',
    label: 'Walmart Marketplace',
    blurb: 'Getting live and getting found on Walmart Marketplace.',
    keywords: ['walmart'],
    weight: 3,
  },
  {
    href: '/services/tiktok-shop-agency',
    label: 'TikTok Shop Agency',
    blurb: 'Setup, content and ads for selling on TikTok Shop.',
    keywords: ['tiktok'],
    weight: 3,
  },
  // --- AI / agents ---
  {
    href: '/agentic-commerce',
    label: 'Agentic Commerce',
    blurb: 'Getting a store ready for AI agents that browse and buy.',
    keywords: ['agentic commerce', 'agentic', 'ai shopping agent', 'instant checkout'],
    weight: 4,
  },
  {
    href: '/services/ai-chatbot-development',
    label: 'AI Chatbot Development',
    blurb: 'Support and sales chatbots that actually resolve things.',
    keywords: ['chatbot', 'chat bot', 'customer support ai'],
    weight: 3,
  },
  {
    href: '/services/ai-customer-support-agents',
    label: 'AI Customer Support Agents',
    blurb: 'Support agents that look up orders, apply your policies and hand off to your team with context.',
    keywords: ['customer support agent', 'ai customer service', 'ai customer support', 'ai agents for ecommerce'],
    weight: 4,
  },
  {
    href: '/services/shopify-ai-agents',
    label: 'Shopify AI Agents',
    blurb: 'Custom agents for Shopify orders, wholesale POs, returns and ERP sync, with approvals built in.',
    keywords: ['shopify ai', 'ai agent for shopify', 'shopify automation', 'draft order', 'ai agents for ecommerce'],
    weight: 4,
  },
  // Added 2026-10-05: three AI service pages no blog post could reach through this
  // block. Keywords are narrow on purpose. 'custom ai' is left off AI Development
  // because it would pull that page onto the AI SDR post.
  {
    href: '/services/ai-consulting',
    label: 'AI Consulting',
    blurb: 'An AI readiness assessment and a ranked roadmap, then the build from one team.',
    keywords: ['ai consult', 'ai strategy', 'ai readiness'],
    weight: 4,
  },
  {
    href: '/services/ai-development',
    label: 'AI Development',
    blurb: 'Custom AI software built into your store, ERP and CRM, tested before launch.',
    keywords: ['ai development', 'ai developer'],
    weight: 3,
  },
  {
    href: '/services/manufacturing-ai-agents',
    label: 'Manufacturing AI Agents',
    blurb: 'Agents that read RFQs and drawings, draft quotes and write approved drafts into your ERP.',
    // 'rfq' is 3 characters, so it gets the word-boundary match like 'erp'.
    keywords: ['manufacturing rfq', 'rfq'],
    weight: 4,
  },
  {
    href: '/services/ai-receptionist',
    label: 'AI Receptionist',
    blurb: 'A custom AI receptionist that answers every call and books it into your system.',
    keywords: ['ai receptionist', 'receptionist', 'answering service', 'ai voice agent', 'voice agent', 'phone answering', 'missed call', 'ai phone'],
    weight: 5,
  },
  {
    href: '/services/ai-automation',
    label: 'AI Automation',
    blurb: 'Automate the repetitive work a small team should not be doing.',
    keywords: ['ai automation', 'workflow automation', 'sales automation', 'n8n', 'zapier', 'rpa'],
    weight: 3,
  },
  {
    href: '/services/ai-integration-services',
    label: 'AI Integration Services',
    blurb: 'Connect AI agents to NetSuite, Odoo, SAP Business One and the systems you already run.',
    // 'erp' is 3 characters (at or under WORD_MATCH_MAX_LEN), so it gets the word-boundary
    // match: it fires on "ERP" but never inside "enterprise" or "ERPNext".
    keywords: ['erp', 'netsuite', 'odoo', 'sap business one', 'ai integration'],
    weight: 4,
  },
  {
    href: '/services/crm-ai-agents',
    label: 'AI Agents for HubSpot and Salesforce',
    blurb: 'Agents that qualify leads, update deals and log activity inside your CRM.',
    keywords: ['hubspot', 'salesforce', 'crm', 'deal stage', 'lead qualification'],
    weight: 3,
  },
  {
    href: '/services/claude-ai-agent-development',
    label: 'Claude AI Agent Development',
    blurb: 'Custom agents built on the Claude API, MCP servers and the Agent SDK.',
    keywords: ['claude api', 'claude agent', 'anthropic api', 'agent sdk'],
    weight: 3,
  },
  {
    href: '/services/shopify-netsuite-integration',
    label: 'Shopify NetSuite Integration',
    blurb: 'Connect Shopify or Shopify Plus to NetSuite with a connector, an iPaaS or custom middleware.',
    keywords: ['shopify netsuite', 'netsuite integration', 'shopify erp', 'erp integration'],
    weight: 5,
  },
  {
    href: '/services/shopify-hubspot-integration',
    label: 'Shopify HubSpot Integration',
    blurb: 'Sync Shopify customers, orders and B2B companies into HubSpot.',
    keywords: ['shopify hubspot', 'hubspot integration', 'hubspot sync'],
    weight: 4,
  },
  {
    href: '/b2b-ecommerce/punchout-catalog',
    label: 'Punchout Catalog Development',
    blurb: 'cXML and OCI punchout from your store into Coupa, Ariba and Jaggaer.',
    keywords: ['punchout', 'cxml', 'coupa', 'ariba', 'jaggaer', 'procurement'],
    weight: 4,
  },
  {
    href: '/comparisons/netsuite-vs-quickbooks',
    label: 'NetSuite vs QuickBooks',
    blurb: 'When to stay on QuickBooks and when to move to NetSuite.',
    keywords: ['netsuite vs quickbooks', 'outgrow quickbooks', 'quickbooks to netsuite'],
    weight: 3,
  },
  {
    href: '/services/ai-agent-development',
    label: 'AI Agent Development',
    blurb: 'Custom AI agents wired into the tools a business already runs.',
    keywords: ['ai agent', 'ai agents', 'agentic ai', 'build ai agent'],
    weight: 3,
  },
  {
    href: '/services/ai-agent-development',
    label: 'AI Agents for Business',
    blurb: 'Where AI agents pay for themselves, and where they do not.',
    keywords: ['ai for business', 'ai adoption', 'artificial intelligence'],
    weight: 2,
  },
  // --- Commerce pillars ---
  {
    href: '/headless-commerce',
    label: 'Headless Commerce',
    blurb: 'Decoupled storefronts for teams that have outgrown a theme.',
    keywords: ['headless', 'headless commerce', 'composable', 'composable commerce', 'decoupled'],
    weight: 4,
  },
  {
    href: '/best-ecommerce-platforms',
    label: 'Ecommerce Platform Comparison',
    blurb: 'Which platform fits which kind of store, without the vendor pitch.',
    keywords: ['ecommerce platform', 'best platform', 'platform comparison', 'shopify vs', 'woocommerce vs', 'bigcommerce vs', 'magento vs'],
    weight: 3,
  },
  {
    href: '/b2b-ecommerce',
    label: 'B2B Ecommerce',
    blurb: 'Trade portals with account pricing, net terms, quotes and ERP sync.',
    keywords: ['b2b ecommerce', 'b2b commerce', 'b2b platform', 'wholesale ecommerce', 'wholesale portal', 'distributors', 'dealer portal'],
    weight: 4,
  },
  {
    href: '/ecommerce-for-manufacturers',
    label: 'Ecommerce for Manufacturers',
    blurb: 'Dealer and distributor portals connected to the ERP that runs the plant.',
    keywords: ['manufacturers', 'manufacturer ecommerce', 'ecommerce for manufacturers', 'dealer portal', 'distributor portal'],
    weight: 4,
  },
  {
    href: '/commerceflo',
    label: 'Commerceflo by FactoryJet',
    blurb: 'Our AI commerce operator: agents propose store fixes and act after you approve.',
    keywords: ['commerceflo', 'ai commerce', 'ai for ecommerce', 'ai for e-commerce', 'commerce operator'],
    weight: 3,
  },
  {
    href: '/services/ecommerce-growth-agency',
    label: 'Ecommerce Growth',
    blurb: 'Growth work for stores past launch: retention, AOV and channel mix.',
    keywords: ['ecommerce growth', 'grow online store', 'scale a store', 'dtc growth', 'ecommerce agency'],
    weight: 3,
  },
  // --- Verticals ---
  {
    href: '/services/home-services-seo',
    label: 'Home Services SEO',
    blurb: 'Map pack, service-area pages and reviews for HVAC, plumbing, electrical and cleaning companies.',
    keywords: ['home services', 'home service', 'contractor seo', 'trades seo', 'service-area business', 'service area business'],
    weight: 4,
  },
  {
    href: '/services/hvac-seo',
    label: 'HVAC SEO',
    blurb: 'Seasonal pages, emergency searches and Local Services Ads planned together for heating and cooling companies.',
    keywords: ['hvac', 'heating and cooling', 'air conditioning', 'furnace', 'heat pump'],
    weight: 5,
  },
  {
    href: '/services/roofing-seo',
    label: 'Roofing SEO',
    blurb: 'Search and lead generation built around how roofing buyers actually search.',
    keywords: ['roofing', 'roofer', 'contractor seo', 'home services'],
    weight: 4,
  },
  {
    href: '/services/plumber-seo',
    label: 'Plumber SEO',
    blurb: 'Search for plumbing companies: emergency calls, planned jobs and Local Services Ads.',
    keywords: ['plumber', 'plumbers', 'plumbing seo', 'plumbing company', 'plumbing marketing'],
    weight: 4,
  },
  {
    href: '/services/electrician-seo',
    label: 'Electrician SEO',
    blurb: 'Search for electrical contractors: license and permit questions and higher-value jobs.',
    keywords: ['electrician', 'electricians', 'electrical contractor', 'electrician marketing'],
    weight: 4,
  },
  {
    href: '/services/cleaning-company-seo',
    label: 'Cleaning Company SEO',
    blurb: 'Search for cleaning businesses built around recurring and commercial clients.',
    keywords: ['cleaning company', 'cleaning business', 'house cleaning', 'janitorial', 'maid service', 'commercial cleaning'],
    weight: 4,
  },
  // --- Tools / reference ---
  {
    href: '/ai-visibility-checker',
    label: 'AI Visibility Checker',
    blurb: 'See whether ChatGPT, Perplexity and Google AI Overviews mention you today.',
    // Mirrors the /services/ai-seo keyword set on purpose: a reader on any AI-search
    // post is the exact person who wants a free visibility scan. Weight stays at 2 so
    // the checker lands *below* the money page it accompanies rather than displacing it.
    keywords: [
      'ai visibility check', 'visibility checker', 'chatgpt recommend', 'get cited', 'cited by ai',
      'ai seo', 'geo', 'aeo', 'generative engine', 'answer engine', 'ai search', 'ai overview',
      'chatgpt', 'perplexity', 'ai visibility', 'ai citation',
    ],
    weight: 2,
  },
  {
    href: '/glossary',
    label: 'Glossary',
    blurb: 'Plain definitions for the search, AI and commerce terms used here.',
    keywords: ['glossary', 'terminology', 'jargon', 'definitions'],
    weight: 1,
  },
  // --- UK hubs (market-gated: only offered to UK posts) ---
  {
    href: '/uk/ai-seo',
    label: 'AI SEO (UK)',
    blurb: 'Get named and quoted by ChatGPT, Perplexity, Gemini and Google AI Overviews.',
    keywords: ['ai seo', 'geo', 'aeo', 'generative engine', 'answer engine', 'ai search', 'ai overview', 'chatgpt', 'perplexity', 'ai visibility', 'ai citation'],
    weight: 3,
    market: 'uk',
  },
  {
    href: '/uk/seo-audit',
    label: 'SEO Audit (UK)',
    blurb: 'Find what is holding the site back before spending on content or links.',
    keywords: ['seo audit', 'technical seo', 'site audit'],
    weight: 3,
    market: 'uk',
  },
  {
    href: '/uk/local-seo',
    label: 'Local SEO (UK)',
    blurb: 'Show up in the map pack and in searches near you.',
    keywords: ['local seo', 'map pack', 'google business profile', 'near me'],
    weight: 3,
    market: 'uk',
  },
  {
    href: '/uk/ecommerce-development',
    label: 'Ecommerce Development (UK)',
    blurb: 'Online stores built for catalogue depth, speed and conversion.',
    keywords: ['ecommerce', 'online store', 'shopify', 'woocommerce', 'magento', 'bigcommerce', 'dtc'],
    weight: 3,
    market: 'uk',
  },
  {
    href: '/uk/ai-agents',
    label: 'AI Agents (UK)',
    blurb: 'Custom AI agents wired into the tools a business already runs.',
    keywords: ['ai agent', 'ai agents', 'agentic ai', 'ai automation', 'workflow automation', 'chatbot', 'automation agency'],
    weight: 3,
    market: 'uk',
  },
  {
    href: '/uk/web-design',
    label: 'Web Design (UK)',
    blurb: 'Design and build for sites that have to earn their keep.',
    keywords: ['web design', 'website design', 'webflow', 'web designer', 'website cost', 'landing page'],
    weight: 2,
    market: 'uk',
  },
  {
    href: '/uk/seo',
    label: 'SEO Services (UK)',
    blurb: 'Search strategy, technical fixes and content that compounds.',
    keywords: ['seo'],
    weight: 1,
    market: 'uk',
  },
  // --- AU pages (market-gated: Australian posts see ONLY these, 2026-09-26) ---
  {
    href: '/au/ecommerce-seo',
    label: 'Ecommerce SEO (Australia)',
    blurb: 'Collection pages, Google Shopping free listings and migration protection for Australian stores.',
    keywords: ['ecommerce seo', 'shopify seo', 'woocommerce seo', 'store seo'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/ai-seo',
    label: 'AI SEO & GEO (Australia)',
    blurb: 'Get named by ChatGPT, Perplexity and Google AI Overviews when Australians ask.',
    keywords: ['ai seo', 'geo', 'aeo', 'generative engine', 'answer engine', 'ai search', 'ai overview', 'chatgpt', 'perplexity', 'ai visibility'],
    weight: 3,
    market: 'australia',
  },
  {
    href: '/au/shopify-development',
    label: 'Shopify Development (Australia)',
    blurb: 'Shopify and Shopify Plus builds, migrations and support for Australian brands.',
    keywords: ['shopify'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/ecommerce-development',
    label: 'Ecommerce Development (Australia)',
    blurb: 'Online stores for Australian DTC and B2B brands on the platform that fits.',
    keywords: ['ecommerce', 'e-commerce', 'online store', 'woocommerce', 'magento', 'bigcommerce', 'maropost', 'dtc'],
    weight: 3,
    market: 'australia',
  },
  {
    href: '/au/ai-receptionist',
    label: 'AI Receptionist (Australia)',
    blurb: 'AI receptionists that answer calls, book jobs and hand urgent calls to a person.',
    keywords: ['receptionist', 'voice agent', 'call answering', 'answering service'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/ai-customer-service',
    label: 'AI Customer Service (Australia)',
    blurb: 'AI agents that answer chat and email and triage tickets in your helpdesk.',
    keywords: ['chatbot', 'customer service', 'customer support', 'helpdesk'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/ai-consulting',
    label: 'AI Consulting (Australia)',
    blurb: 'Find where AI pays off for an Australian SME, then build it.',
    keywords: ['ai consult', 'ai strategy', 'ai readiness'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/ai-agents',
    label: 'AI Agents & Automation (Australia)',
    blurb: 'Custom AI agents built into Xero, MYOB, HubSpot and ServiceM8.',
    keywords: ['ai agent', 'agentic ai', 'ai automation', 'ai agenc', 'workflow automation', 'automation agency'],
    weight: 3,
    market: 'australia',
  },
  {
    href: '/au/ai-development',
    label: 'AI Development (Australia)',
    blurb: 'Custom AI development and integration for Australian businesses.',
    keywords: ['ai development', 'ai developer', 'ai integration', 'custom ai'],
    weight: 3,
    market: 'australia',
  },
  {
    href: '/au/websites-for-tradies',
    label: 'Websites for Tradies (Australia)',
    blurb: 'Tradie websites with licence details, reviews, job photos and local SEO.',
    keywords: ['tradie', 'trades', 'plumber', 'electrician', 'builder'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/dental-website-design',
    label: 'Dental Website Design (Australia)',
    blurb: 'Dental websites and dental SEO checked against the Ahpra advertising guidelines.',
    keywords: ['dental', 'dentist', 'clinic'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/website-maintenance',
    label: 'Website Maintenance (Australia)',
    blurb: 'Care plans for WordPress, WooCommerce and Shopify sites, tested on staging first.',
    keywords: ['maintenance', 'care plan', 'running cost', 'wordpress'],
    weight: 3,
    market: 'australia',
  },
  // AU wave 5 (2026-09-26). Keywords are deliberately specific: a loose 'small business'
  // would pull the small business web design page onto the ecommerce agency post.
  {
    href: '/au/small-business-web-design',
    label: 'Small Business Web Design (Australia)',
    blurb: 'Websites for Australian small businesses in four scope sizes, with 7-day delivery up to five pages.',
    keywords: ['web design companies for small business', 'wordpress development companies', 'small business website', 'small business web design', 'website packages', 'website cost'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/local-seo',
    label: 'Local SEO (Australia)',
    blurb: 'Google Business Profile repair, reviews within Google policy, citations and service-area pages.',
    keywords: ['local seo', 'google business profile', 'google maps', 'map pack'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/small-business-seo',
    label: 'Small Business SEO (Australia)',
    blurb: 'What an Australian small business should buy from an SEO company first, and what to skip.',
    keywords: ['small business seo', 'seo for small business', 'seo packages', 'seo cost'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/accounts-payable-automation',
    label: 'Accounts Payable Automation (Australia)',
    blurb: 'AI agents that read supplier invoices, match POs and route approvals into Xero or MYOB.',
    keywords: ['accounts payable', 'invoice processing', 'invoice automation', 'xero', 'myob', 'bookkeeping'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/law-firm-seo',
    label: 'Law Firm SEO (Australia)',
    blurb: 'SEO and websites for Australian law firms, written for solicitor sign-off.',
    keywords: ['law firm', 'lawyer', 'solicitor', 'legal practice'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/ndis-website-design',
    label: 'NDIS Website Design (Australia)',
    blurb: 'Accessible NDIS provider websites with Easy Read pages and NDIS logo rules built in.',
    keywords: ['ndis', 'disability'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/real-estate-websites',
    label: 'Real Estate Websites (Australia)',
    blurb: 'Agency websites with CRM listing feeds, suburb pages and underquoting-safe price display.',
    keywords: ['real estate', 'property agenc'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au/accountant-website-design',
    label: 'Accountant Website Design (Australia)',
    blurb: 'Websites and SEO for accounting firms, checked against Tax Practitioners Board rules.',
    keywords: ['accountant', 'accounting firm', 'bookkeeper', 'tax agent'],
    weight: 4,
    market: 'australia',
  },
  {
    href: '/au',
    label: 'Web Design (Australia)',
    blurb: 'Custom websites for Australian businesses, fast and easy to update.',
    keywords: ['web design', 'website design', 'web designer', 'website cost', 'wordpress', 'website'],
    weight: 2,
    market: 'australia',
  },
  {
    href: '/au/seo',
    label: 'SEO Services (Australia)',
    blurb: 'Search strategy, technical fixes and content for Australian businesses.',
    keywords: ['seo'],
    weight: 1,
    market: 'australia',
  },
];

/** Category fallback when no keyword matches. */
const CATEGORY_FALLBACK: Record<string, string[]> = {
  'Web Design & Strategy': ['/services/web-design', '/services/small-business-website-design', '/services/website-redesign'],
  'E-Commerce Development': ['/services/ecommerce-development', '/services/shopify-development', '/services/ecommerce-marketing-agency'],
  // The checker outranks ai-agent-development here because a post that genuinely needs
  // the agent page matches it on keywords and never reaches this fallback. Before the
  // reorder, ai-agent-development took the spare slot on every AI-search post by default.
  'Emerging Tech': ['/services/ai-seo', '/ai-visibility-checker', '/services/ai-agent-development', '/glossary'],
  'Maintenance & Security': ['/services/web-design', '/services/wordpress-development', '/services/seo-audit'],
};

/** UK posts fall back to the UK hubs before any US page. */
const UK_CATEGORY_FALLBACK: Record<string, string[]> = {
  'Web Design & Strategy': ['/uk/web-design', '/uk/seo', '/uk/seo-audit'],
  'E-Commerce Development': ['/uk/ecommerce-development', '/uk/seo', '/uk/ai-seo'],
  'Emerging Tech': ['/uk/ai-agents', '/uk/ai-seo', '/uk/seo'],
  'Maintenance & Security': ['/uk/web-design', '/uk/seo-audit', '/uk/seo'],
};

/**
 * Australian posts fall back to Australian pages only. Lists are longer than the
 * link limit so the family reordering below still has same-topic pages to promote.
 */
const AU_CATEGORY_FALLBACK: Record<string, string[]> = {
  'Web Design & Strategy': ['/au', '/au/small-business-web-design', '/au/website-maintenance', '/au/websites-for-tradies', '/au/seo'],
  'E-Commerce Development': ['/au/ecommerce-development', '/au/shopify-development', '/au/ecommerce-seo', '/au/ai-customer-service'],
  'Emerging Tech': ['/au/ai-agents', '/au/ai-seo', '/au/seo', '/au/local-seo', '/au/small-business-seo', '/au/ecommerce-seo', '/au/ai-consulting', '/au/ai-development', '/au/accounts-payable-automation'],
  'Maintenance & Security': ['/au/website-maintenance', '/au', '/au/seo'],
};

// First rule wins per href: two rules can share a destination (see the 'seo' rule).
const BY_HREF = new Map<string, ServiceRule>();
for (const r of SERVICE_RULES) if (!BY_HREF.has(r.href)) BY_HREF.set(r.href, r);

/**
 * Topical family per money page, used ONLY to order the category fallback chain.
 *
 * Why: a fallback array is shared by every post in a category, so it cannot tell a
 * UK post about AI agents from a UK post about SEO. Both drew from
 * UK_CATEGORY_FALLBACK['Emerging Tech'], so "The 10 Best SEO Agencies in the UK"
 * spent its spare slot on /uk/ai-agents. Reordering the array only moved the problem:
 * it fixed the 1 SEO post and regressed 3-10 agent posts, which is why the array
 * ordering was left alone and this exists instead.
 *
 * The signal is what the post ALREADY matched on keywords. Scoring the fallback
 * candidates directly does not work: a post reaches the fallback precisely because
 * those candidates scored zero on it.
 *
 * Pages deliberately left out (/agentic-commerce, /commerceflo, /glossary) sit across
 * families or are neutral. An unmapped page never reorders anything, so leaving a page
 * out is always the safe choice.
 */
type ServiceFamily = 'search' | 'ai' | 'web' | 'ecommerce';
const SERVICE_FAMILY: Record<string, ServiceFamily> = {
  // search: organic visibility, classic SEO through to GEO/AEO
  '/services/ai-seo': 'search',
  '/services/seo-consulting': 'search',
  '/services/white-label-seo': 'search',
  '/services/seo-copywriting': 'search',
  '/services/seo-audit': 'search',
  '/services/local-seo': 'search',
  '/services/google-business-profile-optimization': 'search',
  '/services/home-services-seo': 'search',
  '/services/hvac-seo': 'search',
  '/services/ecommerce-seo': 'search',
  '/services/shopify-seo': 'search',
  '/services/small-business-seo': 'search',
  '/services/roofing-seo': 'search',
  '/services/plumber-seo': 'search',
  '/services/electrician-seo': 'search',
  '/services/cleaning-company-seo': 'search',
  '/services/technical-seo': 'search',
  '/services/international-seo': 'search',
  '/ai-visibility-checker': 'search',
  '/uk/ai-seo': 'search',
  '/uk/seo-audit': 'search',
  '/uk/local-seo': 'search',
  '/uk/seo': 'search',
  '/au/ai-seo': 'search',
  '/au/seo': 'search',
  '/au/ecommerce-seo': 'search',
  '/au/local-seo': 'search',
  '/au/small-business-seo': 'search',
  '/au/law-firm-seo': 'search',
  // ai: agents, automation, chatbots (build-an-AI-system intent, not visibility intent)
  '/services/ai-chatbot-development': 'ai',
  '/services/ai-customer-support-agents': 'ai',
  '/services/shopify-ai-agents': 'ai',
  '/services/ai-automation': 'ai',
  '/services/ai-integration-services': 'ai',
  '/services/crm-ai-agents': 'ai',
  '/services/claude-ai-agent-development': 'ai',
  '/services/ai-agent-development': 'ai',
  '/services/ai-consulting': 'ai',
  '/services/ai-development': 'ai',
  '/services/manufacturing-ai-agents': 'ai',
  '/uk/ai-agents': 'ai',
  '/au/ai-agents': 'ai',
  '/au/ai-consulting': 'ai',
  '/au/ai-development': 'ai',
  '/au/ai-receptionist': 'ai',
  '/au/ai-customer-service': 'ai',
  '/au/accounts-payable-automation': 'ai',
  // web: design and build
  '/services/website-redesign': 'web',
  '/services/small-business-website-design': 'web',
  '/services/wordpress-development': 'web',
  '/services/web-design': 'web',
  '/uk/web-design': 'web',
  '/au': 'web',
  '/au/website-maintenance': 'web',
  '/au/websites-for-tradies': 'web',
  '/au/dental-website-design': 'web',
  '/au/small-business-web-design': 'web',
  '/au/ndis-website-design': 'web',
  '/au/real-estate-websites': 'web',
  '/au/accountant-website-design': 'web',
  // ecommerce: storefronts, platforms, marketplaces
  '/services/shopify-development': 'ecommerce',
  '/services/shopify-theme-development': 'ecommerce',
  '/services/woocommerce-development': 'ecommerce',
  '/services/magento-development': 'ecommerce',
  '/services/ecommerce-marketing-agency': 'ecommerce',
  '/services/ecommerce-development': 'ecommerce',
  '/services/amazon-agency': 'ecommerce',
  '/services/walmart-marketplace-agency': 'ecommerce',
  '/services/tiktok-shop-agency': 'ecommerce',
  '/headless-commerce': 'ecommerce',
  '/best-ecommerce-platforms': 'ecommerce',
  '/b2b-ecommerce': 'ecommerce',
  '/b2b-ecommerce/punchout-catalog': 'ecommerce',
  '/services/shopify-hubspot-integration': 'ecommerce',
  '/services/shopify-netsuite-integration': 'ecommerce',
  '/ecommerce-for-manufacturers': 'ecommerce',
  '/services/ecommerce-growth-agency': 'ecommerce',
  '/uk/ecommerce-development': 'ecommerce',
  '/au/ecommerce-development': 'ecommerce',
  '/au/shopify-development': 'ecommerce',
};

function haystack(post: BlogPost): string {
  return `${post.slug.replace(/-/g, ' ')} ${post.title}`.toLowerCase();
}

/**
 * Short acronyms ('rpa', 'geo', 'seo', 'ux' ...) must match as whole words. A plain
 * substring test let 'rpa' fire inside "Razorpay", which put /services/ai-automation
 * at the top of a payment-gateway post's link block.
 *
 * Only short keywords get the boundary treatment. Longer ones stay substring-matched
 * on purpose, because that is what carries suffixes and plurals: 'chatbot' has to keep
 * matching "chatbots" and 'ai agent' has to keep matching "ai agents".
 */
const WORD_MATCH_MAX_LEN = 4;
const KEYWORD_MATCHERS = new Map<string, RegExp>(
  SERVICE_RULES.flatMap((r) => r.keywords)
    .filter((kw) => kw.length <= WORD_MATCH_MAX_LEN)
    .map((kw) => [kw, new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`)])
);

function keywordHit(hay: string, kw: string): boolean {
  const re = KEYWORD_MATCHERS.get(kw);
  return re ? re.test(hay) : hay.includes(kw);
}

/**
 * Pick the money pages most relevant to a post. Deterministic.
 * Specific rules (weight 3-4) beat generic parents (weight 1-2), so a Shopify SEO
 * post links to /services/shopify-seo rather than the generic SEO hub.
 */
export function getRelatedServices(post: BlogPost, limit = 3): RelatedService[] {
  const hay = haystack(post);
  const postMarket = marketOf(post);
  const scored: Array<{ rule: ServiceRule; score: number }> = [];

  for (const rule of SERVICE_RULES) {
    // A geo-scoped rule is invisible to every post outside its market.
    if (rule.market && rule.market !== postMarket) continue;
    // Australian posts see only Australian pages.
    if (postMarket === 'australia' && rule.market !== 'australia') continue;

    let hits = 0;
    for (const kw of rule.keywords) {
      if (keywordHit(hay, kw)) hits += 1;
    }
    if (hits === 0) continue;

    // Scoring is hit-count dominant (weight only breaks ties), so the home-market
    // bonus has to clear one whole extra keyword hit for a UK hub to beat the US
    // page that matched one more term.
    const marketBonus = rule.market && rule.market === postMarket ? 15 : 0;
    scored.push({ rule, score: hits * 10 + rule.weight + marketBonus });
  }

  scored.sort((a, b) => b.score - a.score || a.rule.href.localeCompare(b.rule.href));

  const out: RelatedService[] = [];
  const seen = new Set<string>();
  for (const { rule } of scored) {
    if (seen.has(rule.href)) continue;
    seen.add(rule.href);
    out.push({ href: rule.href, label: rule.label, blurb: rule.blurb });
    if (out.length >= limit) break;
  }

  // Fill from the category fallback so every post gets links, never an empty block.
  // UK posts exhaust the UK hubs first, then fall through to the US list.
  if (out.length < limit) {
    // Topic-aware ordering. `scored` is already sorted, so scored[0] is the post's
    // strongest keyword match and the best available read on what it is actually about.
    // Promote entries sharing that family; everything else keeps its declared order
    // behind them. Both partitions preserve relative order, so this stays a stable,
    // total, deterministic ordering, and a post whose top match has no family (or whose
    // segment contains none of it) is left exactly as it was.
    const topFamily = scored.length > 0 ? SERVICE_FAMILY[scored[0].rule.href] : undefined;
    const byFamily = (segment: string[]): string[] =>
      topFamily
        ? [...segment.filter((h) => SERVICE_FAMILY[h] === topFamily),
           ...segment.filter((h) => SERVICE_FAMILY[h] !== topFamily)]
        : segment;

    // Ordering is applied WITHIN each market segment, never across the join. Sorting the
    // concatenated chain instead let a same-family US page outrank a cross-family UK hub,
    // which stripped a /uk/* link off 17 UK posts and undid the whole point of the market
    // gating. UK hubs still exhaust before any US page; family only reorders within a tier.
    const chain = postMarket === 'uk'
      ? [...byFamily(UK_CATEGORY_FALLBACK[post.category] ?? []), ...byFamily(CATEGORY_FALLBACK[post.category] ?? [])]
      : postMarket === 'australia'
        ? byFamily(AU_CATEGORY_FALLBACK[post.category] ?? [])
        : byFamily(CATEGORY_FALLBACK[post.category] ?? []);

    for (const href of chain) {
      if (seen.has(href)) continue;
      const rule = BY_HREF.get(href);
      if (!rule) continue;
      if (rule.market && rule.market !== postMarket) continue;
      seen.add(href);
      out.push({ href: rule.href, label: rule.label, blurb: rule.blurb });
      if (out.length >= limit) break;
    }
  }

  return out;
}

/* ---------------------------------------------------------------------------
   Related posts
--------------------------------------------------------------------------- */

const STOPWORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'for', 'to', 'of', 'in', 'on', 'is', 'it', 'your', 'you',
  'how', 'what', 'why', 'best', 'guide', 'does', 'do', 'with', 'vs', 'be', 'are', 'can',
  '2024', '2025', '2026', 'complete', 'from', 'that', 'this', 'my', 'we', 'us', 'not',
]);

/** Market tokens: keep US posts recommending US posts where possible. */
const MARKETS = ['uk', 'india', 'indian', 'australia', 'australian', 'usa', 'america', 'american'];

function tokens(post: BlogPost): Set<string> {
  return new Set(
    `${post.slug.replace(/-/g, ' ')} ${post.title}`
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 2 && !STOPWORDS.has(t))
  );
}

function marketOf(post: BlogPost): string | null {
  const hay = haystack(post);
  for (const m of MARKETS) {
    if (new RegExp(`\\b${m}\\b`).test(hay)) {
      if (m === 'usa' || m === 'america' || m === 'american') return 'us';
      if (m === 'indian') return 'india';
      if (m === 'australian') return 'australia';
      return m;
    }
  }
  return null;
}

/** Similarity of `b` as a recommendation from `a`. Higher is closer. */
function similarity(a: BlogPost, b: BlogPost): number {
  const mine = tokens(a);
  const theirs = tokens(b);
  let overlap = 0;
  for (const t of mine) if (theirs.has(t)) overlap += 1;

  let score = overlap * 4;
  if (a.category === b.category) score += 3;

  const myMarket = marketOf(a);
  const theirMarket = marketOf(b);
  if (myMarket && theirMarket) {
    score += myMarket === theirMarket ? 3 : -4;
  } else if (!myMarket && theirMarket) {
    // a market-neutral post should not be pushed into a foreign-market post
    score -= 2;
  }
  return score;
}

function rank(post: BlogPost, all: BlogPost[]): BlogPost[] {
  return all
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ post: p, score: similarity(post, p) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.post.slug.localeCompare(b.post.slug))
    .map((s) => s.post);
}

/**
 * Full related-post graph, built once per POSTS array and memoised.
 *
 * Two passes:
 *   1. every post gets its top-N most similar siblings
 *   2. ORPHAN RESCUE - any post that ended up with no inbound link is appended to
 *      the related list of its own closest sibling. Without this, ~18 posts stayed
 *      unreachable through in-content links, which is the exact problem this module
 *      exists to solve. Appending (rather than swapping) means rescuing one post can
 *      never orphan another, so the pass cannot cascade.
 *
 * Deterministic throughout: all ties break on slug, so static output is stable.
 */
const graphCache = new WeakMap<BlogPost[], Map<string, BlogPost[]>>();

function buildGraph(all: BlogPost[], limit: number): Map<string, BlogPost[]> {
  const cached = graphCache.get(all);
  if (cached) return cached;

  const bySlug = new Map(all.map((p) => [p.slug, p]));
  const graph = new Map<string, BlogPost[]>();
  const ranked = new Map<string, BlogPost[]>();

  for (const p of all) {
    const r = rank(p, all);
    ranked.set(p.slug, r);
    graph.set(p.slug, r.slice(0, limit));
  }

  // pass 2: rescue orphans
  const inbound = new Set<string>();
  for (const list of graph.values()) for (const p of list) inbound.add(p.slug);

  const orphans = all
    .filter((p) => !inbound.has(p.slug))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  for (const orphan of orphans) {
    // closest sibling that is not the orphan itself and is not already showing it
    const candidates = ranked.get(orphan.slug) ?? [];
    let host: BlogPost | undefined;
    for (const c of candidates) {
      const list = graph.get(c.slug) ?? [];
      if (!list.some((x) => x.slug === orphan.slug)) {
        host = c;
        break;
      }
    }
    if (!host) {
      // no scored candidate: fall back to the first same-category post by slug
      host = all
        .filter((p) => p.slug !== orphan.slug && p.category === orphan.category)
        .sort((a, b) => a.slug.localeCompare(b.slug))[0];
    }
    if (!host) continue;
    const list = graph.get(host.slug) ?? [];
    if (!list.some((x) => x.slug === orphan.slug)) {
      graph.set(host.slug, [...list, orphan]);
      inbound.add(orphan.slug);
    }
  }

  // safety: never leave a post with an empty block
  for (const p of all) {
    const list = graph.get(p.slug) ?? [];
    if (list.length > 0) continue;
    const filler = all
      .filter((x) => x.slug !== p.slug && x.category === p.category)
      .sort((a, b) => a.slug.localeCompare(b.slug))
      .slice(0, limit);
    graph.set(p.slug, filler);
  }

  void bySlug;
  graphCache.set(all, graph);
  return graph;
}

/**
 * Topically closest sibling posts, with orphan rescue applied across the whole
 * blog so every post is reachable through in-content links.
 */
export function getRelatedPosts(post: BlogPost, all: BlogPost[], limit = 3): BlogPost[] {
  // Hand-picked lists where the topic graph goes wrong. Broad words such as "companies"
  // otherwise recommend unrelated city lists, and the US "how to build an AI agent" guide
  // otherwise recommends its UK twin, which a US page must not link to.
  const pinned: Record<string, string[]> = {
    'best-ai-agent-development-companies-2026': [
      'best-ai-agent-development-companies-small-business',
      'ai-agent-build-vs-buy-2026',
      'how-to-hire-an-ai-agent-developer-2026',
    ],
    'how-to-build-an-ai-agent-2026': [
      'ai-agent-build-vs-buy-2026',
      'what-is-an-ai-agent-cost-2026',
      'how-long-to-implement-an-ai-agent-2026',
    ],
  };
  const slugs = pinned[post.slug];
  if (slugs) {
    const bySlug = new Map(all.map((candidate) => [candidate.slug, candidate]));
    return slugs.flatMap((slug) => {
      const candidate = bySlug.get(slug);
      return candidate ? [candidate] : [];
    }).slice(0, limit);
  }
  return buildGraph(all, limit).get(post.slug) ?? [];
}
