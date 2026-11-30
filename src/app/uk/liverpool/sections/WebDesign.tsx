/**
 * Website design in Liverpool and Merseyside. Added 2026-11-30 under UK copy decision 5:
 * one web design section on the Liverpool SEO page, no child page until this page moves.
 * Demand: 'liverpool website design' about 880 a month (KD 27), 'web design liverpool'
 * about 720 a month, plus 'web design wirral' as a related search.
 *
 * Cost figures come from Whito's UK guide, re-read on the live page on 30 November 2026.
 * Never put FactoryJet's own prices here. Keep this wording different from the Birmingham
 * section and from /uk/web-design so the pages do not read as copies.
 *
 * Static server component. No client JS, no hooks.
 */

const POINTS: Array<{ title: string; body: string }> = [
  {
    title: 'New builds and rebuilds',
    body: 'WordPress, Shopify, Webflow or Next.js, chosen by what your team can edit without calling us. A small business website of up to 5 pages can launch in under 7 days. Bigger sites and online shops get their own written scope and dates.',
  },
  {
    title: 'Rankings kept through the move',
    body: 'Every old URL is mapped to a new one with a single-hop redirect, the old pages are checked one at a time before switchover, and we watch Search Console after launch so any page that slips is caught in days, not months.',
  },
  {
    title: 'Built to be found by Google and AI assistants',
    body: 'A page per service and per area you cover, headings that run in order, structured data matching what visitors see, and mobile load times checked against Google’s Core Web Vitals marks. The SEO work then starts from a site that can carry it.',
  },
  {
    title: 'Yours to keep',
    body: 'Code in your own repository, domain and hosting in your name, admin access from the first day. If you ever leave, the site leaves with you. You get a fixed price in writing after a short scoping call and see a working demo before you sign.',
  },
];

export default function WebDesign() {
  return (
    <section
      id="web-design"
      aria-labelledby="lpl-web-design-heading"
      className="w-full border-t border-fj-neutral-200 bg-white"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[58%_1fr] lg:gap-14">
          <div>
            <p className="font-fj-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#B23E13]">
              Web design Liverpool
            </p>
            <h2
              id="lpl-web-design-heading"
              className="mt-4 font-fj-display text-3xl font-bold leading-tight tracking-tight text-fj-ink md:text-[42px]"
            >
              Website design in Liverpool and Merseyside
            </h2>
            <p className="mt-5 font-fj-body text-lg leading-relaxed text-fj-ink">
              Yes, we do web design in Liverpool as well as SEO. We design and build sites for
              businesses across Liverpool, Wirral and the rest of Merseyside, either new or as a
              rebuild of a site that has stopped earning enquiries. Design and SEO are planned
              together, so the pages Google and AI assistants need exist on launch day, and you
              keep the code, the domain and the content.
            </p>
          </div>

          <aside className="rounded-2xl border border-fj-neutral-200 bg-fj-cream p-6 md:p-7 lg:mt-10">
            <h3 className="font-fj-display text-xl font-bold text-fj-ink">
              What a website costs in the UK
            </h3>
            <p className="mt-3 font-fj-body text-[15px] leading-relaxed text-fj-neutral-600">
              Whito listed £3,000 to £6,000 as what most UK businesses pay for a professionally
              built website, with a 5-page freelancer site at £1,500 to £3,000 and an agency one
              at £3,000 to £5,000 (read 30 November 2026).
            </p>
            <p className="mt-3 font-fj-body text-[15px] leading-relaxed text-fj-neutral-600">
              Some designers sell sites on a monthly plan instead. That spreads the cost, but ask
              who owns the site if you stop paying.
            </p>
          </aside>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {POINTS.map((p) => (
            <li
              key={p.title}
              className="rounded-2xl border border-fj-neutral-200 bg-fj-cream p-7 md:p-8"
            >
              <h3 className="font-fj-display text-xl font-bold text-fj-ink md:text-2xl">
                {p.title}
              </h3>
              <p className="mt-3 font-fj-body text-[15px] leading-relaxed text-fj-neutral-600">
                {p.body}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-10 max-w-3xl font-fj-body text-[15px] leading-relaxed text-fj-neutral-600">
          500+ businesses served, and 97% delivered on time or early. UK work includes the GPSUK
          trade storefront on Commerceflo and Sow Easy (WooCommerce plus Odoo). For the full
          picture of how we build, see our{' '}
          <a
            href="/uk/web-design"
            className="font-semibold text-[#B23E13] underline underline-offset-2"
          >
            UK web design service
          </a>
          .
        </p>
      </div>
    </section>
  );
}
