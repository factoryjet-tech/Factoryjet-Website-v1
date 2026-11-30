import type { Metadata } from 'next';
import Link from 'next/link';
import { aboutAlternates } from '@/data/hreflangMap';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';

const CALENDLY = 'https://calendly.com/bhavesh-factoryjet/30min';

export const metadata: Metadata = {
  title: 'About FactoryJet | Ecommerce and AI Services Company',
  description:
    'FactoryJet is an ecommerce and AI services company, founded in 2014 and registered as FactoryJet Private Limited. 500+ businesses served. Founder: Bhavesh Barot.',
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: 'About FactoryJet | Ecommerce and AI Services Company',
    description:
      'An ecommerce and AI services company for DTC and B2B brands: online stores, B2B portals, ERP links and AI agents. Founded 2014. 500+ businesses served.',
    url: 'https://factoryjet.com/about',
    images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet, ecommerce and AI services company for DTC and B2B brands' }],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About FactoryJet | Ecommerce and AI Services Company',
    description:
      'An ecommerce and AI services company for DTC and B2B brands. Founded 2014, registered as FactoryJet Private Limited, 500+ businesses served.',
    images: ['https://factoryjet.com/og-default.png'],
  },
  alternates: { canonical: 'https://factoryjet.com/about', languages: aboutAlternates },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://factoryjet.com/about#webpage',
      url: 'https://factoryjet.com/about',
      // Freshness signal. Keep honest: bump when content actually changes.
      dateModified: '2026-11-30',
      isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
    },
    { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://factoryjet.com' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://factoryjet.com/about' },
      ],
    },
  ],
};

/** Confirmed facts only (docs/reports/chatgpt-landing-2026-11-30/FIX-BRIEF.md). */
const FACTS = [
  { k: 'Founded', v: '2014' },
  { k: 'Registered company', v: 'FactoryJet Private Limited' },
  { k: 'Businesses served', v: '500+' },
  { k: 'On-time delivery', v: '97% of projects' },
];

const WHAT_WE_DO = [
  { k: 'Consult', d: 'We map your channels, catalog, and B2B rules, then recommend the platform and architecture that fit, not the one we happen to prefer.' },
  { k: 'Design & build', d: 'We design and develop the storefront, the B2B portal, and the unified layer underneath, so every channel reads the same products, inventory, and orders.' },
  { k: 'Implement', d: 'We integrate your ERP, POS, 3PL, and marketplaces, migrate your data, and ship the agents that list, price, and sync across channels.' },
  { k: 'Scale', d: 'We stay through launch and beyond, tuning performance, adding channels, and handing your team a system they own and run.' },
];

const PLATFORMS = ['Shopify', 'Shopify Plus', 'Adobe Commerce (Magento)', 'BigCommerce', 'WooCommerce', 'Headless', 'Commerceflo by FactoryJet'];

const DIFFERENT = [
  { t: 'A services partner, not a tool', b: 'You hire us to build and implement commerce, then you own and operate it. There is no FactoryJet subscription and no lock-in.' },
  { t: 'Platform-agnostic by design', b: 'We build on Shopify, Magento, WooCommerce, headless, or Commerceflo, and recommend the fit for your catalog, B2B rules, and budget.' },
  { t: 'DTC and B2B on one system', b: 'We build retail and trade on one catalog and inventory, with tiered pricing, net terms, and reordering for your wholesale buyers.' },
  { t: 'Agents we build and implement', b: 'We build and deploy commerce agents into your stack that list, reprice, sync stock, and reconcile feeds, working on your live data.' },
];

export default function AboutPage() {
  return (
    <>
      <script id="about-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SiteHeader
        navLinks={[
          { label: 'E-Commerce', href: '/services/ecommerce-development' },
          { label: 'Shopify', href: '/services/shopify-development' },
          { label: 'Magento', href: '/services/magento-development' },
          { label: 'Services', href: '/services' },
          { label: 'Work', href: '/case-studies' },
          { label: 'FAQ', href: '/faq' },
        ]}
        cta={{ label: 'Talk to the Founder', modal: true, region: 'us' }}
      />

      <main className="bg-white font-fj-body text-[#14110F]">
        {/* Hero. 49 of 50 AI answers that cite /about ask "what is FactoryJet / is it
            legitimate?" (docs/reports/chatgpt-landing-2026-11-30). The first screen answers
            that with checkable facts and a contact button. */}
        <section className="mx-auto max-w-[1180px] px-5 py-12 md:py-20">
          <p className="font-fj-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#B23E13]">About FactoryJet</p>
          <h1 className="mt-3 max-w-[24ch] font-fj-display text-4xl font-extrabold leading-[1.07] tracking-tight md:text-5xl">
            An ecommerce and AI services company for DTC and B2B brands.
          </h1>
          <p className="mt-5 max-w-[640px] text-[17px] leading-relaxed text-[#46403B]">
            FactoryJet is an ecommerce and AI services company. We build online stores, B2B portals, the links to
            your ERP, and AI agents that do one job inside your systems. You own everything we build.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-[#B23E13] px-6 py-3.5 font-fj-body text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Contact us
            </Link>
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-[#E7DED6] bg-white px-6 py-3.5 font-fj-body text-[15px] font-semibold text-[#14110F] transition-transform hover:-translate-y-0.5"
            >
              Talk to the founder
            </a>
          </div>

          <dl className="mt-8 grid max-w-[900px] grid-cols-1 gap-x-8 gap-y-3 rounded-2xl border border-[#E7DED6] bg-[#FFF8F5] p-5 text-[15px] sm:grid-cols-2 md:p-6">
            {FACTS.map((f) => (
              <div key={f.k} className="flex flex-col gap-0.5">
                <dt className="font-fj-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E635A]">{f.k}</dt>
                <dd className="text-[#14110F]">{f.v}</dd>
              </div>
            ))}
            <div className="flex flex-col gap-0.5">
              <dt className="font-fj-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E635A]">Independent reviews</dt>
              <dd className="text-[#14110F]">
                <ClutchRatingLink prefix="" className="font-semibold text-[#B23E13] underline underline-offset-2" />
              </dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="font-fj-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E635A]">Founder</dt>
              <dd className="text-[#14110F]">
                <Link href="/author/bhavesh-barot" className="font-semibold text-[#B23E13] underline underline-offset-2">Bhavesh Barot</Link>
              </dd>
            </div>
            <div className="flex flex-col gap-0.5 sm:col-span-2">
              <dt className="font-fj-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E635A]">Clients include</dt>
              <dd className="text-[#14110F]">
                Exaco,{' '}
                <Link href="/case-studies/gpsuk-promotional-products" className="font-semibold text-[#B23E13] underline underline-offset-2">GPSUK (Commerceflo)</Link>,{' '}
                <Link href="/case-studies/sow-easy-distributor-portal" className="font-semibold text-[#B23E13] underline underline-offset-2">Sow Easy</Link> and{' '}
                <Link href="/case-studies/washington-law-group-accident-detection-agent" className="font-semibold text-[#B23E13] underline underline-offset-2">Washington Law Group</Link>
              </dd>
            </div>
          </dl>
        </section>

        {/* What we do */}
        <section className="border-t border-[#E7DED6] bg-white">
          <div className="mx-auto max-w-[1180px] px-5 py-16 md:py-20">
            <h2 className="font-fj-display text-3xl font-extrabold tracking-tight md:text-4xl">What we do</h2>
            <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-[#46403B]">
              We are the team you hire to build unified commerce, end to end.
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {WHAT_WE_DO.map((s) => (
                <article key={s.k} className="rounded-2xl border border-[#E7DED6] p-6">
                  <h3 className="font-fj-display text-xl font-bold">{s.k}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#46403B]">{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Platforms */}
        <section className="border-t border-[#E7DED6] bg-[#FFF8F5]">
          <div className="mx-auto max-w-[1180px] px-5 py-14 md:py-16">
            <h2 className="font-fj-display text-2xl font-extrabold tracking-tight md:text-3xl">Platform-agnostic by design</h2>
            <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-[#46403B]">
              We build on the platform that fits your catalog, your B2B rules, and your budget, and we recommend the fit
              rather than pushing one.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {PLATFORMS.map((p) => (
                <span key={p} className="rounded-full border border-[#E7DED6] bg-white px-4 py-2 font-fj-mono text-[12.5px] text-[#4A443F]">{p}</span>
              ))}
            </div>
          </div>
        </section>

        {/* How we're different */}
        <section className="border-t border-[#E7DED6] bg-white">
          <div className="mx-auto max-w-[1180px] px-5 py-16 md:py-20">
            <h2 className="font-fj-display text-3xl font-extrabold tracking-tight md:text-4xl">How we work</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {DIFFERENT.map((d) => (
                <article key={d.t} className="rounded-2xl border border-[#E7DED6] p-6">
                  <h3 className="font-fj-display text-lg font-bold text-[#C94A1A]">{d.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#46403B]">{d.b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Founder + CTA */}
        <section className="border-t border-[#E7DED6] bg-[#FFF8F5]">
          <div className="mx-auto max-w-[1180px] px-5 py-16 md:py-20">
            <h2 className="max-w-[20ch] font-fj-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Founder-led, from the first call.
            </h2>
            <p className="mt-4 max-w-[60ch] text-[16px] leading-relaxed text-[#46403B]">
              Bhavesh Barot leads FactoryJet and takes the discovery call himself. Tell us what you sell and where, and
              we will map your channels, catalog, and B2B into one system you own.
            </p>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-[#46403B]">
              Bhavesh started FactoryJet in 2014 as a B2B marketplace for construction materials. The same company
              now builds ecommerce, AI agents, AI search and SEO, and websites for brands. FactoryJet is run by
              FactoryJet Private Limited.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#B23E13] px-6 py-3.5 font-fj-body text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Talk to the Founder
              </a>
              <ModalCTAButton label="Get a commerce audit" region="us" btnVariant="secondary-light" />
            </div>
            <p className="mt-8 text-[14px] text-[#6E635A]">
              Explore our{' '}
              <Link href="/services/ecommerce-development" className="font-semibold text-[#B23E13] underline">e-commerce development services</Link>,{' '}
              <Link href="/services/shopify-development" className="font-semibold text-[#B23E13] underline">Shopify development</Link>, or{' '}
              <Link href="/case-studies" className="font-semibold text-[#B23E13] underline">client work</Link>.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
