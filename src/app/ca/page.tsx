import type { Metadata } from 'next';
import { Fragment } from 'react';
import HeroInlineForm from '@/components/HeroInlineForm';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import AuFaq from '@/app/au/components/AuFaq';
import { BuyBuildVisual } from '@/app/au/ai-consulting/ConsultingVisuals';
import '@/components/v2/AiAgentDevelopmentSections.css';
import '@/app/au/au-page.css';
import '@/app/au/ai-consulting/page.css';
import '@/app/ca/ca-page.css';
import { caHubAlternates } from '@/data/hreflangMap';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

/*
 * /ca, the Canada hub. Built 2026-12-06, Canada wave 1.
 * Research: pipeline/research/CA-MARKET-RESEARCH-2026-12-06.md (21,285 keywords, 45 locations,
 * 179 SERPs, 88 AI assistant answers). The demand figures on this page come from that run.
 * Targets: "ai development company canada", "ecommerce agency canada", "shopify developer canada",
 * "wordpress developer canada", plus the brand.
 * Links: only to pages that exist today. Canada pages are added to SERVICES as each ships (and to
 * src/app/sitemap-ca in the same commit); until then each tile points at the North American
 * /services/* page, which serves Canadian buyers too.
 * Rules: no street address or office claim on the site (Burlington office is off-site only, decision
 * of 29 Nov 2026); never state where the team is; no FactoryJet prices.
 * Leads: the lead backend has no Canada region, so forms send region "us" and a ca_ source.
 */

const CANONICAL = 'https://factoryjet.com/ca';
const UPDATED = '2026-12-06';
const TITLE = 'Shopify, Ecommerce & AI Development Canada | FactoryJet';
const DESCRIPTION =
  'Shopify, WooCommerce and WordPress builds, AI agents and AI consulting for Canadian businesses. Fixed price per phase, you own the code, senior delivery team.';
const H1 = 'Shopify, Ecommerce and AI Development for Canadian Businesses';

const crumbs = [
  { name: 'FactoryJet', url: 'https://factoryjet.com' },
  { name: 'Canada', url: CANONICAL },
];

/* ─── External sources (fetch-verified 2026-12-06) ─────────────────── */
// CRA GST/HST rate calculator page (modified 2025-04-01): GST 5%; HST 15% NL, NB, PEI; 14% NS from 1 Apr 2025;
// 13% ON; provincial tax on top of GST in QC 9.975%, BC 7%, MB 7%, SK 6%; AB, NT, NU, YT GST only.
const SRC_CRA = 'https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate/calculator.html';
// CBSA, CUSMA low-value courier shipments from the US or Mexico (modified 2025-11-25): up to $40 duty and tax
// free; above $40 to $150 duty free, taxes apply; above $150 duties and taxes apply.
const SRC_CBSA = 'https://www.cbsa-asfc.gc.ca/services/cusma-aceum/lvs-efv-eng.html';
// OQLF press release, 9 May 2025: Charter s.52, commercial publications must be in French; the release says this
// includes websites and social media.
const SRC_OQLF = 'https://www.oqlf.gouv.qc.ca/office/communiques/2025/20250509_infraction_fournitures_hermes.aspx';
// Shopify Help Center, Canada payouts: "you can receive payouts in Canadian dollars (CAD) on all subscription plans".
const SRC_SHOPIFY_PAYOUTS = 'https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/canada/payouts';
// Shopify Help Center, Canada payment methods: Visa, Mastercard, American Express, Discover; Interac debit with Shopify POS.
const SRC_SHOPIFY_METHODS = 'https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/canada/payment-methods';
// Shopify FY2025 10-K: principal executive offices at 151 O'Connor Street, Ottawa and 85 10th Avenue, New York.
const SRC_SHOPIFY_10K = 'https://s27.q4cdn.com/572064924/files/doc_financials/2025/q4/SHOP-Q4-2025-10K.pdf';
// OPC, provincial laws: Alberta, BC and Quebec private-sector laws deemed substantially similar to PIPEDA.
const SRC_OPC_PROVINCIAL = 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/02_05_d_15/';
// Statistics Canada, The Daily, 27 May 2026: 19.2% of businesses used AI to produce goods or deliver services.
const SRC_STATCAN = 'https://www150.statcan.gc.ca/n1/daily-quotidien/260527/dq260527a-eng.htm';

/* Service tiles. href is the Canada page where one exists, otherwise the North American page. */
const SERVICES: { group: string; items: { href: string; t: string; d: string }[] }[] = [
  { group: 'Commerce', items: [
    { href: '/services/shopify-development', t: 'Shopify development', d: 'New Shopify stores, theme builds and custom apps, set up for Canadian taxes, CAD and US dollar pricing, and French where you sell into Quebec.' },
    { href: '/services/shopify-plus-agency', t: 'Shopify Plus', d: 'For brands that have outgrown standard Shopify: B2B price lists, checkout extensions, several storefronts and ERP links.' },
    { href: '/services/shopify-migration-agency', t: 'Shopify migration', d: 'Moving from WooCommerce, Magento or BigCommerce to Shopify with products, customers, orders and URLs kept, so search traffic survives.' },
    { href: '/services/woocommerce-development', t: 'WooCommerce development', d: 'WooCommerce stores built and fixed for speed, with payments, shipping rates and tax set up for Canada.' },
    { href: '/services/ecommerce-development', t: 'Ecommerce development', d: 'Custom ecommerce builds when an off-the-shelf theme will not do: complex catalogues, trade portals and integrations.' },
    { href: '/b2b-ecommerce', t: 'B2B ecommerce', d: 'Online ordering for distributors and manufacturers: customer-specific pricing, reorder lists and orders that land in your ERP.' },
  ] },
  { group: 'AI', items: [
    { href: '/ca/ai-consulting', t: 'AI consulting in Canada', d: 'Find the two or three places AI pays off, check your data against PIPEDA and Quebec Law 25, then decide buy or build.' },
    { href: '/services/ai-agent-development', t: 'AI agent development', d: 'Custom AI agents that read orders, chase invoices and update your systems, built for you and owned by you.' },
    { href: '/services/ai-automation', t: 'AI automation', d: 'Repeated workflows between the tools you already use, automated with an approval step where a person must check.' },
    { href: '/services/ai-receptionist', t: 'AI receptionist', d: 'An AI voice agent that answers calls, books appointments and passes the hard ones to a person.' },
    { href: '/services/ai-chatbot-development', t: 'AI chatbot development', d: 'A chatbot that answers from your own content and hands over to staff when it should.' },
  ] },
  { group: 'Web and search', items: [
    { href: '/services/wordpress-development', t: 'WordPress development', d: 'Fast WordPress sites and WooCommerce stores, built so your team can edit them without calling a developer.' },
    { href: '/services/ai-seo', t: 'AI SEO', d: 'Getting your business named in ChatGPT, Perplexity and Google AI answers, not only in the blue links.' },
  ] },
];

/* Canadian demand from our 6 Dec 2026 research (Google Ads via DataForSEO, searches a month). */
const CITY_DEMAND: { city: string; v: number }[] = [
  { city: 'Toronto', v: 5730 }, { city: 'Montreal', v: 2320 }, { city: 'Calgary', v: 1500 },
  { city: 'Vancouver', v: 1280 }, { city: 'Edmonton', v: 990 }, { city: 'Ottawa', v: 970 },
  { city: 'Mississauga', v: 650 }, { city: 'Brampton', v: 500 },
];
const TERM_DEMAND: { kw: string; v: string; w: string; kd: string }[] = [
  { kw: 'ai automation', v: '1,600', w: '100%', kd: 'Up over the last six months' },
  { kw: 'ai consulting / consultant', v: '1,000', w: '63%', kd: 'Up about a fifth over six months' },
  { kw: 'ai receptionist', v: '1,000', w: '63%', kd: 'Highest cost per click in the set' },
  { kw: 'shopify developer', v: '480', w: '30%', kd: 'Plus 480 for shopify development' },
  { kw: 'ai development', v: '480', w: '30%', kd: 'Mostly companies, some students' },
  { kw: 'wordpress developer', v: '390', w: '24%', kd: 'Plus 260 for near me' },
  { kw: 'ecommerce agency', v: '260', w: '16%', kd: 'Same again for ecommerce website design' },
  { kw: 'woocommerce agency / developer', v: '10 to 20', w: '2%', kd: 'Each, across all of Canada' },
];

/* ─── FAQ source of truth (drives UI + FAQPage schema) ─────────────── */
const FAQ_CATEGORIES = [
  { key: 'working', label: 'Working with us' },
  { key: 'commerce', label: 'Ecommerce in Canada' },
  { key: 'ai', label: 'AI for Canadian businesses' },
  { key: 'cost', label: 'Cost and contracts' },
] as const;

const FAQ_ITEMS: { category: string; question: string; answer: string; links?: { href: string; label: string }[] }[] = [
  // ── Working with us ──
  { category: 'working', question: 'Do you work with businesses in Canada?',
    answer: 'Yes. We build Shopify, WooCommerce and WordPress sites and custom AI systems for businesses across Canada, from Toronto and the GTA to Vancouver, Montreal, Calgary, Edmonton, Ottawa and the Maritimes. Projects run over video calls, shared boards and written plans, with meetings in your business hours, so every province gets the same senior team.' },
  { category: 'working', question: 'Are you an ecommerce agency or an AI development company?',
    answer: 'Both, and that is the point. We started in commerce, so we know stores, catalogues, payments and the systems behind them. We now build AI agents for the same kind of businesses, often connected to the store: reading orders, answering customers, updating stock. One team means the store and the AI are planned together instead of by two vendors who never talk.' },
  { category: 'working', question: 'Who will work on our project?',
    answer: 'Senior engineers led by a named delivery lead, with commerce, AI and integration specialists on one team. The people who scope your project are the people who build it, and there is no handoff to a junior team once the contract is signed. You get a named contact and direct access to the engineers working on your store or system.' },
  { category: 'working', question: 'Do you only build on Shopify?',
    answer: 'No. We build on Shopify and Shopify Plus, WooCommerce and WordPress, and we migrate stores off Magento and BigCommerce. We recommend a platform based on your catalogue, your team and the systems it has to connect to. For most growing Canadian brands that means Shopify; for content-heavy sites or some B2B catalogues, WordPress and WooCommerce can be the better fit.' },
  { category: 'working', question: 'How do we start?',
    answer: 'Send your name and work email through the form on this page. A solutions lead replies within one business day to book a short call about what you sell, what slows your team down and what you want to build. If it makes sense, we then show you working software on your own data before you sign anything.' },
  { category: 'working', question: 'Can you take over a store or site another agency built?',
    answer: 'Yes, and it is a common starting point. We start with a short audit of the code, apps, theme and integrations, tell you what is worth keeping and what is costing you money or speed, and quote the fixes. If the previous agency still holds your code or accounts, we help you get them back into your own name.' },

  // ── Ecommerce in Canada ──
  { category: 'commerce', question: 'Is Shopify still a Canadian company?',
    answer: 'Shopify’s latest annual report lists two principal executive offices, one at 151 O’Connor Street in Ottawa and one in New York, and its careers page describes the company as remote by design. For merchants, what matters is that Shopify Payments pays Canadian stores out in Canadian dollars on every plan.',
    links: [{ href: SRC_SHOPIFY_10K, label: 'Shopify annual report (10-K)' }, { href: SRC_SHOPIFY_PAYOUTS, label: 'Shopify, Canadian payouts' }] },
  { category: 'commerce', question: 'Does my store need to be in French?',
    answer: 'If you sell to customers in Quebec, plan for it. The Office québécois de la langue française says commercial publications must be in French under section 52 of the Charter of the French Language, and that this includes websites. We build bilingual stores with French product data, checkout text and emails. Confirm the details for your business with Quebec counsel.',
    links: [{ href: SRC_OQLF, label: 'OQLF, May 2025' }] },
  { category: 'commerce', question: 'How should a Canadian store charge sales tax?',
    answer: 'By where the order ships. The Canada Revenue Agency lists GST at 5%, HST at 13% in Ontario, 14% in Nova Scotia and 15% in New Brunswick, Newfoundland and Labrador and Prince Edward Island, and provincial sales tax on top of GST in Quebec, British Columbia, Manitoba and Saskatchewan. Whether you must register depends on your sales, so check with your accountant, then we configure and test it.',
    links: [{ href: SRC_CRA, label: 'Canada Revenue Agency, GST/HST rates' }] },
  { category: 'commerce', question: 'Can one store sell in Canadian and US dollars?',
    answer: 'Yes. Shopify and WooCommerce can both show prices in CAD and USD, and Shopify Payments pays Canadian stores out in Canadian dollars on every plan, with an extra fee if you choose USD payouts. We set separate prices or rounding rules for each currency so US shoppers do not see odd converted prices, and we make duties clear at checkout.',
    links: [{ href: SRC_SHOPIFY_PAYOUTS, label: 'Shopify, Canadian payouts' }] },
  { category: 'commerce', question: 'Which payment methods can a Canadian Shopify store accept?',
    answer: 'Shopify’s help centre lists Visa, Mastercard, American Express and Discover for Shopify Payments in Canada, which also enable UnionPay and JCB, and Interac debit for businesses using Shopify POS in person. Wallets and buy-now-pay-later options depend on your setup. We check which methods your customers use most before launch.',
    links: [{ href: SRC_SHOPIFY_METHODS, label: 'Shopify, Canadian payment methods' }] },
  { category: 'commerce', question: 'What are the duty thresholds for shipments from the US?',
    answer: 'For courier shipments into Canada from the US or Mexico, the Canada Border Services Agency says goods up to C$40 are duty and tax free, goods above C$40 and up to C$150 are duty free but taxed, and duties and taxes apply above C$150. Postal shipments follow different rules, and surtaxes apply to some US goods, so check current CBSA guidance for your products.',
    links: [{ href: SRC_CBSA, label: 'CBSA, CUSMA low-value shipments' }] },
  { category: 'commerce', question: 'Shopify or WooCommerce for a Canadian business?',
    answer: 'Shopify suits most growing brands: hosting, security and checkout are handled for you, and it handles Canadian tax and two currencies well. WooCommerce suits businesses that want full control of a WordPress site, run a lot of content, or need unusual product rules. Searches in Canada for Shopify developers outnumber WooCommerce developers many times over, which also means a bigger pool of people to support a Shopify store later.' },
  { category: 'commerce', question: 'Can you connect our store to our ERP or accounting software?',
    answer: 'Yes. We connect Shopify and WooCommerce to systems such as QuickBooks, Xero, NetSuite and Odoo, so orders, stock, customers and invoices move without retyping. For distributors and manufacturers that usually comes with B2B pricing and reorder tools on the store side. We agree which system owns each piece of data before we build anything.',
    links: [{ href: '/b2b-ecommerce', label: 'B2B ecommerce' }] },

  // ── AI ──
  { category: 'ai', question: 'What AI work do you do for Canadian businesses?',
    answer: 'Three kinds. AI consulting, to find where AI pays off and check your privacy duties. Custom AI agents, which read orders, emails and documents and update your systems with an approval step. And customer-facing AI such as chatbots and AI receptionists. Most projects start with one job your team repeats every week, proved on your own data before anything bigger.',
    links: [{ href: '/ca/ai-consulting', label: 'AI consulting in Canada' }] },
  { category: 'ai', question: 'How many Canadian businesses use AI now?',
    answer: 'Statistics Canada reported in May 2026 that 19.2% of businesses used AI to produce goods or deliver services in the previous 12 months, up from 12.2% a year earlier. Use is rising quickly, and most of the owners we talk to already have staff using ChatGPT or Copilot without clear rules.',
    links: [{ href: SRC_STATCAN, label: 'Statistics Canada, The Daily, 27 May 2026' }] },
  { category: 'ai', question: 'Which privacy law applies to an AI project in Canada?',
    answer: 'PIPEDA covers most private-sector businesses. The Office of the Privacy Commissioner says Alberta, British Columbia and Quebec have their own private-sector laws deemed substantially similar, which apply to activity inside those provinces. Quebec’s Law 25 also brought in transparency requirements for automated decisions. We note which law applies before we design anything.',
    links: [{ href: SRC_OPC_PROVINCIAL, label: 'OPC, provincial privacy laws' }, { href: '/ca/ai-consulting#governance', label: 'Privacy and AI, explained' }] },
  { category: 'ai', question: 'Can an AI agent work with our Shopify store?',
    answer: 'Yes. Common examples are an agent that answers order-status questions from live Shopify data, one that drafts product descriptions in English and French for a person to approve, and one that turns emailed trade orders into draft orders. Each one runs in your own accounts, logs what it did, and asks a person before anything a customer will see.',
    links: [{ href: '/services/shopify-ai-agents', label: 'Shopify AI agents' }] },
  { category: 'ai', question: 'Do you build AI receptionists for Canadian businesses?',
    answer: 'Yes. An AI receptionist answers calls in a natural voice, books appointments, answers common questions and passes anything unusual to a person. In our Canadian research, ai receptionist was searched about 1,000 times a month, and advertisers paid more per click for it than for any other AI term in our Google Ads data. That tells you how many businesses are losing calls.',
    links: [{ href: '/services/ai-receptionist', label: 'AI receptionist' }] },

  // ── Cost and contracts ──
  { category: 'cost', question: 'How do you price projects?',
    answer: 'Each phase is scoped, priced and signed on its own as a fixed price, so you know the cost before work starts and can stop after any phase. We do not publish a price list because two stores or two AI agents are rarely the same size. The first call with our team is free, and we quote after we understand what you need.' },
  { category: 'cost', question: 'Do we own the code?',
    answer: 'Yes, from day one. The code and the repository are yours, and AI services and hosting can run in your own accounts at cost, with no markup from us. If you ever move to another agency or bring the work in-house, nothing is held back.' },
  { category: 'cost', question: 'Do we have to sign a monthly retainer?',
    answer: 'No. Defects are fixed inside the build price for a cover period agreed before work starts. After that, support is optional: you can ask us for changes when you need them, each one quoted and approved first, with no monthly minimum. Some clients prefer a regular arrangement, and we can set that up too.' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': CANONICAL,
      url: CANONICAL,
      name: TITLE,
      headline: H1,
      description: DESCRIPTION,
      inLanguage: 'en-CA',
      datePublished: UPDATED,
      dateModified: UPDATED,
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable="true"]'] },
      about: { '@id': 'https://factoryjet.com/#organization' },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
      breadcrumb: { '@id': `${CANONICAL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    },
    {
      '@type': 'ItemList',
      '@id': `${CANONICAL}#services`,
      name: 'FactoryJet services for Canadian businesses',
      itemListElement: SERVICES.flatMap((g) => g.items).map((s, i) => ({
        '@type': 'ListItem', position: i + 1, name: s.t, url: `https://factoryjet.com${s.href}`,
      })),
    },
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'Ecommerce and AI development for Canadian businesses',
      serviceType: 'Shopify development, WooCommerce development, WordPress development, AI agent development and AI consulting',
      provider: { '@id': 'https://factoryjet.com/#organization' },
      areaServed: { '@type': 'Country', name: 'Canada' },
      url: CANONICAL,
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      mainEntity: FAQ_ITEMS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL, languages: caHubAlternates },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: 'FactoryJet',
    locale: 'en_CA',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

const extLink = { target: '_blank', rel: 'noopener noreferrer nofollow' } as const;
const maxCity = CITY_DEMAND[0].v;

export default function CanadaHubPage() {
  return (
    <>
      <script id="ld-ca-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SiteHeader logoHref="/ca" />
      <div className="aiAgentPage auPage auConsultVisual caPage">
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          {crumbs.map((item, index) => (
            <Fragment key={item.url}>
              {index > 0 && ' / '}
              {index === crumbs.length - 1 ? <b aria-current="page">{item.name}</b> : <a href={item.url}>{item.name}</a>}
            </Fragment>
          ))}
        </div>
      </nav>
      <main id="ca-content">

        {/* ═══ HERO ═══ */}
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">FactoryJet Canada</div>
              <h1>{H1}</h1>
              <p className="lead">
                FactoryJet designs, builds and supports Shopify and WooCommerce stores, WordPress sites and custom AI agents
                for Canadian businesses. One senior team takes a project from the first call to a live system, quotes each
                phase as a fixed price, and hands you the code from day one.
              </p>
              <HeroInlineForm region="us" source="ca_hub_hero" submitLabel="Get a project estimate" trustText="A solutions lead replies within one business day with next steps and, after a short call, a fixed price in writing." />
            </div>
            <div className="specpanel" aria-label="What we build for Canadian businesses">
              <div className="specpanel-bar">
                <span className="statusdot"></span>
                <span>CANADA · WHAT WE BUILD</span>
                <span className="sys"><span>COMMERCE</span><span>AI</span><span>WEB</span></span>
              </div>
              <div className="consult-hero-art" aria-hidden="true"><BuyBuildVisual /></div>
              <div className="specpanel-body">
                <div className="specrow run"><span className="idx">Shopify, Shopify Plus, WooCommerce</span><span className="title">Stores that sell in CAD and USD</span><span className="tag">Commerce</span></div>
                <div className="specrow run"><span className="idx">consulting, agents, receptionists</span><span className="title">AI built on your own data</span><span className="tag">AI</span></div>
                <div className="specrow hold"><span className="idx">WordPress, AI SEO</span><span className="title">Sites your team can edit</span><span className="tag">Web</span></div>
              </div>
              <div className="specpanel-foot">RULE · Working software on your own data before you sign. Reply within one business day.</div>
            </div>
          </div>
        </section>

        {/* ═══ LEDGER: what Canadians search (our own measurement) ═══ */}
        <div className="ledger">
          <div className="wrap">
            {[
              { v: '1,600', t: 'searches a month in Canada for “ai automation”, more than any ecommerce agency term we measured' },
              { v: '480', t: 'a month for “shopify developer”, and 480 more for “shopify development”' },
              { v: '48%', t: 'of the Canadian demand we measured comes from Ontario' },
              { v: '32%', t: 'of the city-level demand comes from Toronto alone' },
            ].map((r) => (
              <div className="ledgercell" key={r.t}>
                <div className="k">DataForSEO, Dec 2026</div>
                <div className="v"><strong className="ledger-number">{r.v}</strong>{r.t}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap byline">
          <div className="av" aria-hidden="true">FJ</div>
          <div className="who"><b>FactoryJet Canada practice</b><br /><span>500+ businesses served since 2014<ClutchRatingLink /></span></div>
          <div className="upd">Last updated<br />6 December 2026</div>
        </div>

        {/* ═══ ANSWER FIRST ═══ */}
        <section className="section facts" id="facts">
          <div className="wrap">
            <div className="section-head">
              <h2 data-speakable="true">What does FactoryJet do for Canadian businesses?</h2>
            </div>
            <div className="factswrap">
              <div className="factlist">
                <div className="fact">
                  <div className="sec">§01</div>
                  <p data-speakable="true">
                    <span className="stat">FactoryJet is an ecommerce and AI development company that works with businesses across Canada.</span>{' '}
                    We build Shopify, Shopify Plus and WooCommerce stores, WordPress sites and custom AI agents, then support
                    them after launch if you want us to. Each phase is scoped and quoted as a fixed price, the code is yours
                    from day one, and you see working software on your own data before you sign.
                  </p>
                </div>
                <div className="fact">
                  <div className="sec">§02</div>
                  <p>
                    Most of our Canadian conversations fall into two groups. Retail and DTC brands want a faster store that
                    handles two currencies, provincial sales tax and US shipping. Manufacturers and distributors want orders,
                    quotes and invoices to stop being retyped between email, the website and the ERP. We do both, and often
                    both for the same company.
                  </p>
                </div>
                <div className="fact">
                  <div className="sec">§03</div>
                  <p>
                    We work remotely with Canadian clients and schedule calls in your business hours, from Halifax to
                    Vancouver. Every engagement has a named delivery lead, and the engineers who scope your project are the
                    ones who build it.
                  </p>
                </div>
              </div>
              <div className="ca-aside">
              <figure className="ca-photo"><img src="/images/ca/hub/store-review-1280.webp" srcSet="/images/ca/hub/store-review-640.webp 640w, /images/ca/hub/store-review-1280.webp 1280w" sizes="(max-width: 900px) 100vw, 480px" width={1280} height={853} loading="lazy" decoding="async" alt="Two people at a desk review an online store layout on a large monitor, one pointing at a product while the other takes notes" /></figure>
              <div className="au-panel">
                <div className="eyebrow">How every project is run</div>
                <ul className="trigrows">
                  <li><span className="m">You own the code and the repository</span><span className="t">Day one</span></li>
                  <li><span className="m">AI and hosting in your own accounts, at cost</span><span className="t">No markup</span></li>
                  <li><span className="m">Each phase scoped, priced and signed on its own</span><span className="t">Fixed</span></li>
                  <li><span className="m">Defects fixed inside the build price for an agreed cover period</span><span className="t">Included</span></li>
                  <li><span className="m">Support after launch, each change quoted first</span><span className="t">Optional</span></li>
                </ul>
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ SERVICES DIRECTORY ═══ */}
        <section className="section platforms" id="services">
          <div className="wrap">
            <div className="section-head plat-head">
              <div>
                <div className="eyebrow">Services for Canada</div>
                <h2>Shopify, AI and WordPress developers in one team</h2>
              </div>
              <p>
                Pick the line closest to your project. Every page explains what we build, how a project runs and what to ask
                any agency before you hire one.
              </p>
            </div>
            {SERVICES.map((g) => (
              <div key={g.group} className="ca-group">
                <h3 className="ca-group-label">{g.group}</h3>
                <ul className="agentdir-grid">
                  {g.items.map((s) => (
                    <li key={s.href}>
                      <a href={s.href}>
                        <span className="agentdir-t">{s.t}</span>
                        <span className="agentdir-l">{s.d}</span>
                        <span className="agentdir-go" aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ SELLING ONLINE IN CANADA ═══ */}
        <section className="section facts" id="selling-in-canada">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Selling online in Canada</div>
              <h2>Four things a Canadian store has to get right that a US template does not</h2>
            </div>
            <div className="factswrap">
              <div className="factlist">
                <div className="fact"><div className="sec">§01</div><p>
                  <b>Sales tax changes by province.</b> The Canada Revenue Agency lists GST at 5%, HST at 13% in Ontario,
                  14% in Nova Scotia and 15% in New Brunswick, Newfoundland and Labrador and Prince Edward Island, and
                  separate provincial tax on top of GST in Quebec, British Columbia, Manitoba and Saskatchewan. We set your
                  store to charge the right tax for where each order ships, and check it with test orders to several
                  provinces before launch.
                </p></div>
                <div className="fact"><div className="sec">§02</div><p>
                  <b>Quebec customers need French.</b> The Office québécois de la langue française says commercial
                  publications must be in French under section 52 of the Charter of the French Language, and that this
                  includes websites. If you sell to Quebec, we build the store in English and French from the start, with
                  French product data, checkout text and emails, rather than bolting a translation app on later.
                </p></div>
                <div className="fact"><div className="sec">§03</div><p>
                  <b>Two currencies, one store.</b> Shopify Payments pays Canadian stores out in Canadian dollars on every
                  plan and accepts Visa, Mastercard, American Express and Discover online, with Interac debit at Shopify
                  POS. Most Canadian brands also sell to the US, so we set prices in CAD and USD, show duties honestly and
                  keep the US checkout as quick as the Canadian one.
                </p></div>
                <div className="fact"><div className="sec">§04</div><div>
                  <p>
                    <b>Cross-border shipping has thresholds.</b> For courier shipments into Canada from the US or Mexico, the
                    Canada Border Services Agency says goods up to C$40 are duty and tax free, goods above C$40 and up to
                    C$150 are duty free but taxed, and duties and taxes apply above C$150. If you buy stock or ship returns
                    across the border, those lines affect your margins and your returns policy.
                  </p>
                  <p className="au-note">
                    Sources: <a href={SRC_CRA} {...extLink}>Canada Revenue Agency, GST/HST rates</a>;{' '}
                    <a href={SRC_OQLF} {...extLink}>OQLF, May 2025</a>;{' '}
                    <a href={SRC_SHOPIFY_PAYOUTS} {...extLink}>Shopify, Canadian payouts</a>;{' '}
                    <a href={SRC_SHOPIFY_METHODS} {...extLink}>Shopify, Canadian payment methods</a>;{' '}
                    <a href={SRC_CBSA} {...extLink}>CBSA, CUSMA low-value shipments</a>.
                  </p>
                </div></div>
              </div>
              <div className="ca-aside">
              <figure className="ca-photo"><img src="/images/ca/hub/packing-1280.webp" srcSet="/images/ca/hub/packing-640.webp 640w, /images/ca/hub/packing-1280.webp 1280w" sizes="(max-width: 900px) 100vw, 480px" width={1280} height={853} loading="lazy" decoding="async" alt="A store owner in an apron packs an order into a plain kraft box in a brick-walled packing room, with snow on the window sill" /></figure>
              <div className="au-panel">
                <div className="eyebrow">Our Canadian launch checklist</div>
                <ul className="trigrows">
                  <li><span className="m">GST, HST and provincial tax tested per province</span><span className="t">Tax</span></li>
                  <li><span className="m">French store, checkout and emails for Quebec</span><span className="t">Language</span></li>
                  <li><span className="m">CAD and USD prices, duties shown at checkout</span><span className="t">Currency</span></li>
                  <li><span className="m">Canada Post and courier rates, US returns flow</span><span className="t">Shipping</span></li>
                  <li><span className="m">Orders, stock and invoices flowing to your ERP or accounting</span><span className="t">Systems</span></li>
                </ul>
              </div>
              </div>
            </div>
          </div>
        </section>

        <section className="ca-band" aria-label="Next step">
          <div className="wrap ca-band-grid">
            <div>
              <p className="eyebrow">Next step</p>
              <p className="ca-band-h">{'Planning a new store, a migration or your first AI agent?'}</p>
              <p className="ca-band-sub">{'Tell us what you sell and what slows your team down. A solutions lead replies within one business day with an honest view of what to build first, and what to leave alone.'}</p>
            </div>
            <div className="ca-band-act">
              <a className="btn btn-primary" href="/contact">Get a project estimate</a>
              <p className="ca-band-note">A solutions lead replies within one business day.</p>
            </div>
          </div>
        </section>

        {/* ═══ COMPARISON ═══ */}
        <section className="section comparison" id="compare">
          <div className="wrap">
            <div className="section-head head-split">
              <div className="eyebrow">Know what you are buying</div>
              <div>
                <h2>Ecommerce agency, freelancer, large consultancy or a team that builds commerce and AI?</h2>
                <p className="lead">
                  Search for an ecommerce agency or an AI development company in Canada and the results mix very different
                  kinds of business. Each suits someone.
                </p>
              </div>
            </div>
            <p className="ca-swipe" aria-hidden="true">Swipe sideways to compare every option</p>
            <div className="tablewrap" tabIndex={0} role="region" aria-label="Scrollable provider comparison">
              <table>
                <thead>
                  <tr><th>What you get</th><th className="fj">FactoryJet</th><th>Design-led ecommerce agency</th><th>Freelancer</th><th>Large consultancy</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Best fit</th><td className="fj">Growing brands, distributors, manufacturers</td><td>Brands that need a new look first</td><td>Small fixes and simple stores</td><td>Enterprise programs</td></tr>
                  <tr><th scope="row">Shopify and WooCommerce builds</th><td className="fj">Yes</td><td>Yes</td><td>Yes</td><td>Through partners</td></tr>
                  <tr><th scope="row">ERP and accounting integrations</th><td className="fj">Yes, same team</td><td>Sometimes, via apps</td><td>Rarely</td><td>Yes</td></tr>
                  <tr><th scope="row">Custom AI agents</th><td className="fj">Yes, same team</td><td>Rarely</td><td>Rarely</td><td>Yes, separate practice</td></tr>
                  <tr><th scope="row">Who owns the code</th><td className="fj">You, from day one</td><td>Varies by contract</td><td>Varies</td><td>Varies</td></tr>
                  <tr><th scope="row">How it is priced</th><td className="fj">Fixed price per phase</td><td>Project fee or retainer</td><td>Hourly</td><td>Time and materials</td></tr>
                  <tr><th scope="row">After launch</th><td className="fj">Optional support, each change quoted</td><td>Monthly retainer</td><td>When available</td><td>Managed service contract</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ═══ WHERE CANADIANS SEARCH ═══ */}
        <section className="section platforms" id="demand">
          <div className="wrap">
            <div className="section-head plat-head">
              <div>
                <div className="eyebrow">Our own research</div>
                <h2>What Canadian businesses search for, and where</h2>
              </div>
              <p>
                In December 2026 we measured monthly Google searches for 68 service terms across Canada, all ten provinces
                and 34 cities. AI terms now out-search ecommerce agency terms, and Toronto leads every city by a wide margin.
              </p>
            </div>
            <div className="au-split">
              <div className="demand">
                <div className="demand-head"><span>Canada · Searches a month by term</span><b>DataForSEO</b></div>
                <ul>
                  {TERM_DEMAND.map((r) => (
                    <li key={r.kw} className="demand-row">
                      <div className="demand-top"><span className="demand-kw">{r.kw}</span><span className="demand-v">{r.v}<small> searches</small></span></div>
                      <div className="demand-bar"><i style={{ width: r.w }} /></div>
                      <div className="demand-kd">{r.kd}</div>
                    </li>
                  ))}
                </ul>
                <p className="demand-src">Source: Google Ads data via DataForSEO, Canada, December 2026</p>
              </div>
              <div className="demand">
                <div className="demand-head"><span>Searches a month by city · 52 of the 68 terms</span><b>DataForSEO</b></div>
                <ul>
                  {CITY_DEMAND.map((r) => (
                    <li key={r.city} className="demand-row">
                      <div className="demand-top"><span className="demand-kw">{r.city}</span><span className="demand-v">{r.v.toLocaleString('en-CA')}<small> searches</small></span></div>
                      <div className="demand-bar"><i style={{ width: `${Math.round((100 * r.v) / maxCity)}%` }} /></div>
                    </li>
                  ))}
                </ul>
                <p className="demand-src">Searched inside each city. Values under 20 a month left out, since Google rounds rare terms up to 10.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CITIES ═══ */}
        <section className="section platforms" id="cities">
          <div className="wrap">
            <div className="section-head plat-head">
              <div>
                <div className="eyebrow">Across Canada</div>
                <h2>Working with businesses in Toronto, Vancouver, Montreal, Calgary and Ottawa</h2>
              </div>
              <p>
                Store builds and AI projects do not need anyone in your office every day. What changes by city is the mix of
                businesses and, for AI work, which privacy law applies.
              </p>
            </div>
            <div className="ca-split">
            <div className="platlist" role="list">
              <div className="plat plat-2col" role="listitem"><span className="capid">01</span><div className="plat-name"><h3>Toronto and the GTA</h3></div><p className="plat-build">The biggest market by far in our data. Distributors and manufacturers around the GTA want orders and quotes to flow into their ERP; DTC brands want Shopify stores that sell into the US as easily as into Ontario. See <a href="/ca/ai-consulting#toronto">AI consulting in Toronto</a>.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">02</span><div className="plat-name"><h3>Montreal and Quebec</h3></div><p className="plat-build">Second in our data. Stores selling to Quebec customers need French as well as English, and AI systems that make automated decisions about people carry a specific duty under Law 25. We build bilingual Shopify and WordPress sites.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">03</span><div className="plat-name"><h3>Vancouver and British Columbia</h3></div><p className="plat-build">Strong DTC and outdoor brands with a large US customer base. British Columbia has its own private-sector privacy law, which we check before any AI project touches customer data.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">04</span><div className="plat-name"><h3>Calgary and Edmonton</h3></div><p className="plat-build">Energy services, construction suppliers and trades businesses, where quoting, field paperwork and after-hours calls are the usual first AI projects. Alberta also has its own privacy law.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">05</span><div className="plat-name"><h3>Ottawa</h3></div><p className="plat-build">Technology and professional services firms, many selling to government, where documents, proposals and approvals are the work AI can help with first.</p></div>
            </div>
            <figure className="ca-photo"><img src="/images/ca/hub/client-call-1280.webp" srcSet="/images/ca/hub/client-call-640.webp 640w, /images/ca/hub/client-call-1280.webp 1280w" sizes="(max-width: 900px) 100vw, 480px" width={1280} height={853} loading="lazy" decoding="async" alt="A business owner gestures while talking on a video call at a home office desk, with snow-covered pine trees outside the window" /></figure>
            </div>
          </div>
        </section>

        <AuFaq
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
          heading="Questions Canadian businesses ask before hiring us"
          askLabel="Still have a question? Ask our team →"
          askNote="Replies within one business day."
          region="us"
        />

        <section className="finalcta" id="finalcta">
          <div className="wrap">
            <div>
              <div className="eyebrow">Ready when you are</div>
              <h2>Tell us what you want to build</h2>
              <p>
                Send your name and work email. A solutions lead replies within one business day to book a short call about
                your store, your systems and what is slowing your team down. No spam, no obligation.
              </p>
            </div>
            <div className="ctas">
              <ModalCTAButton label="Get a project estimate" region="us" modalVariant="default" btnVariant="secondary-light" className="btn btn-primary" />
              <a className="btn btn-ghost" href="/ca/ai-consulting">See AI consulting in Canada</a>
            </div>
          </div>
        </section>

      </main>
      </div>
      <SiteFooter contactLabel="Talk to our team" />
    </>
  );
}
