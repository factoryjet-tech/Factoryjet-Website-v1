/**
 * Web design in Birmingham. Added 2026-11-30 under UK copy decision 5: one strong web
 * design section on the Birmingham SEO page, and no /uk/birmingham/web-design child page
 * until this page moves. 'web design birmingham' is about 1,000 searches a month.
 *
 * Cost figures come from Whito's UK guide, re-read on the live page on 30 November 2026.
 * Never put FactoryJet's own prices here.
 *
 * Static server component. No client JS, no hooks.
 */

const BLOCKS: Array<{ n: string; title: string; body: string }> = [
  {
    n: '01',
    title: 'New sites and rebuilds',
    body: 'We build in WordPress, Shopify, Webflow or Next.js, picking whichever your team can keep updated. A business website of up to 5 pages can go live in under 7 days. Larger sites, online shops and trade portals are scoped and dated separately.',
  },
  {
    n: '02',
    title: 'Keeping your rankings when you move',
    body: 'A rebuild is where most sites lose the search traffic they earned. Before switchover we map every old URL to its new home with a single redirect, check the old pages one by one, and watch Search Console for the weeks after launch.',
  },
  {
    n: '03',
    title: 'SEO and AI-readable structure from page one',
    body: 'One page per service, headings in order, structured data that matches what the page shows, and pages tested against Google’s Core Web Vitals pass marks on a phone connection. That is what lets the new site rank and be quoted by AI assistants.',
  },
  {
    n: '04',
    title: 'You own all of it',
    body: 'The code sits in your own repository, and the domain, hosting and analytics sit in your name with admin access from day one. You get a fixed price in writing after a short scoping call, and a working demo before you sign.',
  },
];

export default function WebDesign() {
  return (
    <section
      id="web-design"
      aria-labelledby="bham-web-design-heading"
      className="w-full bg-white"
      style={{ maxWidth: '100vw' }}
    >
      <div className="mx-auto w-full max-w-[1120px] px-6 py-16 sm:px-8 md:py-24">
        <p className="font-fj-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#B23E13]">
          Web design, Birmingham
        </p>

        <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-[57%_1fr] lg:gap-16">
          <div>
            <h2
              id="bham-web-design-heading"
              className="font-fj-display text-[clamp(24px,3.2vw,38px)] font-bold leading-[1.12] tracking-[-0.02em] text-fj-ink"
            >
              Web design in Birmingham
            </h2>
            <p className="mt-5 font-fj-body text-[17px] leading-[1.7] text-fj-ink md:text-[18px]">
              FactoryJet also designs and builds websites for Birmingham businesses: new sites,
              rebuilds of sites that have stopped bringing in work, and online shops. Every build
              is planned around search from the first page, so the site you launch can rank, loads
              fast on a phone and can be read by AI assistants. You own the code, the domain and
              the content.
            </p>
          </div>

          <aside className="rounded-2xl border border-fj-neutral-200 bg-fj-cream p-6 md:p-7">
            <h3 className="font-fj-display text-[18px] font-bold text-fj-ink">
              What a website costs in the UK
            </h3>
            <p className="mt-3 font-fj-body text-[14.5px] leading-[1.65] text-fj-neutral-600">
              Whito listed £3,000 to £6,000 as what most UK businesses pay for a professionally
              built website, £1,500 to £3,000 for a 5-page freelancer site, £3,000 to £5,000 from
              an agency, and £5,000 to £20,000 or more for an online shop (read 30 November 2026).
            </p>
            <p className="mt-3 font-fj-body text-[14.5px] leading-[1.65] text-fj-neutral-600">
              500+ businesses served, and 97% delivered on time or early. UK work includes Sow
              Easy (WooCommerce plus Odoo) and the GPSUK trade storefront on Commerceflo.
            </p>
          </aside>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {BLOCKS.map((b) => (
            <li
              key={b.n}
              className="rounded-2xl border border-fj-neutral-200 bg-fj-cream p-6 md:p-7"
            >
              <span className="font-fj-mono text-[13px] font-bold tabular-nums text-[#B23E13]">
                {b.n}
              </span>
              <h3 className="mt-2 font-fj-display text-[18px] font-bold leading-snug text-fj-ink md:text-[19px]">
                {b.title}
              </h3>
              <p className="mt-3 font-fj-body text-[15px] leading-[1.7] text-fj-neutral-600">
                {b.body}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-8 font-fj-body text-[15px] leading-[1.7] text-fj-neutral-600">
          Comparing web design agencies in Birmingham? See how we approach builds across the
          country on our{' '}
          <a
            href="/uk/web-design"
            className="font-semibold text-[#B23E13] underline underline-offset-2"
          >
            UK web design service
          </a>
          , or ask for the free site review and we will tell you whether your current site needs
          fixing or replacing.
        </p>
      </div>
    </section>
  );
}
