import UkAuditButton from "./UkAuditButton";

// ── Pricing scope data: what is included, how we scope, UK market range ──
// 2026-11-30 (Wave 2): `market` is a UK market range from a named third-party
// source, each re-read on the live page on 30 November 2026. These are market
// ranges, never FactoryJet prices. Rows with no fetchable UK source say so.
//   Whito: https://whito.co.uk/research/website-design-costs-uk/ ("Most UK
//     businesses pay between £3,000 and £6,000"; "E-commerce websites range
//     from £5,000 to £20,000 or more"; agency maintenance "£50-£200" a month)
//   Fulminous: https://fulminous.co.uk/ai-agent-development-cost-uk (simple
//     agent "£8,000 to £25,000", advanced "£75,000 to £200,000+" (dashes written as "to"), excluding VAT)
//   Gorilla Marketing: https://blog.gorilla.marketing/how-much-does-seo-cost/
//     ("Most UK businesses pay between £500 and £5,000 per month for SEO")
//   LOCALiQ: https://localiq.co.uk/blog/how-much-does-seo-cost-in-the-uk
//     (agency "£500 to £5,000+/mo")
type Row = {
  service: string;
  included: string;
  drivers: string;
  market: string;
};

const ROWS: Row[] = [
  {
    service: "Business Website (Next.js 15)",
    included: "Design, build, copy support, on-page SEO, launch & training",
    drivers: "Page count, custom design depth, integrations",
    market: "£3,000 to £6,000 for most UK business websites (Whito)",
  },
  {
    service: "E-Commerce Store (Shopify/WC)",
    included: "Store build, payment & shipping setup, product config, e-commerce SEO",
    drivers: "Catalogue size, theme customisation, integrations",
    market: "£5,000 to £20,000 or more (Whito)",
  },
  {
    service: "Custom AI Agent",
    included: "Scoping, build, CRM/tool integration, testing, handover docs",
    drivers: "Number of integrations, autonomy, workflow complexity",
    market: "£8,000 to £25,000 for a simple agent, up to £200,000 or more for multi-agent systems, before VAT (Fulminous)",
  },
  {
    service: "Monthly SEO + AI SEO",
    included: "Technical SEO, content, authority building, AI-citation reporting",
    drivers: "Competition, target keywords, content volume",
    market: "£500 to £5,000 a month (Gorilla Marketing; LOCALiQ lists £500 to £5,000+ for agencies)",
  },
  {
    service: "AI SEO Only (GEO/AEO/AIO)",
    included: "Answer-first content, schema, llms.txt, share-of-AI-voice tracking",
    drivers: "Number of target engines and queries, content scope",
    market: "No separate UK range published by a source we could verify; quoted after scoping",
  },
  {
    service: "Website Maintenance",
    included: "Updates, backups, security, performance & uptime monitoring",
    drivers: "Support hours, response SLA, site complexity",
    market: "£50 to £200 a month for agency retainers (Whito)",
  },
];

// ── Section ──────────────────────────────────────────────────────────────────
// Server component. The row stagger-in on scroll was removed for performance
// (rows paint in their final state). Button hover states are plain CSS below;
// the audit button is the ./UkAuditButton island.
export default function Pricing() {
  return (
    <section
      id="pricing"
      aria-label="UK costs"
      className="relative w-full"
      style={{ backgroundColor: "#F8FAFC", maxWidth: "100vw" }}
    >
      {/* Mobile edge-fade hint for horizontal scroll */}
      <style>{`
        @media (max-width: 767px) {
          .fj-price-scroll {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scroll-snap-type: x proximity;
          }
          .fj-price-scroll::after {
            content: "";
            position: sticky;
            top: 0;
            right: 0;
            display: block;
            width: 48px;
            height: 100%;
            pointer-events: none;
          }
          .fj-price-fade {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            width: 56px;
            pointer-events: none;
            background: linear-gradient(270deg, #F8FAFC 0%, rgba(248,250,252,0) 100%);
          }
        }
        @media (min-width: 768px) {
          .fj-price-fade { display: none; }
        }
        /* Hover states, same values the buttons used to set from JS. */
        .uk-price-cta {
          box-shadow: 0 4px 12px rgba(0,82,204,0.25);
        }
        .uk-price-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(0,82,204,0.32);
        }
      `}</style>

      <div
        className="mx-auto w-full max-w-[1200px] px-6 sm:px-8"
        style={{
          paddingTop: "clamp(64px, 10vw, 120px)",
          paddingBottom: "clamp(64px, 10vw, 120px)",
        }}
      >
        {/* Heading block */}
        <div className="flex flex-col items-center text-center">
          <p
            style={{
              color: "#B23E13",
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            UK costs
          </p>

          <h2
            className="font-clash mt-5"
            style={{
              color: "#0A0F1C",
              fontWeight: 700,
              fontSize: "clamp(24px, 3.5vw, 44px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 960,
            }}
          >
            What Do UK Digital Agency Projects Cost, and How Does FactoryJet Price?
          </h2>

          <span
            aria-hidden="true"
            className="mt-6 block"
            style={{ width: 48, height: 2, backgroundColor: "#FF6B35" }}
          />

          <p
            className="mt-8"
            style={{
              color: "#374151",
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(15px, 1.1vw, 17px)",
              lineHeight: 1.8,
              maxWidth: 760,
            }}
          >
            Whito, a UK price guide, listed £3,000 to £6,000 for most business
            websites and £5,000 to £20,000 or more for an online store, and
            Gorilla Marketing listed £500 to £5,000 a month for SEO (all read
            30 November 2026). These are market ranges, not our prices.
            FactoryJet quotes a fixed price in writing after a short scoping
            call, and shows a working demo before you sign. The table shows
            what each service includes and what moves the price.
          </p>
        </div>

        {/* Premium table */}
        <div className="relative mt-14">
          <div className="fj-price-scroll relative">
            <div
              className="relative overflow-hidden"
              style={{
                minWidth: 980,
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: 16,
                boxShadow: "0 4px 12px rgba(15,23,42,0.06)",
              }}
            >
              {/* Header row */}
              <div
                className="grid grid-cols-[1.2fr_1.5fr_1.3fr_1.5fr]"
                style={{
                  backgroundColor: "#0A0F1C",
                  color: "#FFFFFF",
                }}
              >
                {["Service", "What's Included", "What Shapes the Scope", "UK Market Range"].map(
                  (h, i) => (
                    <div
                      key={h}
                      className="px-6 py-5"
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontWeight: 600,
                        fontSize: 12.5,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: i === 0 ? "#FFFFFF" : "rgba(255,255,255,0.78)",
                        borderLeft:
                          i === 0 ? "none" : "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {h}
                    </div>
                  )
                )}
              </div>

              {/* Body rows */}
              {ROWS.map((row, idx) => {
                const zebra = idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC";
                return (
                  <div
                    key={row.service}
                    data-pricing-row
                    className="grid grid-cols-[1.2fr_1.5fr_1.3fr_1.5fr] items-center"
                    style={{
                      backgroundColor: zebra,
                      borderTop: "1px solid #E2E8F0",
                    }}
                  >
                    {/* Service, highlighted column */}
                    <div
                      className="px-6 py-6"
                      style={{
                        color: "#0A0F1C",
                        fontFamily: "var(--font-sans)",
                        fontWeight: 700,
                        fontSize: 15.5,
                        lineHeight: 1.4,
                        backgroundColor: "rgba(0,82,204,0.04)",
                        borderLeft: "3px solid #F05A28",
                      }}
                    >
                      {row.service}
                    </div>
                    {/* What's included */}
                    <div
                      className="px-6 py-6"
                      style={{
                        color: "#374151",
                        fontFamily: "var(--font-sans)",
                        fontSize: 15,
                        lineHeight: 1.5,
                        borderLeft: "1px solid #E2E8F0",
                      }}
                    >
                      {row.included}
                    </div>
                    {/* Scope drivers */}
                    <div
                      className="px-6 py-6"
                      style={{
                        color: "#6b7280",
                        fontFamily: "var(--font-sans)",
                        fontSize: 15,
                        lineHeight: 1.5,
                        borderLeft: "1px solid #E2E8F0",
                      }}
                    >
                      {row.drivers}
                    </div>
                    {/* UK market range (third-party source, not our price) */}
                    <div
                      className="px-6 py-6"
                      style={{
                        color: "#0A0F1C",
                        fontFamily: "var(--font-sans)",
                        fontSize: 15,
                        lineHeight: 1.5,
                        borderLeft: "1px solid #E2E8F0",
                      }}
                    >
                      {row.market}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div aria-hidden="true" className="fj-price-fade" />
        </div>

        {/* Sources for the market range column */}
        <p
          className="mx-auto mt-6"
          style={{
            color: "#6b7280",
            fontFamily: "var(--font-sans)",
            fontSize: 13.5,
            lineHeight: 1.7,
            maxWidth: 960,
          }}
        >
          Market ranges read on 30 November 2026 from{" "}
          <a href="https://whito.co.uk/research/website-design-costs-uk/" target="_blank" rel="noopener noreferrer nofollow" style={{ color: "#B23E13", textDecoration: "underline" }}>Whito</a>,{" "}
          <a href="https://fulminous.co.uk/ai-agent-development-cost-uk" target="_blank" rel="noopener noreferrer nofollow" style={{ color: "#B23E13", textDecoration: "underline" }}>Fulminous</a>,{" "}
          <a href="https://blog.gorilla.marketing/how-much-does-seo-cost/" target="_blank" rel="noopener noreferrer nofollow" style={{ color: "#B23E13", textDecoration: "underline" }}>Gorilla Marketing</a> and{" "}
          <a href="https://localiq.co.uk/blog/how-much-does-seo-cost-in-the-uk" target="_blank" rel="noopener noreferrer nofollow" style={{ color: "#B23E13", textDecoration: "underline" }}>LOCALiQ</a>.
          They are not FactoryJet prices. For the detail, read our guides to{" "}
          <a href="/blog/uk-web-design-agency-pricing-2026-smb-guide" style={{ color: "#B23E13", textDecoration: "underline" }}>UK web design pricing</a>,{" "}
          <a href="/blog/ecommerce-website-cost-uk-2026" style={{ color: "#B23E13", textDecoration: "underline" }}>the costs of an ecommerce website</a>,{" "}
          <a href="/blog/ai-cost-uk-2026" style={{ color: "#B23E13", textDecoration: "underline" }}>AI costs in the UK</a> and{" "}
          <a href="/blog/seo-cost-uk-2026" style={{ color: "#B23E13", textDecoration: "underline" }}>SEO cost in the UK</a>.
        </p>

        {/* Tax / assurance paragraph */}
        <div className="mx-auto mt-12 text-center" style={{ maxWidth: 820 }}>
          <p
            style={{
              color: "#374151",
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(14px, 1vw, 16px)",
              lineHeight: 1.8,
            }}
          >
            Quotes include VAT where applicable. Web design, e-commerce
            development, AI agents, and digital marketing services are all
            legitimate business expenses that can be deducted from your UK
            taxable profits, reducing the effective cost by 19% to 25% depending
            on whether you pay corporation tax (limited company) or income tax
            (sole trader). Every engagement starts with a free digital audit
            and a custom written proposal. No obligation. No high-pressure sales.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <UkAuditButton
            trackName="get_your_free_digital_audit"
            location="pricing"
            className="uk-price-cta inline-flex items-center justify-center"
            style={{
              backgroundColor: "#B23E13",
              color: "#FFFFFF",
              padding: "16px 28px",
              borderRadius: 8,
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              fontSize: 15,
              letterSpacing: "0.01em",
              transition: "transform 0.2s ease-out, box-shadow 0.2s ease-out",
              border: "none",
              cursor: "pointer",
              minHeight: 48,
            }}
          >
            Get Your Free Digital Audit
          </UkAuditButton>
        </div>
      </div>
    </section>
  );
}
