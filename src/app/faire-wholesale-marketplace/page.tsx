import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import FAQ from '@/components/v2/FAQ';
import HeroInlineForm from '@/components/HeroInlineForm';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import '@/components/v2/PlatformPage.css';

const CALENDLY = 'https://calendly.com/bhavesh-factoryjet/30min';
const IMG = '/images/us/marketplace';
const PAGE_URL = 'https://factoryjet.com/faire-wholesale-marketplace';
// Public North American fee schedule fetched on 26 November 2026.
// Sellers must check their own current Faire account terms before launch.
const FAIRE_FEES = 'https://www.faire.com/support/articles/360015893392';
const FAIRE_HOME = 'https://www.faire.com/support/articles/360015893392';
const LINK = { color: 'var(--pp-orange-dark)', fontWeight: 600, textDecoration: 'underline' } as const;

const PAGE_TITLE = 'Faire Wholesale B2B Agency: Fees and ERP Sync | FactoryJet';
const PAGE_DESCRIPTION =
  'For North American brands, Faire lists 15% plus $10 on opening marketplace orders, 15% on reorders and 0% on qualified Faire Direct orders. Processing fees apply.';

// Freshness signal. Bump only when the page content actually changes.
const PAGE_MODIFIED = '2026-11-26';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: 'Faire Wholesale B2B Agency: Fees and ERP Sync | FactoryJet',
    description:
      'What Faire charges brands, how selling on Faire works, and how to connect Shopify or your ERP to Faire wholesale.',
    url: PAGE_URL,
    images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet Faire Wholesale Agency' }],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Faire Wholesale B2B Agency | FactoryJet',
    description: 'What Faire charges brands, and how to connect Shopify or your ERP to Faire wholesale.',
    images: ['https://factoryjet.com/og-default.png'],
  },
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

/* ─────────────────────────────────────────────
   FAQ DATA
───────────────────────────────────────────── */
const FAQ_CATEGORIES = [
  { key: 'basics', label: 'Faire Overview' },
  { key: 'sync', label: 'Integration & ERP' },
  { key: 'pricing', label: 'Margins & Terms' },
  { key: 'growth', label: 'B2B Scaling' },
];

const FAQ_ITEMS = [
  // Faire Overview
  {
    category: 'basics',
    question: 'How much does it cost to sell on Faire?',
    answer:
      'For North American brands, Faire’s public fee page lists an opening marketplace order (the first order from a new retailer) at 15% of the order subtotal plus a $10 new customer fee. Reorders from that retailer cost 15%. Qualified Faire Direct orders, from retailers you bring yourself, carry 0% commission. Faire also charges a payment processing fee. Terms change, so check the current commission in your Faire Brand Portal before you set prices.',
  },
  {
    category: 'basics',
    question: 'What is Faire Wholesale and how does it work for brands?',
    answer:
      'Faire is an online wholesale marketplace that connects brands with independent retailers in North America and Europe. Retailers browse brand catalogs and place orders. Eligible retailers can get interest-free 60-day payment terms. Faire offers free returns on eligible opening orders. The brand ships each order, and Faire pays the brand after taking its commission and fees.',
  },
  {
    category: 'basics',
    question: 'Why is Faire so expensive?',
    answer:
      'For North American brands, Faire lists 15% commission on marketplace orders and a $10 fee on the first order from each new retailer it introduces. Faire offers eligible retailers 60-day terms and free opening-order returns, alongside marketplace discovery. To lower your cost, move retailers you already sell to onto Faire Direct, where qualified orders carry 0% commission.',
  },
  {
    category: 'basics',
    question: 'How does Faire differ from selling on Amazon or direct to consumers?',
    answer:
      'Faire is business-to-business. Buyers are retailers, such as boutiques, gift shops and specialty stores, buying stock to resell, often in case packs with order minimums. A consumer storefront can sell individual units directly to shoppers. On Faire the goal is a retailer who reorders every season, so a steady base of repeat accounts matters more than one big sale.',
  },
  {
    category: 'basics',
    question: 'Is Faire a B2B marketplace?',
    answer:
      'Yes. Faire is a B2B wholesale marketplace. Brands list wholesale and suggested retail prices, and retailers buy to resell in their own stores. Faire sits between the two: it offers eligible retailers payment terms and pays the brand on the selected payout schedule. That is why buyers search for it as a Faire B2B platform.',
  },
  {
    category: 'basics',
    question: 'Can any brand sell on Faire?',
    answer:
      'Brands apply to Faire, and Faire reviews each application. Faire says it considers product category, location, SKU count and the existing business. We help brands get the catalog, pricing and product data ready before they apply, so the brand portal is complete on day one.',
  },
  {
    category: 'basics',
    question: 'Can you buy from Faire without a business?',
    answer:
      'Faire is built for retailers buying stock to resell. Retailers sign up with business details, and Faire uses them to decide who can order at wholesale prices. If you are a shopper, buy from the brand’s own store or from a shop that carries it. Faire reviews retailer business details before approving access to wholesale shopping.',
  },
  {
    category: 'basics',
    question: 'Which wholesale platform has the most active retail buyers?',
    answer:
      'Published buyer totals alone do not establish which platform fits your brand. Compare platforms on fit: which retailers in your category use them, what each one charges, the payment terms and how orders reach your systems. Faire is a common choice for independent shops. Our Faire alternatives page compares the other options.',
  },

  // Integration & ERP
  {
    category: 'sync',
    question: 'How does Shopify or ERP integration with Faire work?',
    answer:
      'We connect your store or ERP to Faire through Faire’s integrations or its API. We map products, wholesale prices, case packs and stock levels, then agree and test the update interval and the action to take when a sync fails. New Faire orders land in your order system or 3PL for picking, and tracking numbers flow back. Before you sign, we show the sync working on your own catalog.',
  },
  {
    category: 'sync',
    question: 'Can Faire connect to our ERP?',
    answer:
      'Yes. We link Faire to ERPs such as NetSuite, SAP Business One or Odoo through Faire’s API or a connector. Faire orders come into the ERP as sales orders, stock counts go back to Faire, and payouts can be matched in your accounts. The exact build depends on your ERP and on how you track wholesale stock against direct sales.',
  },
  {
    category: 'sync',
    question: 'How do you prevent stockouts between direct sales and wholesale orders?',
    answer:
      'We agree which system owns stock, when an order reserves it, and when cancellation releases it. We test delayed updates and competing orders before launch. Stock buffers reduce overselling risk; they cannot guarantee that two channels will never accept the same units.',
  },
  {
    category: 'sync',
    question: 'Can we set custom case packs and order minimums?',
    answer:
      'Yes. Faire’s Brand Portal has settings for order minimums and case pack sizes, so retailers buy in the quantities you choose instead of single units. We set the minimums and pack sizes in Faire and in your own system, then test how quantities map before the warehouse starts picking orders.',
  },
  {
    category: 'sync',
    question: 'How are shipping labels and logistics handled on Faire?',
    answer:
      'Faire offers shipping labels and, where available, shipping with your own carrier. International orders shipping from the US must use Ship with Faire. Check the shipping options and reimbursement rules for your account before choosing a carrier or 3PL. We pick the option that fits your product sizes and warehouse, and connect tracking so retailers can see where their order is.',
  },
  {
    category: 'sync',
    question: 'Can you run Faire and our Shopify wholesale store from one catalog?',
    answer:
      'Yes. Your products live in one place, usually Shopify or your ERP. Faire and your Shopify wholesale store both read from that list. We agree and test the update interval and the action to take when a sync fails. We can map a price list for each channel. Your team must confirm the prices allowed by its current Faire account terms before those lists go live.',
  },
  {
    category: 'sync',
    question: 'Can we charge different wholesale prices on Faire and on our own wholesale site?',
    answer:
      'We can map a price list for each channel. Your team must confirm the prices allowed by its current Faire account terms before those lists go live.',
  },
  {
    category: 'sync',
    question: 'Where do Faire orders and Shopify wholesale orders end up?',
    answer:
      'Both land in the same place, so your team works from one order list. That can be Shopify, your ERP or your warehouse system. Each order keeps a tag that shows where it came from. Your warehouse picks and ships it the same way, and tracking goes back to Faire or to the buyer on your own site.',
  },
  {
    category: 'growth',
    question: 'Should we move our Faire retailers to our own wholesale store?',
    answer:
      'Sometimes. Retailers you brought yourself can order through Faire Direct at 0% commission, with payment terms for eligible retailers, so moving them may not save much. Eligible shops can use Faire’s 60-day terms. Check your current Faire account terms before changing where any retailer orders. Your own store suits large accounts that want net terms from you, custom prices or quick reorders. We look at your order history and suggest which accounts go where.',
  },

  // Margins & Terms
  {
    category: 'pricing',
    question: 'How do 60-day terms work without cash flow risk for the brand?',
    answer:
      'Faire offers eligible retailers interest-free invoices due in 60 days. The retailer pays Faire, not you. Faire pays the brand on its own payout schedule, shown in your Brand Portal. Faire also charges a payment processing fee. Check the current rate and payout options in your Brand Portal, because Faire sets and changes them.',
  },
  {
    category: 'pricing',
    question: 'What percentage should I take off retail for my wholesale price?',
    answer:
      'Many brands use keystone pricing: the wholesale price is half the suggested retail price, so a $20 retail item sells to shops at $10. That leaves the retailer room for their margin. Before you copy that, start from your cost per unit, then allow for the commission and fees that apply to your Faire account, plus shipping. If the numbers fail at half of retail, change the price or the pack size.',
  },
  {
    category: 'pricing',
    question: 'How do you protect MAP pricing and stop retail price erosion?',
    answer:
      'We help you write a minimum advertised price (MAP) policy and share it with the retailers who carry you. A MAP policy sets the lowest price a retailer can advertise your product at. We also check where your products appear online, so you can follow up with any retailer who breaks the policy before it spreads.',
  },
  {
    category: 'pricing',
    question: 'What is Faire Direct?',
    answer:
      'Faire Direct is Faire’s program for retailers you bring yourself. You send a retailer your Faire Direct link, they order through Faire, and qualified Faire Direct orders carry 0% commission under Faire’s published commission policy. Eligible retailers can still get Faire’s payment terms. Payment processing fees still apply.',
  },

  // B2B Scaling
  {
    category: 'growth',
    question: 'Can you improve the Faire account and Shopify wholesale store we already run?',
    answer:
      'Yes. We can scope fixes on the stores you already use. We check the product list, wholesale prices, stock and fulfillment handoffs, then agree which system owns each field and which changes need your approval. A new storefront is only included if that review shows it is needed.',
  },
  {
    category: 'growth',
    question: 'How do you rank higher in Faire marketplace search results?',
    answer:
      'We review product data, photos, lead times, cancellations and replies to retailers. We fix catalog data first, then track operating numbers every week. We do not promise a search position or assume that a change will improve ranking.',
  },
  {
    category: 'growth',
    question: 'What is a Top Shop badge on Faire?',
    answer:
      'Top Shop is a badge Faire gives to some brands. Faire sets the criteria and can change them, so check the current rules in your Brand Portal instead of trusting a number you read online. The same habits help either way: ship on time, answer retailers fast and keep orders from being cancelled.',
  },
  {
    category: 'growth',
    question: 'How do you turn one-time boutique buyers into reordering accounts?',
    answer:
      'We set up B2B follow-ups that match how retailers buy: new season catalog alerts, restock reminders timed to how fast your products sell in shops, and Faire Direct invites for retailers who first found you elsewhere. Each message goes to the buyer at the shop, not a general inbox, and stops once they reorder.',
  },
  {
    category: 'growth',
    question: 'Can we sell wholesale in the UK and Europe on Faire?',
    answer:
      'Yes. Faire serves retailers in Europe and the UK as well as North America. Fees and terms for brands outside North America can differ, so check your Brand Portal for the rates that apply to you. We set up price lists in local currency, write product details for each market and plan shipping and customs paperwork for cross-border orders.',
  },
  {
    category: 'growth',
    question: 'Are you a Faire agency or Faire growth agency?',
    answer:
      'Yes. We set up and run the technical side of Faire for brands: catalog and pricing setup, Shopify or ERP sync, order routing, Faire Direct onboarding for your existing retailers and reorder follow-ups. Ongoing help is an option you pick, with no monthly minimum. Every build is a fixed price per phase, quoted in writing after scoping.',
  },
  {
    category: 'growth',
    question: 'How long does a Faire integration take?',
    answer:
      'It depends on your catalog size and your systems. A Shopify store with a clean catalog is mostly setup and data work. An ERP link with custom case packs and pricing rules takes longer, because it needs field mapping and test orders. We give you a written timeline after scoping, and you see a working demo on your own data before you sign.',
  },
];

/* ─────────────────────────────────────────────
   SCHEMAS
───────────────────────────────────────────── */
const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

const WEBPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
};

const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Faire Wholesale Marketplace Agency & B2B Integration',
  name: 'Faire Wholesale B2B Marketplace Management & Growth',
  description:
    'Faire wholesale setup and management, Shopify and ERP catalog sync, order routing, Faire Direct onboarding and B2B reorder follow-ups.',
  provider: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
  areaServed: { '@type': 'Country', name: 'United States' },
  audience: { '@type': 'BusinessAudience', name: 'US DTC and B2B Brands Expanding to Wholesale' },
};

const HOW_STEPS = [
  {
    stage: 'Stage 1',
    name: 'Catalog Architecture & Case Pack Structuring',
    text: 'We set wholesale pricing, case pack quantities, order minimums and product attributes to match Faire’s categories.',
  },
  {
    stage: 'Stage 2',
    name: 'Direct API & Webhook Integration',
    text: 'We agree and test the update interval and the action to take when a sync fails. We define stock ownership, reservation and release rules, then test delayed updates and competing orders.',
  },
  {
    stage: 'Stage 3',
    name: 'Faire Direct Launch & Reorder Follow-ups',
    text: 'We turn on your Faire Direct link for existing retailers, plan your next Faire Markets event and set up reorder follow-ups for new accounts.',
  },
];

const BUILD_STEPS = [
  {
    t: 'Catalog sync',
    d: 'We pick one source for your products, usually Shopify or your ERP. Names, photos, case packs and stock then flow out to Faire and to your Shopify wholesale store from that one list.',
  },
  {
    t: 'Wholesale price lists',
    d: 'We can map a price list for each channel. Your team must confirm the prices allowed by its current Faire account terms before those lists go live.',
  },
  {
    t: 'Order routing to the warehouse or ERP',
    d: 'Faire orders and Shopify wholesale orders land in the same order list in your ERP or warehouse system, tagged by channel. Tracking numbers go back to Faire or to the buyer on your site.',
    handoff: true,
  },
  {
    t: 'Reorder flows',
    d: 'Retailers get restock reminders, a quick reorder list on your own store and a Faire Direct link where it saves you commission. Reminders stop once the shop reorders.',
  },
];

const HOWTO_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How FactoryJet Launches & Automates Faire Wholesale Operations',
  description: 'Our 3-stage plan for launching and running wholesale on Faire.',
  step: HOW_STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
};

const ORG_SCHEMA = { '@context': 'https://schema.org', '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' };

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://factoryjet.com' },
    { '@type': 'ListItem', position: 2, name: 'Marketplaces', item: 'https://factoryjet.com/marketplace-management' },
    { '@type': 'ListItem', position: 3, name: 'Faire Wholesale', item: PAGE_URL },
  ],
};

// Fee figures and eligible retailer benefits: Faire North American fee page, read 26 Nov 2026.
const STATS = [
  { b: '15% + $10', s: 'North American opening marketplace order' },
  { b: '15%', s: 'North American marketplace reorder commission' },
  { b: '0% Commission', s: 'on qualified Faire Direct orders' },
  { b: '60-Day Terms', s: 'interest-free invoices for eligible retailers' },
];

const SOURCED = [
  {
    v: '15% + $10',
    d: 'for North American brands on an opening marketplace order: 15% of the order subtotal plus a $10 new customer fee on the first order from each new retailer.',
    src: 'Faire North American fees (read 26 Nov 2026)',
    href: FAIRE_FEES,
  },
  {
    v: '0%',
    d: 'commission on qualified Faire Direct orders, which come from retailers you bring to Faire yourself. Reorders on the marketplace stay at 15%.',
    src: 'Faire North American fees (read 26 Nov 2026)',
    href: FAIRE_FEES,
  },
  {
    v: '60 days',
    d: 'for eligible retailers to pay, interest-free. Faire also offers free returns on eligible opening orders.',
    src: 'Faire benefits (read 26 Nov 2026)',
    href: FAIRE_HOME,
  },
];

const BENEFITS = [
  { i: '◈', t: 'Automated Catalog & Inventory Sync', d: 'We agree which system owns stock, when an order reserves it, and when cancellation releases it. We test delayed updates and competing orders before launch. Stock buffers reduce overselling risk; they cannot guarantee that two channels will never accept the same units.' },
  { i: '◇', t: 'Faire Direct 0% Commission Funnel', d: 'Bring existing retail accounts and trade show leads in through your Faire Direct link, so qualified orders carry 0% commission.' },
  { i: '↯', t: 'Operating Numbers, Tracked Weekly', d: 'We track lead times, cancellations and reply times, the numbers retailers see, and flag a slip before it shows on your listing.' },
  { i: '▤', t: 'B2B Case Packs & Order Minimums', d: 'Set case packs, opening minimums and volume breaks that lift the size of each boutique order without scaring off new shops.' },
  { i: '⛓', t: 'Faire Market & Promotion Planning', d: 'Plan products, promotions and retailer emails around Faire Markets events, so new shops see your best lines first.' },
  { i: '⤢', t: 'Cross-Border UK & European Expansion', d: 'Sell to independent retailers in the UK and Europe, with price lists in local currency and shipping paperwork planned up front.' },
];

const USECASES = [
  {
    t: 'Direct Shopify Plus & ERP Wholesale Synchronization',
    d: 'How we connect your main ecommerce catalog to Faire’s brand portal with stock buffers, custom case packs and automatic order intake.',
    img: 'faire-brand-portal-catalog.webp',
    alt: 'A man at a desk studying a monitor that shows wholesale pricing tiers, discounts and inventory sync status',
  },
  {
    t: 'Boutique Acquisition & 0% Commission Faire Direct Funnels',
    d: 'Your sales team gets Faire Direct links, so qualified orders from the retailers they bring in carry 0% commission.',
    img: 'faire-wholesale-boutique-sync.webp',
    alt: 'A woman and a man in a showroom looking at a price list on a tablet',
  },
];

export default function FaireWholesaleMarketplacePage() {
  return (
    <>
      <script id="faire-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script id="faire-webpage-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA) }} />
      <script id="faire-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_SCHEMA) }} />
      <script id="faire-howto-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_SCHEMA) }} />
      <script id="faire-org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />
      <script id="faire-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <SiteHeader navLinks={[]} cta={{ label: 'Talk to the Founder', modal: true, region: 'us' }} />

      <main className="platpage">
        {/* ── Hero ── */}
        <section className="pp-dotgrid">
          <div className="pp-wrap" style={{ paddingTop: 'clamp(44px,6vh,84px)', paddingBottom: 'clamp(44px,6vh,84px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 'clamp(32px,5vw,56px)', alignItems: 'center' }} className="pp-herogrid">
              <div>
                <p className="pp-eyebrow">Faire Wholesale B2B Agency</p>
                <h1 style={{ margin: '14px 0 12px', maxWidth: '18ch' }}>
                  Sell wholesale to <span className="pp-grad">independent retailers on Faire.</span>
                </h1>
                <p className="pp-lead" style={{ maxWidth: '48ch' }}>
                  For North American brands, Faire lists 15% plus a $10 new customer fee on an opening marketplace order, 15% on reorders and 0% on
                  qualified Faire Direct orders, per{' '}
                  <a href={FAIRE_FEES} target="_blank" rel="noopener noreferrer" style={LINK}>Faire’s North American fee page</a>{' '}
                  (read 26 Nov 2026). Faire also charges a payment processing fee. FactoryJet connects Shopify or your ERP
                  to Faire so wholesale orders flow in on their own.
                </p>
                <HeroInlineForm source="us_faire_wholesale_hero" region="us" submitLabel="Get a Faire Wholesale Scope" trustText="Prefer a flat monthly scope for 6 months? We can quote that too. Founder replies within one business day." />
              </div>

              {/* Visual Hero Architecture Graphic */}
              <div
                role="img"
                aria-label="Faire Wholesale B2B architecture diagram showing Shopify/ERP connected to retail buyers on Faire."
                style={{
                  border: '1px solid var(--pp-line)',
                  borderRadius: '18px',
                  background: '#fff',
                  padding: '24px',
                  boxShadow: '0 18px 50px rgba(20,17,15,.08)',
                }}
              >
                <div
                  style={{
                    border: '1.5px solid var(--pp-orange)',
                    borderRadius: '12px',
                    background: 'var(--pp-tint)',
                    padding: '14px',
                    textAlign: 'center',
                    fontFamily: 'var(--pp-disp)',
                    fontWeight: 700,
                    color: 'var(--pp-ink)',
                    marginBottom: '18px',
                  }}
                >
                  Faire Wholesale Brand Hub
                  <small style={{ display: 'block', fontFamily: 'var(--pp-mono)', fontSize: '11px', color: 'var(--pp-orange-dark)', fontWeight: 600, marginTop: '2px' }}>
                    Shopify Plus / ERP Master Sync · Case Packs · Terms for Eligible Retailers
                  </small>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { name: 'Faire Retailers', desc: 'Independent Stores' },
                    { name: 'Opening Orders', desc: 'North America: 15% + $10' },
                    { name: 'Faire Direct', desc: '0% Commission' },
                    { name: 'ERP Ingestion', desc: 'Automated 3PL' },
                    { name: '60-Day Terms', desc: 'For Eligible Retailers' },
                    { name: 'Faire Markets', desc: 'Trade Events' },
                  ].map((ch) => (
                    <div key={ch.name} style={{ border: '1px solid var(--pp-line)', borderRadius: '10px', background: '#fff', padding: '12px 8px', textAlign: 'center' }}>
                      <b style={{ fontFamily: 'var(--pp-disp)', fontSize: '13px', display: 'block', color: 'var(--pp-ink)' }}>{ch.name}</b>
                      <span style={{ fontFamily: 'var(--pp-mono)', fontSize: '10px', color: 'var(--pp-muted)' }}>{ch.desc}</span>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: '16px',
                    padding: '10px 14px',
                    background: '#14110F',
                    borderRadius: '10px',
                    color: '#fff',
                    fontFamily: 'var(--pp-mono)',
                    fontSize: '10.5px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', display: 'inline-block', marginRight: '6px' }} />
                    Direct B2B Webhook Pipeline
                  </div>
                  <div>Zero Manual Invoicing · Keystone Margins</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stat Band ── */}
        <section className="pp-sec tint" style={{ paddingTop: '38px', paddingBottom: '38px' }}>
          <div className="pp-wrap">
            <div className="pp-stats">
              {STATS.map((s) => (
                <div className="pp-stat" key={s.b}>
                  <b>{s.b}</b>
                  <span>{s.s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── What Is ── */}
        <section className="pp-sec">
          <div className="pp-wrap pp-narrow">
            <p className="pp-mlabel">// the wholesale opportunity</p>
            <h2 style={{ marginTop: '10px' }}>What is Faire Wholesale marketplace management?</h2>
            <div className="pp-editorial" style={{ marginTop: '20px' }}>
              <p>
                Faire Wholesale marketplace management is the setup and daily running of a brand’s presence on Faire, an
                online wholesale marketplace where independent retailers buy stock from brands.
              </p>
              <p>How selling on Faire works:</p>
              <ol style={{ paddingLeft: '20px', marginTop: '12px', display: 'grid', gap: '8px' }}>
                <li>You apply as a brand, and Faire reviews your application.</li>
                <li>You list products with wholesale prices, suggested retail prices, case packs and order minimums.</li>
                <li>A retailer finds you on the marketplace, or through your Faire Direct link, and places an order.</li>
                <li>Faire offers eligible retailers interest-free 60-day payment terms.</li>
                <li>You ship the order from your warehouse or 3PL and add tracking.</li>
                <li>Faire pays you, minus its commission and payment processing fee.</li>
                <li>The retailer reorders. For North American brands, reorders cost 15%, or 0% if they qualify as Faire Direct orders.</li>
              </ol>
              <p>
                Done by hand, with spreadsheet uploads and retyped orders, this creates stockouts and late shipments.
                FactoryJet builds connectors between your store or ERP and Faire, sets case pack rules, cleans up
                catalog data and moves your existing retailers onto Faire Direct.
              </p>
              <p>
                Faire is one of several wholesale channels. If you are weighing other options, read our comparison of{' '}
                <a href="/faire-alternatives" style={LINK}>Faire alternatives</a>. If you also sell on retail
                marketplaces, see{' '}
                <a href="/target-plus-marketplace" style={LINK}>Target Plus</a> and our{' '}
                <a href="/marketplace-management" style={LINK}>marketplace management</a> service, which runs Faire next
                to Amazon and Walmart.
              </p>
            </div>
          </div>
        </section>

        {/* ── Sourced Stats ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">// faire fees, read 26 nov 2026</p>
            <h2 style={{ marginTop: '10px' }}>What Faire charges a North American brand</h2>
            <ul className="pp-bento" style={{ marginTop: '32px' }}>
              {SOURCED.map((s) => (
                <li className="pp-card" key={s.v}>
                  <div style={{ fontFamily: 'var(--pp-disp)', fontWeight: 800, fontSize: '36px', color: 'var(--pp-orange-dark)', letterSpacing: '-.03em', lineHeight: 1 }}>{s.v}</div>
                  <p style={{ marginTop: '10px', fontSize: '15px', color: 'var(--pp-body)' }}>{s.d}</p>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'inline-block', marginTop: '10px', fontFamily: 'var(--pp-mono)', fontSize: '11px', color: 'var(--pp-muted)', textDecoration: 'underline' }}
                  >
                    {s.src}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pp-editorial" style={{ marginTop: '28px', maxWidth: '68ch' }}>
              <p>
                What Faire charges North American brands, from{' '}
                <a href={FAIRE_FEES} target="_blank" rel="noopener noreferrer" style={LINK}>Faire’s North American fee page</a>{' '}
                (read 26 Nov 2026):
              </p>
              <ul style={{ paddingLeft: '20px', marginTop: '12px', display: 'grid', gap: '8px' }}>
                <li>Opening order (the first order from a retailer): 15% of the order subtotal plus a $10 new customer fee.</li>
                <li>Reorders from that retailer: 15%.</li>
                <li>Qualified Faire Direct orders: 0% commission.</li>
                <li>A payment processing fee on orders. Faire sets the rate; check it in your Brand Portal.</li>
              </ul>
              <p>
                Terms change, so check the commission in your Faire Brand Portal before you set wholesale prices. To
                compare Faire’s cut with Amazon, Walmart and other channels on your own products, use our{' '}
                <a href="/marketplace-fee-calculator" style={LINK}>marketplace fee calculator</a>.
              </p>
            </div>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// wholesale growth levers</p>
            <h2 style={{ marginTop: '10px' }}>How we scale your Faire Wholesale business</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '58ch' }}>
              From catalog mapping to warehouse routing and Faire Markets planning, we handle the technical and
              day-to-day work.
            </p>
            <ul className="pp-bento" style={{ marginTop: '32px' }}>
              {BENEFITS.map((b) => (
                <li className="pp-card" key={b.t}>
                  <div style={{ fontFamily: 'var(--pp-mono)', fontSize: '20px', color: 'var(--pp-orange-dark)', marginBottom: '10px' }} aria-hidden="true">{b.i}</div>
                  <h3 style={{ fontFamily: 'var(--pp-disp)', fontSize: '16px', color: 'var(--pp-ink)', marginBottom: '6px' }}>{b.t}</h3>
                  <p style={{ fontSize: '14.5px', color: 'var(--pp-body)' }}>{b.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Use Cases ── */}
        {USECASES.map((uc, idx) => (
          <section key={uc.t} className={`pp-sec${idx % 2 === 0 ? '' : ' tint'}`}>
            <div className="pp-wrap">
              <div style={{ display: 'grid', gridTemplateColumns: idx % 2 === 0 ? '1.05fr 0.95fr' : '0.95fr 1.05fr', gap: 'clamp(28px,4vw,52px)', alignItems: 'center' }} className="pp-herogrid">
                {idx % 2 !== 0 && (
                  <Image
                    src={`${IMG}/${uc.img}`}
                    alt={uc.alt}
                    width={1280}
                    height={800}
                    style={{ width: '100%', height: 'auto', borderRadius: '18px', border: '1px solid var(--pp-line)', display: 'block', objectFit: 'cover' }}
                  />
                )}
                <div>
                  <p className="pp-mlabel">{`// execution blueprint 0${idx + 1}`}</p>
                  <h2 style={{ marginTop: '8px' }}>{uc.t}</h2>
                  <p className="pp-lead" style={{ marginTop: '14px' }}>{uc.d}</p>
                  <div style={{ marginTop: '22px' }}>
                    <ModalCTAButton label="Scope Faire integration" region="us" btnVariant="secondary-light" />
                  </div>
                </div>
                {idx % 2 === 0 && (
                  <Image
                    src={`${IMG}/${uc.img}`}
                    alt={uc.alt}
                    width={1280}
                    height={800}
                    style={{ width: '100%', height: 'auto', borderRadius: '18px', border: '1px solid var(--pp-line)', display: 'block', objectFit: 'cover' }}
                  />
                )}
              </div>
            </div>
          </section>
        ))}

        {/* ── Comparison Table ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// side by side comparison</p>
            <h2 style={{ marginTop: '10px' }}>FactoryJet vs. Manual Wholesale Administration</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>
              Why growing brands replace manual CSV work with connected B2B marketplace systems.
            </p>
            <div style={{ marginTop: '32px', overflowX: 'auto' }}>
              <table className="pp-table">
                <thead>
                  <tr>
                    <th>Capability / Operational Area</th>
                    <th>FactoryJet Faire Engineering</th>
                    <th>Manual In-House Admin</th>
                    <th>Generic Marketing Agency</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="me">
                    <td className="name">Inventory Synchronization</td>
                    <td>Two-way sync of stock and orders</td>
                    <td>Manual weekly stock updates</td>
                    <td>Not supported / outsourced</td>
                  </tr>
                  <tr>
                    <td className="name">Order Routing</td>
                    <td>Direct automated ingestion into Shopify / 3PL</td>
                    <td>Manual order re-typing</td>
                    <td>Manual CSV downloads</td>
                  </tr>
                  <tr className="me">
                    <td className="name">Faire Direct 0% Commission</td>
                    <td>Set onboarding steps for every existing retailer</td>
                    <td>Inconsistent manual invites</td>
                    <td>Basic ad traffic only</td>
                  </tr>
                  <tr>
                    <td className="name">Lead Times &amp; Cancellations</td>
                    <td>Tracked weekly, with alerts on slips</td>
                    <td>Prone to lead-time slip</td>
                    <td>No operational support</td>
                  </tr>
                  <tr className="me">
                    <td className="name">International Expansion</td>
                    <td>Local currency price lists and customs paperwork planned</td>
                    <td>Manual customs paperwork</td>
                    <td>Often US only</td>
                  </tr>
                  <tr>
                    <td className="name">Fee Structure</td>
                    <td>Fixed price per phase, no cut of your sales</td>
                    <td>Internal headcount salary</td>
                    <td>Often a retainer or a share of sales</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section className="pp-sec tint">
          <div className="pp-wrap pp-narrow">
            <p className="pp-mlabel">// execution roadmap</p>
            <h2 style={{ marginTop: '10px' }}>Our 3-stage Faire launch framework</h2>
            <ol style={{ display: 'grid', gap: '24px', marginTop: '28px', listStyle: 'none', padding: 0 }}>
              {HOW_STEPS.map((s) => (
                <li className="pp-card" key={s.name}>
                  <div className="pp-eyebrow" style={{ marginBottom: '6px' }}>{s.stage}</div>
                  <h3 style={{ fontSize: '18px', color: 'var(--pp-ink)' }}>{s.name}</h3>
                  <p style={{ marginTop: '8px', color: 'var(--pp-body)' }}>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Faire plus Shopify wholesale build ── */}
        <section className="pp-sec">
          <div className="pp-wrap pp-narrow">
            <p className="pp-mlabel">// faire plus your own wholesale store</p>
            <h2 style={{ marginTop: '10px' }}>How a Faire plus Shopify wholesale build runs</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '62ch' }}>
              Some brands sell on Faire and also run their own wholesale store for larger accounts. Here are the four
              parts we build so both channels run from one set of products and one order list.
            </p>
            <ol style={{ display: 'grid', gap: '16px', marginTop: '28px', listStyle: 'none', padding: 0 }}>
              {BUILD_STEPS.map((step, i) => (
                <li className="pp-card" key={step.t}>
                  <div className="pp-eyebrow" style={{ marginBottom: '6px' }}>{`Step ${i + 1}`}</div>
                  <h3 style={{ fontSize: '18px', color: 'var(--pp-ink)' }}>{step.t}</h3>
                  <p style={{ marginTop: '8px', color: 'var(--pp-body)' }}>{step.d}</p>
                  {'handoff' in step && step.handoff && (
                    <p style={{ marginTop: '8px', color: 'var(--pp-body)' }}>
                      Agree who owns paid and unpaid orders, when stock is reserved, and who approves freight or accounting exceptions. See our{' '}
                      <a href="/services/ecommerce-erp-integration" style={LINK}>ecommerce ERP integration service</a> for that handoff.
                    </p>
                  )}
                </li>
              ))}
            </ol>
            <p className="pp-lead" style={{ marginTop: '24px', maxWidth: '62ch' }}>
              The wholesale store side is usually built on{' '}
              <a href="/services/shopify-plus-b2b" style={LINK}>Shopify Plus B2B</a>, which gives each retail account
              its own prices and payment terms. You see the sync working on your own catalog before you sign, and each
              phase has a fixed price in writing.
            </p>
            <div style={{ marginTop: '22px' }}>
              <ModalCTAButton label="Review my existing Faire and Shopify handoff" region="us" btnVariant="primary-dark" />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="pp-sec pp-faqsec">
          <div className="pp-wrap">
            <p className="pp-mlabel">// common questions</p>
            <div style={{ marginTop: '16px' }}>
              <FAQ
                headline="Frequently asked questions about Faire Wholesale"
                categories={FAQ_CATEGORIES}
                items={FAQ_ITEMS}
              />
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="pp-sec">
          <div className="pp-wrap">
            <div className="pp-ctagrid">
              <div className="pp-cta">
                <p className="pp-mlabel">// start your wholesale expansion</p>
                <h2 style={{ margin: '12px 0 16px' }}>Get your brand selling to independent retailers on Faire.</h2>
                <p className="pp-lead" style={{ maxWidth: '44ch' }}>
                  Let us review your wholesale pricing and your ERP setup, then give you a fixed price per phase in
                  writing before any build starts.
                </p>
                <div style={{ marginTop: '24px' }}>
                  <a className="pp-primary" href={CALENDLY} target="_blank" rel="noopener noreferrer">
                    Book a 30-Minute Scoping Call
                  </a>
                </div>
                <div className="founder">
                  <Image
                    src="/bhavesh_avatar-240.webp"
                    alt="Bhavesh Barot, Founder of FactoryJet"
                    width={46}
                    height={46}
                    quality={95}
                    style={{ width: '46px', height: '46px', flexShrink: 0, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--pp-orange)' }}
                  />
                  <div>
                    <b>Bhavesh Barot</b>
                    <span>Founder, FactoryJet &bull; 10+ yrs building commerce</span>
                  </div>
                </div>
              </div>
              <div className="pp-proof">
                <p className="pp-mlabel">// how we work</p>
                <ul style={{ marginTop: '14px', paddingLeft: '20px', display: 'grid', gap: '10px', color: 'var(--pp-body)', fontSize: '15px' }}>
                  <li>See the sync working on your own catalog before you sign.</li>
                  <li>Fixed price per phase, quoted in writing after scoping.</li>
                  <li>You own the code and the accounts from day one.</li>
                  <li>Defects fixed inside the build price for a cover period agreed before work starts.</li>
                  <li>Support is optional. Each change is quoted and approved, with no monthly minimum.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
