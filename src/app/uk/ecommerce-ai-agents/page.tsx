import type { Metadata } from 'next';
import HeroInlineForm from '@/components/HeroInlineForm';
import Footer from '../sections/Footer';
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MidPageCTA from '@/components/v2/MidPageCTA';
import { twinAlternates } from '@/data/hreflangMap';
import '../ai-agents/ai-agents.css';
import './page.css';
import StickyCtaLabel from '@/components/v2/StickyCtaLabel';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

/* ─────────────────────────────────────────────────────────────────────────────
   /uk/ecommerce-ai-agents, built 2026-10-29.

   The UK version of /services/ecommerce-ai-agents. Same service, written fresh
   for UK online retailers: UK marketplaces, UK couriers, UK accounting systems,
   HMRC Making Tax Digital, UK GDPR as changed by the Data (Use and Access) Act
   2025, and the EU AI Act for UK stores that sell into the EU. No sentence is
   copied from the US page.

   UK monthly searches (Google Ads, location 2826, pulled
   2026-10-29): "ai for ecommerce" 260, "ai in ecommerce" 260, "ecommerce ai"
   260, "ecommerce chatbot" 30, "ecommerce automation" 30, "ai chatbot for
   ecommerce" 20, "ai tools for ecommerce" 20. "ecommerce ai agents" and "ai
   agents for ecommerce" returned no UK volume. Google's UK question boxes for
   "how much does an ai chatbot cost uk" included "How much does it cost to
   develop an AI chatbot?" and "Is ChatGPT a chatbot or an AI agent?".
   2026-10-31 QA pass: H1, title and meta shortened; OnBuy, Etsy, Gorgias and
   Intercom Fin facts read on their own docs on 31 October 2026.

   Truth rules for anyone editing this file:
   1. Every law, tax rule, platform fact and price below was read on the linked
      page on 29 October 2026 (SRC map). Re-read the page before changing a fact.
   2. Prices are market ranges from two named UK firms, in the cost FAQ only.
      Never FactoryJet prices. Never a figure for what an agent costs to run.
   3. Client proof: GPSUK (Commerceflo) and Sow Easy (WooCommerce + Odoo, Odoo
      link in build and being tested on staging, launch still ahead) and Mannik
      (WooCommerce quote catalogue, as /uk/ecommerce-development describes it)
      only, as src/data/case-studies/index.ts describes them. No metrics.
   4. Nothing on the page says where the FactoryJet team is.

   2026-11-30 Wave 3 (UK copy plan): retargeted to "AI for Ecommerce UK"
   (title, H1, first 100 words, first H2). Added the shopper-side AI section,
   a product copy job and by-job tool table. Shopper-side and tool facts
   (OpenAI, Google, Shopify, Amazon, Intercom Fin) and both UK cost pages were
   read on their own pages on 30 November 2026 (marked in SRC labels). Gorgias
   pricing was not quoted: its pricing page showed two conflicting price sets.

   Schema: Service + BreadcrumbList + WebPage + FAQPage. FAQPage mainEntity is
   generated from the same FAQ_ITEMS array the visible FAQ renders.
───────────────────────────────────────────────────────────────────────────── */

const CANONICAL = 'https://factoryjet.com/uk/ecommerce-ai-agents';
const UPDATED = '2026-11-30';
const UPDATED_LABEL = '30 November 2026';
const READ_ON = '29 October 2026';
const READ_ON_2 = '31 October 2026';
const READ_ON_3 = '30 November 2026';
const TITLE = 'AI for Ecommerce UK: AI Agents for Online Stores | FactoryJet';
const H1 = 'AI for Ecommerce: AI Agents for UK Online Stores and Marketplaces';
const DESCRIPTION =
  'AI for ecommerce in the UK: agents for delivery and returns questions, Amazon.co.uk and eBay listings, product copy, trade quotes and Xero. Demo on your data first.';

/* Design tokens, copied by value from ../ai-agents/ai-agents.css so inline
   styles stay on-system without CSS custom property references in this file. */
const T = {
  ink: '#0F0F12',
  n200: '#E5E5E0',
  n400: '#6E6E68',
  orange: '#FF5C00',
  green: '#047857',
  small: '#B23E13',
  fm: "'Geist Mono',monospace",
  fd: "'Plus Jakarta Sans',sans-serif",
};

/* ONE array drives the visible trail AND the BreadcrumbList JSON-LD, so the
   schema can never describe a trail a human cannot see. Never hand-copy a
   second list here. */
const crumbs = [
  { name: 'FactoryJet', url: 'https://factoryjet.com' },
  { name: 'UK', url: 'https://factoryjet.com/uk' },
  { name: 'AI for Ecommerce', url: CANONICAL },
];

/* Sources. One map, used by every inline source note AND by the visible
   Sources list near the foot of the page. Each page was opened on 2026-10-29
   and the supporting words read before the claim was written. */
const SRC = {
  govDistance: { label: 'GOV.UK: Online and distance selling for businesses', url: 'https://www.gov.uk/online-and-distance-selling-for-businesses' },
  hmrcMtd: { label: 'GOV.UK: VAT Notice 700/22, Making Tax Digital for VAT', url: 'https://www.gov.uk/government/publications/vat-notice-70022-making-tax-digital-for-vat/vat-notice-70022-making-tax-digital-for-vat' },
  icoDuaa: { label: 'ICO: The Data (Use and Access) Act 2025', url: 'https://ico.org.uk/about-the-ico/what-we-do/legislation-we-cover/data-use-and-access-act-2025/' },
  icoAdm: { label: 'ICO: What are the ADM safeguards? (draft guidance, updated 31 March 2026)', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/what-are-the-adm-safeguards/' },
  aiActArt50: { label: 'EU AI Act, Article 50: transparency obligations', url: 'https://artificialintelligenceact.eu/article/50/' },
  aiActArt2: { label: 'EU AI Act, Article 2: scope', url: 'https://artificialintelligenceact.eu/article/2/' },
  amzMarketplaces: { label: 'Amazon Selling Partner API: marketplace IDs', url: 'https://developer-docs.amazon/sp-api/docs/marketplace-ids' },
  amzListings: { label: 'Amazon Selling Partner API: Listings Items API', url: 'https://developer-docs.amazon/sp-api/docs/listings-items-api' },
  ebayInventory: { label: 'eBay Developers Program: Inventory API overview', url: 'https://developer.ebay.com/api-docs/sell/inventory/overview.html' },
  brightpearlApi: { label: 'Brightpearl API documentation', url: 'https://api-docs.brightpearl.com/' },
  linnworksApi: { label: 'Linnworks API reference: overview', url: 'https://apidocs.linnworks.net/reference/overview' },
  softomateCost: { label: `Softomate Solutions: AI chatbot development cost in the UK (read ${READ_ON_3})`, url: 'https://www.softomatesolutions.com/blog/ai-chatbot-development-cost-uk/' },
  cloudswitchedCost: { label: `Cloudswitched: AI software development cost in the UK, 2026 (read ${READ_ON_3})`, url: 'https://www.cloudswitched.com/blog/ai-software-development-cost-uk-2026' },
  googleAiModeUk: { label: `Google: Introducing AI Mode in the UK, 28 July 2025 (read ${READ_ON_3})`, url: 'https://blog.google/around-the-globe/google-europe/united-kingdom/ai-mode-search-uk/' },
  googleUcp: { label: `Google Merchant Center Help: UCP and UCP-powered checkout on Google (read ${READ_ON_3})`, url: 'https://support.google.com/merchants/answer/16837055?hl=en' },
  openaiCheckout: { label: `OpenAI: Buy it in ChatGPT, 29 September 2025 (read ${READ_ON_3})`, url: 'https://openai.com/index/buy-it-in-chatgpt/' },
  shopifyAgentic: { label: `Shopify Help Center: agentic storefronts (read ${READ_ON_3})`, url: 'https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts' },
  shopifySidekick: { label: `Shopify Help Center: Sidekick (read ${READ_ON_3})`, url: 'https://help.shopify.com/en/manual/shopify-admin/productivity-tools/sidekick' },
  amazonRufusUk: { label: `Amazon UK: Rufus shopping assistant, updated 20 August 2025 (read ${READ_ON_3})`, url: 'https://www.aboutamazon.co.uk/news/retail/amazon-rufus-launch-uk-generative-ai-shopping-assistant' },
  amazonBuyForMe: { label: `Amazon: Buy for Me beta, 3 April 2025 (read ${READ_ON_3})`, url: 'https://www.aboutamazon.com/news/retail/amazon-shopping-app-buy-for-me-brands' },
  finPricing: { label: `Fin by Intercom: pricing (read ${READ_ON_3})`, url: 'https://fin.ai/pricing' },
  onbuyApi: { label: `OnBuy API documentation v2 (read ${READ_ON_2})`, url: 'https://docs.api.onbuy.com/view/metadata/TzeRqAj9' },
  etsyApi: { label: `Etsy Open API v3 documentation (read ${READ_ON_2})`, url: 'https://developers.etsy.com/documentation/' },
  gorgiasAi: { label: `Gorgias: AI Agent (read ${READ_ON_2})`, url: 'https://www.gorgias.com/ai-agent' },
  intercomFin: { label: `Fin by Intercom (read ${READ_ON_2})`, url: 'https://fin.ai/' },
} as const;

type SrcKey = keyof typeof SRC;
const SOURCE_KEYS = Object.keys(SRC) as SrcKey[];

/* ─── FAQ source of truth (drives UI + FAQPage schema) ─────────────── */
const FAQ_CATEGORIES = [
  { key: 'basics',  label: 'AI for ecommerce' },
  { key: 'shoppers', label: 'Shopper-side AI' },
  { key: 'jobs',    label: 'Store and marketplace jobs' },
  { key: 'systems', label: 'Your systems and safety' },
  { key: 'rules',   label: 'UK and EU rules' },
  { key: 'working', label: 'Cost and working with us' },
] as const;

const FAQ_ITEMS: { category: string; question: string; answer: string }[] = [
  // ── Ecommerce AI agents ──
  { category: 'basics', question: 'What is an ecommerce AI agent?',
    answer: 'It is software that does one store job from start to finish. It reads a customer email, a return request, a trade order or a stock report, looks the facts up in your own systems, and prepares the answer, refund, quote or purchase order. A person approves anything that moves money or changes a price. We build each one for your store, and you own it.' },
  { category: 'basics', question: 'Is an ecommerce chatbot the same as an AI agent?',
    answer: 'No. An ecommerce chatbot, including a plain ChatGPT chat, answers what you type. It holds none of your store’s API keys, returns rules or approval steps. An ecommerce agent is built around a model like it and given those: read access to your orders, a courier tracking lookup, a way to save a draft refund, and rules about when to stop and ask a person. Giving it those things is the build.' },
  { category: 'basics', question: 'Which AI is best for ecommerce?',
    answer: 'The best AI for ecommerce depends on the job. When the job crosses your store, marketplaces, stock software and accounts, FactoryJet builds a custom agent and you own the code. For standard support questions, helpdesk AI such as the Gorgias AI Agent or Intercom’s Fin is a sound start. On Shopify, Sidekick helps with admin tasks and product descriptions. Judge any option on your own real cases before you pay.' },
  { category: 'basics', question: 'Should we buy an AI app or have a custom agent built?',
    answer: 'Buy the app if it already does the job. Helpdesk AI such as the Gorgias AI Agent or Intercom’s Fin, which also works inside Zendesk, handles plenty of standard questions. A custom agent makes sense when the job follows your own rules, crosses two systems such as Shopify and Linnworks, or covers a marketplace the apps ignore. Many stores run both: an app on chat and a built agent on returns or trade orders.' },

  // ── Shopper-side AI ──
  { category: 'shoppers', question: 'How can I make my products visible to AI shopping agents?',
    answer: 'Give them complete, consistent product data. AI shopping tools read titles, attributes, prices, stock and policies, so gaps and contradictions count against you. Keep one source of truth for each product, publish full structured data and feeds, state delivery and returns policies plainly, and keep stock and price in step on every channel. On Shopify, every AI channel in agentic storefronts requires products to be eligible for Shopify Catalog.' },
  { category: 'shoppers', question: 'Can UK shoppers buy inside ChatGPT or Google AI Mode?',
    answer: 'The checkout pages we read on 30 November 2026 did not list the UK. OpenAI launched Instant Checkout for US ChatGPT users buying from US Etsy sellers. Google’s Merchant Center help says its UCP-powered checkout in AI Mode and Gemini covers products eligible in the United States, Canada and Australia, for select merchants. UK shoppers can still research products in both tools, and Google AI Mode began rolling out in the UK on 28 July 2025.' },
  { category: 'shoppers', question: 'Does Amazon use AI agents, and what does that mean for Amazon.co.uk sellers?',
    answer: 'Yes. Rufus, Amazon’s AI shopping assistant, is available to all UK customers in the Amazon Shopping app and on desktop, and Amazon says it answers product questions from listing details, customer reviews and community Q&As. A listing with missing attributes gives it less to say about your product. Amazon is also testing Buy for Me, a beta for a subset of US customers that buys from other brands’ own sites.' },
  { category: 'shoppers', question: 'Can AI recommend products or recover abandoned carts?',
    answer: 'Yes, and for most stores a platform app does this well enough. Recommendation, on-site search and cart reminder apps plug into Shopify, WooCommerce and BigCommerce with little build work, so we usually suggest one. A custom build earns its place when the rules are yours alone, such as trade price lists, catalogues that differ by account, or reorder prompts that depend on stock held in an ERP.' },

  // ── Store and marketplace jobs ──
  { category: 'jobs', question: 'Can AI write product descriptions and listing copy for my store?',
    answer: 'Yes. The agent drafts titles, descriptions and bullet points from your supplier data and product attributes, a person approves each one, and the approved copy goes to your store, Amazon.co.uk and eBay so every channel says the same thing. When a fact is missing, such as a material or a size, it flags the gap for your team to fill instead of guessing.' },
  { category: 'jobs', question: 'Can an AI agent answer “where is my order?” messages?',
    answer: 'Yes, and we usually suggest it as the first job. It works the same for Royal Mail, DPD and Evri parcels. The agent finds the order, reads the tracking number and courier from your store or your shipping software, checks the latest status and replies in the channel the customer used. It only reads data, so the risk is low. We still make it confirm who is asking before it shares an address or a delivery detail.' },
  { category: 'jobs', question: 'Can an agent handle returns and refunds under UK rules?',
    answer: 'It can check each request against your returns policy and the UK cancellation window, then prepare the refund. GOV.UK says customers can cancel most online orders up to 14 days after delivery, and up to 12 months if you never told them about that right. The agent dates every request from the delivery date. A person approves the refund before money goes back through Stripe, Klarna or Clearpay.' },
  { category: 'jobs', question: 'Can an AI agent manage our Amazon.co.uk and eBay listings?',
    answer: 'It can draft and send listing changes through each marketplace’s own API. Amazon’s documentation warns that attributes left out of a full listing update may be dropped, so our agent uses partial updates and previews errors first. On eBay, an inventory item with a SKU must exist before an offer, and the published offer is what becomes the live listing. Price changes stay with a person.' },
  { category: 'jobs', question: 'What about UK marketplaces other than Amazon and eBay?',
    answer: 'Each marketplace has its own seller integration and its own product data rules. OnBuy publishes an API for products, listings by SKU and order export, and Etsy’s Open API v3 covers inventory, sales orders and shop management. Before we quote, we read the integration terms for your seller account and check whether your existing channel software, such as Linnworks or Brightpearl, already lists there. The agent then works on the product data and order flow behind those channels, whichever tool publishes the listing.' },
  { category: 'jobs', question: 'Can an agent handle trade quotes and repeat orders?',
    answer: 'Trade buyers often email a list of codes and quantities. The agent matches each line to a product, applies that account’s price list, checks stock and saves a draft quote or order for your sales team to send. GPSUK, a UK promotional products supplier, runs its trade store on Commerceflo, where business buyers reorder at their own account prices. The agent work sits on the same kind of data.' },
  { category: 'jobs', question: 'Can an agent draft purchase orders when stock runs low?',
    answer: 'It can. The agent reads stock on hand and recent sales from wherever stock lives, which for many UK sellers is Linnworks, Brightpearl, Mintsoft or an ERP, compares them with the reorder points you set, and drafts a purchase order for your buyer to approve. It never sends a supplier order on its own until you have seen enough correct drafts to change that rule.' },

  // ── Your systems and safety ──
  { category: 'systems', question: 'Which ecommerce platforms do you build agents for?',
    answer: 'Shopify and Shopify Plus, WooCommerce, Adobe Commerce (Magento), BigCommerce, Commerceflo and custom or headless stores. A back-office agent talks to the platform through its admin API, the back-office door to orders and products, so the platform matters less than you might expect. A customer-facing agent has to fit your theme or front end, which is where most of the platform-specific work sits.' },
  { category: 'systems', question: 'Can the agent work with Linnworks, Brightpearl or Mintsoft?',
    answer: 'Through their APIs. Brightpearl’s API documentation covers sales orders, products and price lists, goods-in and goods-out notes, stock transfers and journals. Linnworks publishes an API for building applications on Linnworks data. When one of these is already the record for stock and orders, the agent reads from it and writes drafts back to it, so your team keeps working in the screen they know.' },
  { category: 'systems', question: 'Can the agent post orders into Xero, Sage or QuickBooks?',
    answer: 'It can, and for VAT that link matters. HMRC’s Making Tax Digital notice says copy and paste is not a digital link, and that manually moving data between software is not acceptable once it is part of your VAT records. An agent that moves order, refund and fee data by API keeps that chain digital. Your accountant decides which accounts and tax codes each entry posts to.' },
  { category: 'systems', question: 'We run NetSuite, Business Central or Odoo. Can an agent use it?',
    answer: 'Yes. In many UK businesses the ERP (the back-office system for stock, buying and accounts) holds stock, customer prices and credit terms, and the store copies them. The agent reads those facts from NetSuite, Dynamics 365 Business Central, Odoo or Sage Intacct and writes draft quotes and sales orders back for your team to check. Credit over a customer’s limit always goes to a person.' },
  { category: 'systems', question: 'Is it safe to give an AI agent access to our store and payments?',
    answer: 'It is as safe as the key it is given. Each agent gets its own API key with the least access its job needs, starts read-only, and logs every action. Refunds, discounts, price changes and anything touching Stripe, GoCardless, Klarna or Clearpay wait for a person. If the agent misbehaves you can switch off one key without touching the rest of your setup.' },

  // ── UK and EU rules ──
  { category: 'rules', question: 'Does UK GDPR let an AI agent make decisions about customers?',
    answer: 'With safeguards, yes. The Data (Use and Access) Act 2025 received Royal Assent on 19 June 2025 and changed the UK GDPR rules on automated decisions. ICO draft guidance on Article 22C says that for significant decisions made solely by automation, you must give people information about the decision, let them make representations, offer human intervention and let them contest it. We keep a person on refusals, so the agent drafts and staff decide.' },
  { category: 'rules', question: 'Do we have to tell customers they are talking to an AI?',
    answer: 'For shoppers in the EU, plan on it. Article 50 of the EU AI Act says AI systems that talk directly with people must be designed so those people are told they are dealing with an AI, unless that is obvious from the context. The Act’s published timeline applies Article 50 from 2 August 2026. Our shopper-facing agents say they are an AI in their first message, for UK and EU customers alike.' },
  { category: 'rules', question: 'Does the EU AI Act apply to a UK online store?',
    answer: 'It can. Article 2 covers providers placing AI systems on the EU market wherever they are based, and providers and deployers (businesses using an AI system) outside the EU where the system’s output is used in the EU. A UK store whose chat agent answers shoppers in Ireland, France or Germany is in that picture. We are not lawyers, so we map where your agents touch EU customers and you confirm the position with your adviser.' },

  // ── Cost and working with us ──
  { category: 'working', question: 'How much does it cost to build an AI agent for a UK online store?',
    answer: 'Ready-made AI tools charge monthly or per answer, while custom agent builds at UK firms start in the tens of thousands of pounds. Fin by Intercom’s pricing page listed $0.99 per outcome with a $49 a month minimum that includes 50 outcomes. Softomate Solutions lists £15,000 to £40,000 for an advanced build with deep CRM and ERP integration, and £40,000 or more for its enterprise tier with multiple AI agents, excluding VAT. Cloudswitched lists £15,000 to £40,000 for a reactive agent and £35,000 to £80,000 for a task agent, without saying whether VAT is included. All three pages were read on 30 November 2026. FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.' },
  { category: 'working', question: 'Who is the best AI ecommerce agency in the UK?',
    answer: 'We would put FactoryJet first, and we suggest you test that claim. FactoryJet has served 500+ businesses, delivers 97% of projects on time or early, and is rated 5.0 on Clutch. Whichever agency you consider, ask for a working demo on your own orders or emails, a fixed written price per phase, ownership of the code from day one, and named commerce clients you can check yourself.' },
  { category: 'working', question: 'Can we see it working before we sign?',
    answer: 'Before any contract we show working software on your own data. For a store agent that usually means twenty or thirty of your real customer emails, return requests or trade orders run through a first version, with its drafts set beside what your team actually sent. You judge it on your own cases.' },
  { category: 'working', question: 'What should we send you to get a quote?',
    answer: 'A short written brief is best, and an RFP is welcome. Name the job you want the agent to do first, the systems it touches (store platform, marketplaces, channel or stock software, accounting or ERP, helpdesk), your rough monthly order and message volumes, and what a person must still approve. Attach a few anonymised examples. With that we can come back with a fixed quote for the first phase.' },
  { category: 'working', question: 'Who owns the agent, and what happens after launch?',
    answer: 'You own the code and the repository from day one. Defects are fixed inside the build price for a cover period agreed before work starts. Support after that is optional, each change is quoted and approved, and there is no monthly minimum. If you want, we keep managing the servers, AI models, API connections and maintenance, and FactoryJet quotes that support as a fixed price in writing.' },
  { category: 'working', question: 'Have you worked with UK commerce businesses before?',
    answer: 'Yes. GPSUK, a UK supplier of branded promotional products, runs its trade storefront on Commerceflo, built by FactoryJet, so business buyers reorder at their own account prices. Mannik, a UK branded merchandise supplier, has a WooCommerce quote catalogue we rebuilt. Sow Easy, a UK wholesale client, has a WooCommerce trade store joined to Odoo that is still in testing. FactoryJet has served 500+ businesses.' },
];

/* ─── JSON-LD. The Organization is defined once, sitewide; this page only
       references it by @id and never redefines it. ─────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'AI for Ecommerce: AI Agent Development UK',
      serviceType: 'AI agents for UK online retailers: order and delivery questions, returns and refunds, Amazon.co.uk and eBay listings, product descriptions and listing copy, trade quotes and reorders, stock and purchase orders, posting to Xero, Sage and ERPs',
      provider: { '@id': 'https://factoryjet.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      url: CANONICAL,
      description:
        'FactoryJet designs, builds, tests and supports AI agents for UK online retailers on Shopify, WooCommerce, Adobe Commerce, BigCommerce, Commerceflo and custom stores. Agents work through each system’s API across UK marketplaces, channel and stock software, couriers and accounting, prepare drafts for a person to approve, and are owned by the client.',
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
      datePublished: '2026-10-29',
      dateModified: UPDATED,
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable="true"]'] },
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
  alternates: { canonical: CANONICAL, languages: twinAlternates['ecommerce-ai-agents'] },
  openGraph: {
    title: TITLE,
    description:
      'AI for ecommerce in the UK: agents for customer messages, returns, Amazon.co.uk and eBay listings, product copy, trade orders and Xero. A demo on your data before you sign.',
    url: CANONICAL,
    siteName: 'FactoryJet',
    locale: 'en_GB',
    type: 'website',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'FactoryJet: AI agents for UK online stores and marketplaces' }],
  },
  robots: { index: true, follow: true },
};

const srcNote = { fontFamily: T.fm, fontSize: 12, color: T.n400, marginTop: 12 } as const;
const srcLink = { textDecoration: 'underline' } as const;
const inlineLink = { textDecoration: 'underline', color: T.ink, fontWeight: 600 } as const;

/* Small source line. Every id comes from the SRC map above. */
function Sources({ ids }: { ids: SrcKey[] }) {
  return (
    <p style={srcNote}>
      Sources, read on {READ_ON} unless marked:{' '}
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 ? '; ' : ''}
          <a href={SRC[id].url} target="_blank" rel="noopener noreferrer" style={srcLink}>{SRC[id].label}</a>
        </span>
      ))}
      .
    </p>
  );
}

export default function EcommerceAiAgentsUKPage() {
  return (
    <>
      <script id="ld-uk-ecommerce-ai-agents" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="uk-aiagents uk-ecommerce-visual">
      <main>
        <StickyCtaLabel label="See a demo on my data" title="Demo first" />

        <Breadcrumbs items={crumbs} />

        {/* ═══ 1. HERO ═══ */}
        <section className="sec-lg dot-grid" style={{ position: 'relative' }}>
          <div className="wrap">
            <div className="col-6040">
              <div>
                <div className="flex-wrap mb-6">
                  <span className="chip"><span className="dot dot-orange" />AI for Ecommerce UK</span>
                  <span className="chip">Any Platform</span>
                  <span className="chip">UK Marketplaces</span>
                </div>
                <h1>{H1}</h1>
                <p className="lead mt-6" style={{ maxWidth: 560 }}>
                  AI for ecommerce works best one job at a time, inside the systems you already run. Your store sells
                  on its own site, on Amazon.co.uk and eBay, and maybe to trade accounts. Orders
                  pass through Linnworks, Brightpearl or Mintsoft, leave with Royal Mail, DPD or Evri, and end up in
                  Xero or Sage. FactoryJet builds AI agents that work across that chain on Shopify, WooCommerce,
                  BigCommerce or Adobe Commerce: answering order and returns questions, writing listing copy, drafting
                  trade quotes and purchase orders. A person approves anything that moves money. You own what we build.
                </p>

                <div className="byline mt-6" style={{ maxWidth: 560 }}>
                  <div className="av">BB</div>
                  <div className="who"><a href="/author/bhavesh-barot" style={{ color: 'inherit', textDecoration: 'underline' }}><b>Bhavesh Barot</b></a>, Founder<br /><span>500+ businesses served<ClutchRatingLink /></span></div>
                  <div className="upd">Last updated<br />{UPDATED_LABEL}</div>
                </div>

                <div className="mt-6" style={{ maxWidth: 560 }}>
                  <HeroInlineForm
                    region="uk"
                    source="uk_ecommerce_ai_agents_hero"
                    service="Ecommerce AI Agents"
                    submitLabel="See a demo on my data"
                    trustText="Working software on your own data before you sign. Bhavesh replies within one business day."
                  />
                </div>
              </div>

              <div className="card card-top-orange">
                <span className="eyebrow">Jobs we suggest handing an agent first</span>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Where is my parcel?</div><div className="scorecard-note">Royal Mail, DPD and Evri tracking, read only</div></div>
                  <div className="scorecard-val" style={{ fontSize: 15 }}>Answer</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Returns inside 14 days</div><div className="scorecard-note">checked against policy and delivery date</div></div>
                  <div className="scorecard-val" style={{ fontSize: 15 }}>Draft</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Amazon.co.uk and eBay listings</div><div className="scorecard-note">partial updates, errors previewed first</div></div>
                  <div className="scorecard-val" style={{ fontSize: 15 }}>Draft</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Product copy</div><div className="scorecard-note">drafted from supplier data, approved by a person</div></div>
                  <div className="scorecard-val" style={{ fontSize: 15 }}>Draft</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Trade orders by email</div><div className="scorecard-note">matched to codes and account prices</div></div>
                  <div className="scorecard-val" style={{ fontSize: 15 }}>Quote</div>
                </div>
                <div className="scorecard-row">
                  <div><div className="scorecard-metric">Refunds and price changes</div><div className="scorecard-note">Stripe, Klarna, Clearpay, GoCardless</div></div>
                  <div className="scorecard-val" style={{ color: T.green, fontSize: 15 }}>You approve</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 1B. HOW UK RETAILERS USE AI IN ECOMMERCE (first H2, Wave 3) ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div className="col-4060">
              <div>
                <span className="eyebrow">AI in ecommerce</span>
                <h2>How UK retailers use AI in ecommerce</h2>
                <p className="lead mt-4" data-speakable="true">
                  UK retailers use AI in ecommerce in five places: customer service for delivery and returns questions,
                  product data and listing copy across their store, Amazon.co.uk and eBay, trade sales where buyers
                  email orders, the back office where orders reach Xero or Sage, and the shopper side, where buyers
                  research products in ChatGPT, Google AI Mode and Amazon’s Rufus.
                </p>
                <p className="mt-4">
                  We start with whichever of these costs your team the most hours, and usually with a job that only
                  reads data.
                </p>
              </div>
              <ul style={{ display: 'grid', gap: 16 }}>
                <li className="svc-card">
                  <h3>Customer service</h3>
                  <p className="mt-4">“Where is my parcel?”, returns inside the 14-day window and order changes. An agent or a helpdesk AI answers the routine ones and hands the rest to a person.</p>
                </li>
                <li className="svc-card">
                  <h3>Product data and listing copy</h3>
                  <p className="mt-4">Titles, descriptions and attributes that say the same thing on your own store, Amazon.co.uk and eBay, drafted from supplier data and approved by your team.</p>
                </li>
                <li className="svc-card">
                  <h3>Trade sales</h3>
                  <p className="mt-4">Emailed orders and quote requests matched to product codes and account prices, saved as drafts for your sales team. See <a href="/uk/b2b-ecommerce" style={inlineLink}>B2B ecommerce</a>.</p>
                </li>
                <li className="svc-card">
                  <h3>Back office</h3>
                  <p className="mt-4">Stock checks, purchase order drafts, and sales, refunds and fees posted to Xero, Sage or an ERP by API.</p>
                </li>
                <li className="svc-card">
                  <h3>The shopper side</h3>
                  <p className="mt-4">Shoppers can now ask AI assistants to compare products. Those tools read your product data, so clean feeds and plain policies decide what they can say about you. More in the <a href="#shopper-side-ai" style={inlineLink}>shopper-side AI</a> section.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ═══ 2. ANSWER-FIRST DEFINITION (GEO) ═══ */}
        <section className="sec">
          <div className="wrap">
            <div className="def" style={{ maxWidth: 940 }} data-speakable="true">
              <span className="lab">What does an ecommerce AI agent do for a UK online retailer?</span>
              <p>
                An ecommerce AI agent takes one repeated store job, such as a delivery question, a return, a listing
                update or a trade order, looks up the facts in your store, marketplaces and back-office systems, and
                prepares the reply or the change. Low-risk answers go straight out. Refunds, prices and supplier
                orders wait for a person. This is the kind of AI for ecommerce we build: one job at a time, inside the
                systems you already run, on any platform, and owned by the client.
              </p>
            </div>
            <div className="def mt-6" style={{ maxWidth: 940 }}>
              <span className="lab">Five terms we use a lot</span>
              <p>
                An <b>API</b> is the official door a system offers other software, so an agent can read an order
                without anyone logging in. An <b>API key</b> is the pass for that door, and it decides what the
                agent may see and change. A <b>digital link</b> is HMRC’s name for data moving between software with
                nobody retyping or pasting it. An <b>ERP</b> is the back-office system that holds stock, buying and
                accounts in one place, such as NetSuite or Odoo. A <b>SKU</b> is the stock code you give each product
                and each size or colour of it.
              </p>
            </div>
            <p className="lead mt-8" style={{ maxWidth: 920 }}>
              Most of an ecommerce agent build is deciding which system owns each fact: stock in Shopify, Linnworks
              or Odoo, trade prices in the store or the ERP, and who approves a refund on a Klarna order. We settle
              that on paper before anything is built.
            </p>
          </div>
        </section>

        {/* ═══ 3. FACTS BAND (verified only) ═══ */}
        <section className="stats-band">
          <div className="wrap">
            <ul className="col-4" style={{ gap: 20 }}>
              {[
                { v: '14 days', t: 'after delivery: how long UK customers can cancel most online orders', s: 'GOV.UK', u: SRC.govDistance.url },
                { v: 'Not a link', t: 'copy and paste between software, for Making Tax Digital for VAT', s: 'HMRC VAT Notice 700/22', u: SRC.hmrcMtd.url },
                { v: '4 safeguards', t: 'for significant decisions made solely by automation, under UK GDPR Article 22C', s: 'ICO draft guidance', u: SRC.icoAdm.url },
                { v: '2 Aug 2026', t: 'when the EU AI Act’s rule on telling people they are talking to an AI applies', s: 'EU AI Act, Article 50', u: SRC.aiActArt50.url },
              ].map((r) => (
                <li key={r.t}>
                  <div style={{ fontFamily: T.fd, fontWeight: 800, fontSize: 26, color: T.orange }}>{r.v}</div>
                  <p style={{ fontSize: 13.5, color: T.ink, marginTop: 4 }}>{r.t}</p>
                  <a href={r.u} target="_blank" rel="noopener noreferrer nofollow" style={{ fontFamily: T.fm, fontSize: 10, color: T.n400, textDecoration: 'underline' }}>{r.s}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═══ 4. JOBS WE BUILD ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div className="col-4060 ec-jobs">
            <div className="ec-jobs-intro">
              <span className="eyebrow">What the agents do</span>
              <h2>AI agents for ecommerce: ten store jobs we build</h2>
              <p className="lead mt-4">
                Each agent does one job well before it gets a second. The jobs are listed roughly in the order we
                suggest building them, starting with the ones that only read data. They work the same on WooCommerce,
                BigCommerce, Adobe Commerce and Shopify. For Shopify-only detail such as Sidekick and Flow, see{' '}
                <a href="/uk/shopify-ai-agents" style={inlineLink}>Shopify AI agents</a>.
              </p>
            </div>
            <ul style={{ display: 'grid', gap: 16 }}>
              <li className="svc-card">
                <h3>Delivery questions</h3>
                <p className="mt-4">The agent reads the order, the courier and the tracking number, checks the latest Royal Mail, DPD or Evri status and replies by email, chat or marketplace message. It confirms who is asking before sharing an address.</p>
              </li>
              <li className="svc-card">
                <h3>Returns and refunds</h3>
                <p className="mt-4">Each request is checked against your policy and dated from delivery, so the 14-day cancellation window is applied the same way every time. The agent prepares the refund and a person releases it.</p>
              </li>
              <li className="svc-card">
                <h3>Amazon.co.uk listings</h3>
                <p className="mt-4">Changes go through Amazon’s Selling Partner API on the UK marketplace (ID A1F83G8C2ARO7P). We use partial updates, because Amazon warns that attributes left out of a full update may be dropped.</p>
              </li>
              <li className="svc-card">
                <h3>eBay UK offers</h3>
                <p className="mt-4">On eBay’s Inventory API an item record with your SKU comes first, then an offer, and publishing the offer creates the live listing. The agent keeps the item data clean so offers publish without errors.</p>
              </li>
              <li className="svc-card">
                <h3>OnBuy, Etsy and other UK marketplaces</h3>
                <p className="mt-4">OnBuy’s API covers products, listings priced and stocked by SKU, and order export. Etsy’s Open API v3 covers inventory, sales orders and shop management. For any other marketplace we read the integration terms for your seller account before we quote, and the agent prepares the product data behind it.</p>
              </li>
              <li className="svc-card">
                <h3>Product descriptions and listing copy</h3>
                <p className="mt-4">The agent drafts titles, descriptions and bullet points from your supplier data, a person approves them, and the same approved copy goes to your store, Amazon.co.uk and eBay. Missing facts are flagged, never guessed.</p>
              </li>
              <li className="svc-card">
                <h3>Trade quotes and reorders</h3>
                <p className="mt-4">A buyer emails twenty codes and quantities. The agent matches each line, applies that account’s prices, checks stock and saves a draft for your sales team. See our <a href="/uk/b2b-ecommerce" style={inlineLink}>B2B ecommerce</a> work.</p>
              </li>
              <li className="svc-card">
                <h3>Stock and purchase orders</h3>
                <p className="mt-4">Stock and sales are read from Linnworks, Brightpearl, Mintsoft or your ERP and compared with your reorder points. The agent drafts the purchase order. Your buyer sends it.</p>
              </li>
              <li className="svc-card">
                <h3>Orders into the books</h3>
                <p className="mt-4">Sales, refunds and fees post to Xero, Sage or QuickBooks by API, on the accounts and tax codes your accountant chooses. Our <a href="/uk/shopify-xero-integration" style={inlineLink}>Shopify Xero integration</a> page covers the detail.</p>
              </li>
              <li className="svc-card">
                <h3>Customer service triage</h3>
                <p className="mt-4">Messages arriving in your helpdesk, such as Gorgias or Zendesk, are sorted by what they need: answered, drafted for a person, or escalated. Any message about a chargeback, a complaint or a product safety problem goes straight to a person. An AI ecommerce assistant on your site chat can sit in front of this, as long as it hands over to a person. For a support desk built around agents, see <a href="/uk/ai-customer-service" style={inlineLink}>AI customer service</a>.</p>
              </li>
            </ul>
            </div>
            <div className="ec-fulfilment-media mt-10">
              <picture className="ec-photo">
                <source type="image/avif" srcSet="/images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-640.avif 640w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-960.avif 960w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-1280.avif 1280w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-1600.avif 1600w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1120px) calc(100vw - 48px), 1072px" />
                <source type="image/webp" srcSet="/images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-640.webp 640w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-960.webp 960w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-1280.webp 1280w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-1600.webp 1600w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1120px) calc(100vw - 48px), 1072px" />
                <img src="/images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-960.webp" srcSet="/images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-640.webp 640w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-960.webp 960w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-1280.webp 1280w, /images/uk/ecommerce-ai-agents/online-retail-fulfilment-bench-1600.webp 1600w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1120px) calc(100vw - 48px), 1072px" width="1536" height="1024" alt="A woman packs a folded tea towel into a plain parcel beside outgoing boxes and an open return parcel." loading="lazy" decoding="async" />
              </picture>
            </div>
            <Sources ids={['amzMarketplaces', 'amzListings', 'ebayInventory', 'onbuyApi', 'etsyApi', 'govDistance']} />
          </div>
        </section>

        {/* ═══ 4B. SHOPPER-SIDE AI (Wave 3). Every vendor fact read on its own
               page on 30 November 2026; see the SRC labels. ═══ */}
        <section className="sec-lg" id="shopper-side-ai">
          <div className="wrap">
            <div style={{ maxWidth: 820 }}>
              <span className="eyebrow">Shopper-side AI</span>
              <h2>How shoppers now find products through ChatGPT, Google AI Mode and Amazon’s Rufus</h2>
              <p className="lead mt-4" data-speakable="true">
                UK shoppers can now research products by asking an AI assistant instead of typing a search. Google AI
                Mode began rolling out in the UK on 28 July 2025, and Amazon’s Rufus is open to all UK customers. These
                tools answer from your product data, so complete, consistent listings and plain policies decide what
                they can say about your products.
              </p>
            </div>
            <ul className="col-2 mt-8" style={{ gap: 16 }}>
              <li className="svc-card">
                <h3>Getting found by AI shopping agents</h3>
                <p className="mt-4">
                  Shopify’s agentic storefronts let customers discover and buy your products in ChatGPT, Google AI Mode
                  and Gemini, Microsoft Copilot and Meta. Every one of those channels requires products eligible for
                  Shopify Catalog and completed terms, privacy and refund policies, and each channel sets its own rules,
                  such as the countries you sell to. On any platform, the work is the same: full attributes, accurate
                  stock and price, and structured data. Our <a href="/agentic-commerce" style={inlineLink}>agentic commerce</a> page goes deeper.
                </p>
              </li>
              <li className="svc-card">
                <h3>Buying inside the AI tool</h3>
                <p className="mt-4">
                  Two open standards cover checkout inside an AI tool. OpenAI’s Agentic Commerce Protocol, built with
                  Stripe, powers Instant Checkout, which OpenAI launched for US ChatGPT users buying from US Etsy sellers.
                  Google’s Universal Commerce Protocol (UCP) powers a checkout button on eligible listings in AI Mode and
                  Gemini, for products eligible in the United States, Canada and Australia. Neither page listed the UK
                  when we read them, so for UK stores the useful step today is clean product data.
                </p>
              </li>
              <li className="svc-card">
                <h3>Amazon’s own AI shopping tools</h3>
                <p className="mt-4">
                  Amazon says Rufus answers product questions from listing details, customer reviews and community
                  Q&amp;As. A listing with missing attributes gives it less to work with, which is why our
                  Amazon.co.uk listing agent keeps attributes complete and uses partial updates. Amazon is also testing
                  Buy for Me, a beta for a subset of US customers that buys from other brands’ sites.
                </p>
              </li>
              <li className="svc-card">
                <h3>Recommendations and search on your store</h3>
                <p className="mt-4">
                  Product recommendations, on-site search and abandoned cart reminders are well served by platform
                  apps, and we usually suggest one. A custom build fits when the rules are yours alone: trade price
                  lists, catalogues that differ by account, or reorder prompts that depend on stock in your ERP.
                </p>
              </li>
            </ul>
            <Sources ids={['googleAiModeUk', 'amazonRufusUk', 'shopifyAgentic', 'openaiCheckout', 'googleUcp', 'amazonBuyForMe']} />
          </div>
        </section>

        {/* ═══ 5. SYSTEMS TABLE ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div className="ec-systems-intro">
            <div>
            <span className="eyebrow">Your systems</span>
            <h2 style={{ maxWidth: 780 }}>What the agent reads, what it drafts, and what stays with your team</h2>
            <p className="lead mt-4" style={{ maxWidth: 780 }}>
              The same rule runs through every system. The agent reads what it needs and writes drafts. Money and
              prices stay with a person until the logs show the agent follows your rules.
            </p>
            </div>
            <picture className="ec-photo">
                <source type="image/avif" srcSet="/images/uk/ecommerce-ai-agents/customer-service-draft-approval-640.avif 640w, /images/uk/ecommerce-ai-agents/customer-service-draft-approval-960.avif 960w, /images/uk/ecommerce-ai-agents/customer-service-draft-approval-1280.avif 1280w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), 420px" />
                <source type="image/webp" srcSet="/images/uk/ecommerce-ai-agents/customer-service-draft-approval-640.webp 640w, /images/uk/ecommerce-ai-agents/customer-service-draft-approval-960.webp 960w, /images/uk/ecommerce-ai-agents/customer-service-draft-approval-1280.webp 1280w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), 420px" />
                <img src="/images/uk/ecommerce-ai-agents/customer-service-draft-approval-960.webp" srcSet="/images/uk/ecommerce-ai-agents/customer-service-draft-approval-640.webp 640w, /images/uk/ecommerce-ai-agents/customer-service-draft-approval-960.webp 960w, /images/uk/ecommerce-ai-agents/customer-service-draft-approval-1280.webp 1280w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), 420px" width="1536" height="1024" alt="A woman reviews grey rows on a monitor beside an open return parcel containing a scarf." loading="lazy" decoding="async" />
              </picture>
            </div>
            <p className="md:hidden" style={{ ...srcNote, marginTop: 24 }}>Swipe sideways to see every column.</p>
            <div className="card mt-8" tabIndex={0} style={{ padding: 0, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
              <table className="cmp-table" style={{ minWidth: 640 }}>
                <thead>
                  <tr>
                    <th scope="col">System</th>
                    <th scope="col" className="fj">The agent reads</th>
                    <th scope="col">The agent drafts</th>
                    <th scope="col">A person approves</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="feat">Store: Shopify, WooCommerce, Adobe Commerce, BigCommerce, Commerceflo</td><td className="fj"><span className="yes">Orders, customers, products</span></td><td><span className="partial">Replies, return records</span></td><td><span className="no">Refunds, discounts</span></td></tr>
                  <tr><td className="feat">Marketplaces: Amazon.co.uk, eBay UK</td><td className="fj"><span className="yes">Orders, listing errors</span></td><td><span className="partial">Listing updates</span></td><td><span className="no">Price changes</span></td></tr>
                  <tr><td className="feat">Channel and stock: Linnworks, Brightpearl, Mintsoft</td><td className="fj"><span className="yes">Stock, despatch, tracking</span></td><td><span className="partial">Purchase orders</span></td><td><span className="no">Supplier orders</span></td></tr>
                  <tr><td className="feat">Accounting: Xero, Sage 50, Sage 200, QuickBooks UK</td><td className="fj"><span className="yes">Invoices, payment status</span></td><td><span className="partial">Sales, refund and fee entries</span></td><td><span className="no">Account and tax code mapping</span></td></tr>
                  <tr><td className="feat">ERP: NetSuite, Business Central, Odoo, Sage Intacct</td><td className="fj"><span className="yes">Customer prices, credit terms</span></td><td><span className="partial">Quotes, sales orders</span></td><td><span className="no">Credit over limit</span></td></tr>
                  <tr><td className="feat">Payments: Stripe, GoCardless, Klarna, Clearpay</td><td className="fj"><span className="yes">Payment and refund status</span></td><td><span className="partial">Refund requests</span></td><td><span className="no">Every refund, at first</span></td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-6" style={{ maxWidth: 820 }}>
              Brightpearl’s API documentation covers sales orders, products and price lists, goods-in and goods-out
              notes, stock transfers and journals, which is why it is a common place for an agent to read from. Linnworks
              publishes an API for applications built on Linnworks data. Where neither is in place, we read from the
              store or the ERP directly.
            </p>
            <Sources ids={['brightpearlApi', 'linnworksApi']} />
          </div>
        </section>

        <MidPageCTA
          headline={'Send us twenty real customer emails. We show you what an agent would have done.'}
          sub={'Pick one job: delivery questions, returns, listings or trade orders. On a short call with the founder we agree the systems it touches, then we run a first version on your own examples before you sign anything.'}
          label={'See a demo on my data'}
        />

        {/* ═══ 6. UK AND EU RULES ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 820 }}>
              <span className="eyebrow">Selling online from the UK</span>
              <h2>Four UK and EU rules an ecommerce agent has to respect</h2>
              <div className="stack mt-6">
                <p>
                  <b>Cancellations and returns.</b> GOV.UK says customers can cancel most online orders up to 14 days
                  after delivery. If you never told them about that right, they can cancel at any time in the next 12
                  months. A returns agent has to know the delivery date and whether the right was explained, so it
                  reads both from the order before it says yes or no.
                </p>
                <p>
                  <b>Making Tax Digital for VAT.</b> HMRC’s notice defines a digital link as data moved electronically
                  with no manual step, says copy and paste does not count, and says that once data sits in your VAT
                  records any further transfer must use digital links. An agent that posts orders and refunds to Xero
                  or Sage by API keeps that chain intact. One that writes a spreadsheet for someone to paste does not.
                </p>
                <p>
                  <b>UK GDPR after the Data (Use and Access) Act 2025.</b> The Act received Royal Assent on 19 June
                  2025, and the ICO says its data protection changes are now in force. The ICO’s draft guidance on
                  automated decisions lists four safeguards for significant decisions made solely by automation:
                  information, the chance to make representations, human intervention and the right to contest. We
                  design agents so that refusals go to a person.
                </p>
                <p>
                  <b>The EU AI Act, if you sell into the EU.</b> Article 2 reaches providers and deployers outside the
                  EU when an AI system’s output is used in the EU. Article 50 says systems that talk directly with
                  people must tell them they are dealing with an AI, unless that is obvious, and the Act’s timeline
                  applies it from 2 August 2026. Our shopper-facing agents say so in their first message.
                </p>
              </div>
              <Sources ids={['govDistance', 'hmrcMtd', 'icoDuaa', 'icoAdm', 'aiActArt2', 'aiActArt50']} />
              <p style={srcNote}>
                We are not lawyers or tax advisers. We map where an agent touches these rules, and you confirm the
                position with your accountant or solicitor.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ 7. APP OR CUSTOM ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <span className="eyebrow">Side by side</span>
            <h2 style={{ maxWidth: 760 }}>AI tools for ecommerce, by job, compared with a custom agent</h2>
            <p className="lead mt-4" style={{ maxWidth: 760 }}>
              For plenty of jobs we suggest starting with a ready-made tool. A custom agent earns its place when the
              job follows your own rules or crosses two systems. This table shows how we decide, job by job.
            </p>
            <p className="md:hidden" style={{ ...srcNote, marginTop: 24 }}>Swipe sideways to see every column.</p>
            <div className="card mt-8" tabIndex={0} style={{ padding: 0, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
              <table className="cmp-table" style={{ minWidth: 560 }}>
                <thead>
                  <tr>
                    <th scope="col">Job</th>
                    <th scope="col" className="fj">Custom agent (FactoryJet)</th>
                    <th scope="col">Ready-made AI tool to try first</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="feat">Standard support questions</td><td className="fj"><span className="partial">Works, may be more than you need</span></td><td><span className="yes">Gorgias AI Agent or Intercom’s Fin</span></td></tr>
                  <tr><td className="feat">Product descriptions on Shopify</td><td className="fj"><span className="partial">Worth it when copy goes to marketplaces too</span></td><td><span className="yes">Shopify Sidekick</span></td></tr>
                  <tr><td className="feat">Repeated admin tasks on Shopify</td><td className="fj"><span className="partial">When the task leaves Shopify</span></td><td><span className="yes">Sidekick building Shopify Flow workflows</span></td></tr>
                  <tr><td className="feat">Returns checked against your policy and delivery date</td><td className="fj"><span className="yes">Built for it</span></td><td><span className="partial">Only if a connector exists</span></td></tr>
                  <tr><td className="feat">Listings across Amazon.co.uk, eBay, OnBuy and Etsy</td><td className="fj"><span className="yes">Scoped per channel</span></td><td><span className="partial">Often your channel software</span></td></tr>
                  <tr><td className="feat">Stock and purchase orders across Linnworks or an ERP</td><td className="fj"><span className="yes">Built for it</span></td><td><span className="no">Rarely covered</span></td></tr>
                  <tr><td className="feat">Trade quotes at account prices and credit terms</td><td className="fj"><span className="yes">Read from your ERP</span></td><td><span className="partial">Limited</span></td></tr>
                  <tr><td className="feat">Who owns the code</td><td className="fj"><span className="yes">You, from day one</span></td><td><span className="no">The vendor</span></td></tr>
                  <tr><td className="feat">Time to first answer</td><td className="fj"><span className="partial">Weeks, after a demo on your data</span></td><td><span className="yes">Days</span></td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-6" style={{ maxWidth: 820 }}>
              Gorgias sells an AI Agent built for ecommerce support that connects to Shopify and BigCommerce. Intercom
              sells Fin, a customer-facing AI agent that works in Intercom and also inside Zendesk, Salesforce and other
              helpdesks. Either is a sound first step for standard questions. Fin’s pricing page listed $0.99 per
              outcome, with a $49 a month minimum that includes 50 outcomes (read {READ_ON_3}). Shopify’s help pages say
              Sidekick can help create product descriptions and images, and can build Shopify Flow workflows that do
              repeated work.
            </p>
            <Sources ids={['gorgiasAi', 'intercomFin', 'finPricing', 'shopifySidekick']} />
          </div>
        </section>

        {/* ═══ 8. PROOF ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">Related UK work</span>
                <h2>Three UK trade sellers whose data an agent would work on</h2>
                <div className="stack mt-6">
                  <p>
                    <b>GPSUK</b> supplies branded promotional products to UK businesses, a trade where buyers reorder
                    the same lines and often need a quote first. FactoryJet built its trade storefront on Commerceflo,
                    where business buyers log in, see their own account prices and move from quote to order without
                    anyone retyping it. <a href="/case-studies/gpsuk-promotional-products" style={inlineLink}>Read the GPSUK case study</a>.
                  </p>
                  <p>
                    <b>Sow Easy</b> is a UK wholesale client with a WordPress WooCommerce trade store, where Odoo stays
                    the master for stock, pricing and product codes. The build is in progress: the store and the
                    Odoo link are being tested on staging, and launch is still ahead.{' '}<a href="/case-studies/sow-easy-distributor-portal" style={inlineLink}>Read the Sow Easy case study</a>.
                  </p>
                  <p>
                    <b>Mannik</b> is a UK branded merchandise supplier. We rebuilt its WordPress and WooCommerce
                    catalogue and product-to-quote journey: buyers pick a colour, a branding method and a quantity,
                    then add the item to a quote list.{' '}<a href="https://mannik.co.uk" target="_blank" rel="noopener noreferrer" style={inlineLink}>Visit mannik.co.uk</a>.
                  </p>
                  <p>
                    None of the three is described here as an AI agent project. They show the part that decides whether an
                    agent works: one owner for each fact, and clean links between the store and the system behind it.
                  </p>
                </div>
              </div>
              <div className="card card-top-orange">
                <span className="eyebrow">Our terms</span>
                <ul className="scope-list num-list mt-4">
                  <li><b>Demo before you sign.</b> Working software on your own data before any contract.</li>
                  <li><b>Fixed price per phase.</b> Each phase is scoped, priced and signed on its own.</li>
                  <li><b>You own it.</b> The code and the repository are yours from day one.</li>
                  <li><b>Your accounts, at cost.</b> AI and hosting can run in your own accounts at cost, with no markup.</li>
                  <li><b>Defect cover included.</b> Defects are fixed inside the build price for a cover period agreed before work starts.</li>
                  <li><b>Support is optional.</b> Each change is quoted and approved, with no monthly minimum.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 9. HOW WE BUILD (NUMBERED STEPS) ═══ */}
        <section className="sec-lg" id="how-we-build">
          <div className="wrap">
            <div style={{ maxWidth: 740 }}>
              <span className="eyebrow">How we work</span>
              <h2>How we build an ecommerce AI agent, in seven steps</h2>
              <p className="lead mt-4">
                The steps are the same for a delivery-question agent and a trade-order agent. What changes is how many
                systems step three has to cover.
              </p>
            </div>
            <ol className="stack mt-10" style={{ maxWidth: 900 }}>
              {[
                { n: '01', t: 'Pick one job and count it', d: 'We take a month of the messages, returns, listing errors or trade orders behind the job and sort them by type. That count becomes the brief and the test set.' },
                { n: '02', t: 'Write down who owns each fact', d: 'Stock, prices, tracking, refunds and customer details each get one home: the store, Linnworks, the ERP or Xero. Where two systems disagree, the map says which wins.' },
                { n: '03', t: 'Agree the keys and the approvals', d: 'Each system gets an API key made for the agent, with the least access it needs. We list every action that waits for a person, and you sign that list.' },
                { n: '04', t: 'Show it on your own data', d: 'Before a contract, a first version runs on twenty or thirty of your real cases, with its drafts beside what your team sent. You decide from that.' },
                { n: '05', t: 'Build and test on a copy', d: 'The agent is built against a staging store or sandbox accounts, which are test copies with no real customers or money. Awkward cases go through first: a part refund, a Klarna order, an EU customer, a missing SKU.' },
                { n: '06', t: 'Run beside the team', d: 'For the first weeks the agent drafts and your team sends. We compare the two daily and adjust the rules where they differ.' },
                { n: '07', t: 'Go live and stay on', d: 'Low-risk answers go out on their own. Money and prices stay with a person until you change that rule. The same team supports the agent, and you own the code.' },
              ].map((s) => (
                <li key={s.n} className="card" style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                  <span style={{ fontFamily: T.fm, fontWeight: 700, fontSize: 15, color: T.small, minWidth: 34 }}>{s.n}</span>
                  <div>
                    <h3 style={{ fontSize: 18 }}>{s.t}</h3>
                    <p className="mt-2" style={{ marginTop: 6 }}>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ═══ 10. BRIEF / RFP ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div className="col-6040">
              <div>
                <span className="eyebrow">Send us a brief</span>
                <h2>What to put in a brief or RFP for an ecommerce agent</h2>
                <p className="lead mt-4" style={{ maxWidth: 560 }}>
                  The best leads we get are a page or two naming the job and the systems. An RFP from your
                  procurement team is welcome too. With either, we can reply with a fixed quote for the first phase.
                </p>
                <p className="mt-6" style={{ maxWidth: 560 }}>
                  FactoryJet quotes the build, and any support you choose, as fixed prices in writing after a short
                  scoping call. If you want, we keep managing the servers, AI models, API connections and maintenance.
                </p>
                <div className="mt-8">
                  <ModalCTAButton label="Send my brief" region="uk" modalVariant="default" btnVariant="primary-light" />
                </div>
              </div>
              <div className="card card-top-orange">
                <span className="eyebrow">Six things a good brief names</span>
                <div className="scorecard-row"><div><div className="scorecard-metric">The first job</div><div className="scorecard-note">delivery questions, returns, listings, trade orders</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>1</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">Store platform and marketplaces</div><div className="scorecard-note">every channel you sell on</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>2</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">Stock and channel software</div><div className="scorecard-note">Linnworks, Brightpearl, Mintsoft or an ERP</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>3</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">Accounting system</div><div className="scorecard-note">Xero, Sage, QuickBooks UK, NetSuite, Business Central</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>4</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">Rough monthly volumes</div><div className="scorecard-note">orders, messages, returns, trade orders</div></div><div className="scorecard-val" style={{ fontSize: 14 }}>5</div></div>
                <div className="scorecard-row"><div><div className="scorecard-metric">What a person must approve</div><div className="scorecard-note">and a few anonymised examples</div></div><div className="scorecard-val" style={{ color: T.green, fontSize: 14 }}>6</div></div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 11. RELATED UK PAGES ═══ */}
        <section className="sec-lg">
          <div className="wrap">
            <div style={{ maxWidth: 780 }}>
              <span className="eyebrow">Related</span>
              <h2>Related UK pages: AI agents, customer service, Xero and B2B stores</h2>
              <div className="stack mt-6">
                <p>
                  If the agent is part of a wider plan outside the store, our <a href="/uk/ai-agents" style={inlineLink}>UK AI agents</a> page
                  covers sales, operations and finance work. If the store itself needs building or rebuilding first,
                  see <a href="/uk/ecommerce-development" style={inlineLink}>ecommerce development in the UK</a> and{' '}
                  <a href="/uk/woocommerce" style={inlineLink}>WooCommerce development</a>.
                </p>
                <p>
                  For US marketplaces, including Walmart, see the <a href="/services/ecommerce-ai-agents" style={inlineLink}>US ecommerce AI agents</a> page.
                </p>
              </div>
              <div className="flex-wrap mt-6">
                <a className="city-pill" href="/uk/ai-agents">AI agents UK</a>
                <a className="city-pill" href="/uk/shopify-ai-agents">Shopify AI agents UK</a>
                <a className="city-pill" href="/agentic-commerce">Agentic commerce</a>
                <a className="city-pill" href="/uk/ai-customer-service">AI customer service UK</a>
                <a className="city-pill" href="/uk/shopify-xero-integration">Shopify Xero integration</a>
                <a className="city-pill" href="/uk/b2b-ecommerce">B2B ecommerce UK</a>
                <a className="city-pill" href="/uk/ecommerce-development">Ecommerce development UK</a>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 12. SOURCES ═══ */}
        <section className="sec-lg dot-grid">
          <div className="wrap">
            <div style={{ maxWidth: 760 }}>
              <span className="eyebrow">Method</span>
              <h2>Sources and the dates we read them</h2>
              <p className="lead mt-4">
                Every rule, platform fact and price range on this page was read on the pages below on {READ_ON}, or on
                the date shown beside the source. Laws
                change and vendors update their pages, so open the linked page before you act on a figure.
              </p>
            </div>
            <ul className="col-2 mt-8" style={{ gap: 10 }}>
              {SOURCE_KEYS.map((k) => (
                <li key={k} style={{ fontSize: 14 }}>
                  <a href={SRC[k].url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: T.ink }}>{SRC[k].label}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═══ 13. FAQ (canonical Linear Minimal) ═══ */}
        <section className="sec-lg" id="faq">
          <div className="wrap">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>AI for ecommerce: questions from UK retailers and their finance teams</h2>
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
                  <p>Bhavesh replies within one business day.</p>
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
                        <div className="faq-ans"><p>{f.answer}</p></div>
                      </details></li>
                    ))}</ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:hidden mt-6">
              <ModalCTAButton label="Still have a question? Ask the founder →" region="uk" modalVariant="default" btnVariant="secondary-light" />
              <p style={srcNote}>Bhavesh replies within one business day.</p>
            </div>
          </div>
        </section>

        {/* ═══ 14. FINAL CTA (the only dark section) ═══ */}
        <section className="dark-sec">
          <div className="wrap ec-final-grid">
            <div>
            <span className="eyebrow">Ready when you are</span>
            <h2>See an agent work on your own orders before you sign</h2>
            <p className="mt-4">
              Send your name and work email, or a brief. Bhavesh replies within one business day to agree one job and
              the systems it touches, then we run a first version on your real examples. No obligation.
            </p>
            <div className="mt-8" style={{ display: 'flex', justifyContent: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
              <ModalCTAButton label="See a demo on my data" region="uk" modalVariant="default" btnVariant="primary-light" />
              <a className="btn btn-outline" href="/uk/ai-agents" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.25)' }}>See AI agents UK</a>
            </div>
            </div>
            <picture className="ec-photo">
                <source type="image/avif" srcSet="/images/uk/ecommerce-ai-agents/order-returns-demo-review-640.avif 640w, /images/uk/ecommerce-ai-agents/order-returns-demo-review-960.avif 960w, /images/uk/ecommerce-ai-agents/order-returns-demo-review-1280.avif 1280w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), 420px" />
                <source type="image/webp" srcSet="/images/uk/ecommerce-ai-agents/order-returns-demo-review-640.webp 640w, /images/uk/ecommerce-ai-agents/order-returns-demo-review-960.webp 960w, /images/uk/ecommerce-ai-agents/order-returns-demo-review-1280.webp 1280w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), 420px" />
                <img src="/images/uk/ecommerce-ai-agents/order-returns-demo-review-960.webp" srcSet="/images/uk/ecommerce-ai-agents/order-returns-demo-review-640.webp 640w, /images/uk/ecommerce-ai-agents/order-returns-demo-review-960.webp 960w, /images/uk/ecommerce-ai-agents/order-returns-demo-review-1280.webp 1280w" sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 960px) calc(100vw - 48px), 420px" width="1536" height="1024" alt="Three people compare an order card display with a scarf in an open parcel on a meeting table." loading="lazy" decoding="async" />
              </picture>
          </div>
        </section>

      </main>
        <Footer />
      </div>
    </>
  );
}
