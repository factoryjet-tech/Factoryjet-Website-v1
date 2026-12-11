import type { Metadata } from 'next';
import HeroInlineForm from '@/components/HeroInlineForm';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import AuFaq from '@/app/au/components/AuFaq';
import CanadaServices from './CanadaServices';
import '@/components/v2/AiAgentDevelopmentSections.css';
import './ca-sailent.css';
import CanadaHeroArt from './CanadaHeroArt';
import { caHubAlternates } from '@/data/hreflangMap';
import CanadaProof from './CanadaProof';


/*
 * /ca, the Canada hub. Built 2026-12-06, Canada wave 1.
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
const PUBLISHED = '2026-12-06';
const UPDATED = '2026-12-07';
const TITLE = 'Shopify, Ecommerce & AI Development Canada | FactoryJet';
const DESCRIPTION =
  'Shopify, WooCommerce and WordPress builds, AI agents and AI consulting for Canadian businesses. Fixed price per phase, you own the code, senior delivery team.';
const H1 = 'Shopify and AI development in Canada';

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
const SERVICES: { group: string; items: { href: string; t: string }[] }[] = [
  { group: 'Commerce', items: [
    { href: '/services/shopify-development', t: 'Shopify development' },
    { href: '/services/shopify-plus-agency', t: 'Shopify Plus' },
    { href: '/services/shopify-migration-agency', t: 'Shopify migration' },
    { href: '/services/woocommerce-development', t: 'WooCommerce development' },
    { href: '/services/ecommerce-development', t: 'Ecommerce development' },
    { href: '/b2b-ecommerce', t: 'B2B ecommerce' },
  ] },
  { group: 'AI', items: [
    { href: '/ca/ai-consulting', t: 'AI consulting in Canada' },
    { href: '/services/ai-agent-development', t: 'AI agent development' },
    { href: '/services/ai-automation', t: 'AI automation' },
    { href: '/services/ai-receptionist', t: 'AI receptionist' },
    { href: '/services/ai-chatbot-development', t: 'AI chatbot development' },
  ] },
  { group: 'Web and search', items: [
    { href: '/services/wordpress-development', t: 'WordPress development' },
    { href: '/services/ai-seo', t: 'AI SEO' },
  ] },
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
    answer: 'Shopify suits most growing brands: hosting, security and checkout are handled for you, and it handles Canadian tax and two currencies well. WooCommerce suits businesses that want full control of a WordPress site, run a lot of content, or need unusual product rules.' },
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
    answer: 'Yes. An AI receptionist answers calls in a natural voice, books appointments, answers common questions and passes anything unusual to a person.',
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
      datePublished: PUBLISHED,
      dateModified: UPDATED,
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable="true"]'] },
      about: { '@id': 'https://factoryjet.com/#organization' },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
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
    images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet' }],
  },
  robots: { index: true, follow: true },
};

const extLink = { target: '_blank', rel: 'noopener noreferrer nofollow' } as const;

export default function CanadaHubPage() {
  return (
    <>
      <script id="ld-ca-hub" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SiteHeader logoHref="/ca" className="ca-sailent-header" />
      <div className="aiAgentPage caSailent">
      <main id="ca-content">
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <div className="ca-hero-art"><CanadaHeroArt /><span className="ca-art-caption">Commerce / AI / Web</span></div>
            <div className="hero-copy">
              <div className="eyebrow">Built around your business</div>
              <h1><span>Shopify and AI</span> <span>development in Canada</span></h1>
              <p className="lead">Stores that sell. Systems that do the work. We build Shopify and WooCommerce stores, WordPress websites and custom AI agents for Canadian businesses.</p>
              <HeroInlineForm region="us" source="ca_hub_hero" submitLabel="Get a project estimate" trustText="A solutions lead replies within one business day with next steps and, after a short call, a fixed price in writing." />
            </div>
          </div>
          <div className="wrap ca-hero-foot"><span className="ca-barcode" aria-hidden="true" /><span>Ecommerce engineering &amp; custom AI</span><a href="#work">Explore our work <span aria-hidden="true">↓</span></a><span>Your code. From day one.</span></div>
        </section>

        <CanadaProof />

        <section className="section ca-about" id="facts" aria-labelledby="ca-about-title">
          <div className="wrap">
            <div className="ca-editorial-head"><div className="eyebrow">01 / The team behind it</div><h2 id="ca-about-title" data-speakable="true">Planned together.<br />Built to work.</h2><span className="ca-year">Est. 2014</span></div>
            <div className="ca-about-body"><figure><img src="/images/ca/hub/store-review-1280.webp" srcSet="/images/ca/hub/store-review-640.webp 640w, /images/ca/hub/store-review-1280.webp 1280w" sizes="(max-width: 767px) 100vw, 45vw" width={1280} height={853} loading="lazy" decoding="async" alt="Two people review an online store layout at a desk" /><figcaption>Commerce and engineering, planned together.</figcaption></figure><div><p className="ca-statement" data-speakable="true">FactoryJet builds ecommerce and AI systems for businesses across Canada. One senior team connects what your customers see to how your business runs.</p><p>Retail brands need stores that handle two currencies, provincial tax and US shipping. Distributors need orders, quotes and invoices to move between their website and ERP without retyping.</p><p>The engineers who scope your project build it. You get a named delivery lead, calls in your business hours and working software on your own data before you sign.</p><a className="ca-text-link" href="#services">Meet your next build <span aria-hidden="true">↗</span></a></div></div>
          </div>
        </section>

        <CanadaServices groups={SERVICES} />

        <section className="section ca-process" id="process" aria-labelledby="ca-process-title">
          <div className="wrap"><div className="ca-section-top"><div><div className="eyebrow">03 / How we work</div><h2 id="ca-process-title">A clear path<br />to live.</h2></div><p>Each phase is scoped, priced and signed on its own. See what you’re buying before the next phase begins.</p></div>
            <ol className="ca-process-grid">
              <li><span>01 / Understand</span><div className="ca-process-symbol" aria-hidden="true">↗</div><h3>Start with the work.</h3><p>We review your store, systems and the jobs your team repeats. Agree what needs to change.</p></li>
              <li><span>02 / Prove</span><div className="ca-process-symbol" aria-hidden="true">◎</div><h3>See it working.</h3><p>Working software on your own data before you sign. A clear scope and fixed price in writing.</p></li>
              <li><span>03 / Build</span><div className="ca-process-symbol" aria-hidden="true">⊞</div><h3>Build with the team.</h3><p>Direct access to the engineers. Review the work as it takes shape in your own repository.</p></li>
              <li><span>04 / Launch</span><div className="ca-process-symbol" aria-hidden="true">↗</div><h3>Put it to work.</h3><p>Test the customer journey and connected systems. Launch, hand over and support when you need us.</p></li>
            </ol>
          </div>
        </section>

        {/* ═══ SELLING ONLINE IN CANADA ═══ */}
        <section className="section ca-market" id="selling-in-canada">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">04 / Made for this market</div>
              <h2>Canada, considered.</h2>
            </div>
            <div className="ca-market-grid">
              <figure><img src="/images/ca/hub/packing-1280.webp" srcSet="/images/ca/hub/packing-640.webp 640w, /images/ca/hub/packing-1280.webp 1280w" sizes="(max-width: 767px) 100vw, 40vw" width={1280} height={853} loading="lazy" decoding="async" alt="A store owner packs an order into a kraft box" /><figcaption>From checkout to the parcel at your customer’s door.</figcaption></figure>
              <div className="ca-market-details">
                <details open><summary><span>01</span>Tax by province<span aria-hidden="true">+</span></summary><p>The Canada Revenue Agency lists GST at 5%, HST at 13% in Ontario, 14% in Nova Scotia and 15% in New Brunswick, Newfoundland and Labrador and Prince Edward Island. Quebec, British Columbia, Manitoba and Saskatchewan have provincial tax on top of GST. We test orders to several provinces before launch and check the setup with your accountant.</p><a href={SRC_CRA} {...extLink}>Canada Revenue Agency, GST/HST rates ↗</a></details>
                <details><summary><span>02</span>English and French<span aria-hidden="true">+</span></summary><p>The Office québécois de la langue française says commercial publications must be in French under section 52 of the Charter of the French Language, including websites. For Quebec customers, plan French product data, checkout text and emails from the start. Confirm your business’s obligations with Quebec counsel.</p><a href={SRC_OQLF} {...extLink}>OQLF, May 2025 ↗</a></details>
                <details><summary><span>03</span>CAD and USD<span aria-hidden="true">+</span></summary><p>Shopify Payments pays Canadian stores out in CAD on every plan. Visa, Mastercard, American Express and Discover are accepted online, with Interac debit at Shopify POS. We configure CAD and USD pricing and make duties clear at checkout.</p><a href={SRC_SHOPIFY_PAYOUTS} {...extLink}>Shopify, Canadian payouts ↗</a><a href={SRC_SHOPIFY_METHODS} {...extLink}>Canadian payment methods ↗</a></details>
                <details><summary><span>04</span>Cross-border shipping<span aria-hidden="true">+</span></summary><p>For courier shipments into Canada from the US or Mexico, CBSA says goods up to C$40 are duty and tax free, above C$40 to C$150 are duty free but taxed, and above C$150 duties and taxes apply. Postal shipments follow different rules. Check current guidance for your products and returns flow.</p><a href={SRC_CBSA} {...extLink}>CBSA, CUSMA low-value shipments ↗</a></details>
              </div>
            </div>
          </div>
        </section>

        <section className="section ca-principles" id="compare" aria-labelledby="ca-principles-title">
          <div className="wrap"><div className="ca-section-top"><div><div className="eyebrow">05 / The FactoryJet way</div><h2 id="ca-principles-title">Your business.<br />Your terms.</h2></div><p>The store and the systems belong to you. Here’s how that shows up in every engagement.</p></div>
            <div className="ca-principle-grid">
              <article><span>01 / Ownership</span><h3>Your code.<br />Day one.</h3><p>You own the code and repository from the start. Nothing is held back if you move the work in-house.</p></article>
              <article><span>02 / Scope</span><h3>A fixed price.<br />Each phase.</h3><p>Each phase is scoped, priced and signed on its own. You can stop after any phase.</p></article>
              <article><span>03 / Accounts</span><h3>Your accounts.<br />At cost.</h3><p>AI services and hosting can run in your own accounts, with no markup from us.</p></article>
              <article><span>04 / After launch</span><h3>Support.<br />When needed.</h3><p>Defects are covered for the period agreed before work starts. Later changes are optional and quoted first.</p></article>
            </div>
          </div>
        </section>

        {/* ═══ CITIES ═══ */}
        <section className="section platforms" id="cities">
          <div className="wrap">
            <div className="section-head plat-head">
              <div>
                <div className="eyebrow">06 / Across Canada</div>
                <h2>In your<br />business hours.</h2>
              </div>
              <p>
                Store builds and AI projects do not need anyone in your office every day. What changes by city is the mix of
                businesses and, for AI work, which privacy law applies.
              </p>
            </div>
            <div className="ca-split">
            <div className="platlist" role="list">
              <div className="plat plat-2col" role="listitem"><span className="capid">01</span><div className="plat-name"><h3>Toronto and the GTA</h3></div><p className="plat-build">Distributors and manufacturers around the GTA want orders and quotes to flow into their ERP; DTC brands want Shopify stores that sell into the US as easily as into Ontario. See <a href="/ca/ai-consulting#toronto">AI consulting in Toronto</a>.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">02</span><div className="plat-name"><h3>Montreal and Quebec</h3></div><p className="plat-build">Stores selling to Quebec customers need French as well as English, and AI systems that make automated decisions about people carry a specific duty under Law 25. We build bilingual Shopify and WordPress sites.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">03</span><div className="plat-name"><h3>Vancouver and British Columbia</h3></div><p className="plat-build">Strong DTC and outdoor brands with a large US customer base. British Columbia has its own private-sector privacy law, which we check before any AI project touches customer data.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">04</span><div className="plat-name"><h3>Calgary and Edmonton</h3></div><p className="plat-build">Energy services, construction suppliers and trades businesses, where quoting, field paperwork and after-hours calls are the usual first AI projects. Alberta also has its own privacy law.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">05</span><div className="plat-name"><h3>Ottawa</h3></div><p className="plat-build">Technology and professional services firms, many selling to government, where documents, proposals and approvals are the work AI can help with first.</p></div>
            </div>

            </div>
          </div>
        </section>

        <AuFaq
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
          heading="Before you hire us"
          askLabel="Still have a question? Ask our team →"
          askNote="Replies within one business day."
          region="us"
        />

        <section className="finalcta" id="finalcta" aria-labelledby="ca-cta-title">
          <div className="wrap"><div className="ca-cta-marquee" aria-hidden="true">LET’S BUILD.</div><div className="ca-cta-meta"><span>Commerce / AI / Web</span><span>Built around your business</span></div>
            <div className="ca-cta-bottom"><h2 id="ca-cta-title">Your next build<br />starts with a call.</h2><div><p>Tell us about your store, your systems and what is slowing your team down. A solutions lead replies within one business day.</p><ModalCTAButton label="Get a project estimate" region="us" modalVariant="default" btnVariant="secondary-light" className="btn btn-primary" /><a className="ca-text-link" href="/ca/ai-consulting">Explore AI consulting in Canada ↗</a></div></div>
          </div>
        </section>

      </main>
      </div>
      <SiteFooter contactLabel="Talk to our team" showClients={false} className="ca-sailent-footer" />
    </>
  );
}
