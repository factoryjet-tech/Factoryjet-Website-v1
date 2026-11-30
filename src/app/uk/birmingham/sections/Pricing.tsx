import UkAuditButton from "@/app/uk/sections/UkAuditButton";

type Row = {
  service: string;
  included: string;
};

const ROWS: Row[] = [
  {
    service: "Business website (5 pages)",
    included: "Custom design, build, on-page SEO, launch & training",
  },
  {
    service: "Business website (10+ pages)",
    included: "Everything above plus deeper content and integrations",
  },
  {
    service: "E-commerce (Shopify starter)",
    included: "Store build, payments, shipping, product config, SEO",
  },
  {
    service: "Shopify Plus / headless commerce",
    included: "Advanced store, headless frontend, custom checkout",
  },
  {
    service: "B2B ecommerce portal",
    included: "Account pricing, quote flows, bulk ordering, integrations",
  },
  {
    service: "AI agent (single workflow)",
    included: "Scoping, build, tool integration, testing, handover docs",
  },
  {
    service: "Multi-agent AI system",
    included: "Orchestrated agents, multiple integrations, monitoring",
  },
  {
    service: "SEO (monthly retainer)",
    included: "Technical SEO, content, authority building, reporting",
  },
  {
    service: "AI SEO / GEO (monthly)",
    included: "Answer-first content, schema, per-engine citation tracking",
  },
  {
    service: "WordPress / Framer build",
    included: "Design, build, on-page SEO, launch & training",
  },
];

export default function Pricing() {
  // 2026-09-26 (perf): the GSAP row stagger-in on scroll was removed; this
  // section is a server component. Hover states are CSS (see the <style> below)
  // and the quote button is the shared UkAuditButton island.

  return (
    <section
      id="pricing"
      aria-label="Birmingham pricing"
      className="relative w-full"
      style={{ backgroundColor: "#F8FAFC", maxWidth: "100vw" }}
    >
      <style>{`
        /* Hover states, same values the buttons used to set from JS. */
        .bham-price-cta {
          box-shadow: 0 4px 12px rgba(0,82,204,0.25);
        }
        .bham-price-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(0,82,204,0.32);
        }
        .bham-price-wa {
          border: 1px solid #E2E8F0;
        }
        .bham-price-wa:hover {
          border-color: #F05A28;
          transform: translateY(-1px);
        }
        @media (max-width: 767px) {
          .bham-price-scroll {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scroll-snap-type: x proximity;
          }
          .bham-price-fade {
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
          .bham-price-fade { display: none; }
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
            How we quote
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
            What each service includes, and how it is priced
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
            We do not publish our own prices, because a number posted here would be
            wrong for almost everyone reading it. What a Birmingham project
            costs depends on how much repair the site needs, and nobody can
            know that before looking. What we can tell you is the shape:
            one-off work such as an audit is a fixed price, repair work is
            quoted as fixed-price milestones, and anything ongoing runs as a
            monthly retainer. Here is what sits inside each service. Your own
            written quote follows the free review, at no charge and with no
            commitment.
          </p>
        </div>

        {/* Premium table */}
        <div className="relative mt-14">
          <div className="bham-price-scroll relative">
            <div
              className="relative overflow-hidden"
              style={{
                minWidth: 760,
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: 16,
                boxShadow: "0 4px 12px rgba(15,23,42,0.06)",
              }}
            >
              {/* Header row */}
              <div
                className="grid grid-cols-[1fr_1.6fr]"
                style={{
                  backgroundColor: "#0A0F1C",
                  color: "#FFFFFF",
                }}
              >
                {["Service", "What's Included"].map((h, i) => (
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
                ))}
              </div>

              {/* Body rows */}
              {ROWS.map((row, idx) => {
                const zebra = idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC";
                return (
                  <div
                    key={row.service}
                    data-pricing-row
                    className="grid grid-cols-[1fr_1.6fr] items-center"
                    style={{
                      backgroundColor: zebra,
                      borderTop: "1px solid #E2E8F0",
                    }}
                  >
                    {/* Service, highlighted column (Jet Green) */}
                    <div
                      className="px-6 py-6"
                      style={{
                        color: "#0A0F1C",
                        fontFamily: "var(--font-sans)",
                        fontWeight: 700,
                        fontSize: 15.5,
                        lineHeight: 1.4,
                        backgroundColor: "rgba(16,185,129,0.04)",
                        borderLeft: "3px solid #10B981",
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
                  </div>
                );
              })}
            </div>
          </div>
          <div aria-hidden="true" className="bham-price-fade" />
        </div>

        {/* Disclaimer */}
        <div className="mx-auto mt-8 text-center" style={{ maxWidth: 820 }}>
          <p
            style={{
              color: "#6b7280",
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(13px, 0.9vw, 14px)",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            Every engagement is scoped to your project and quoted in writing
            before work starts. We reply within one business day. No commitment.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <UkAuditButton
            trackName="get_a_free_birmingham_quote"
            location="pricing"
            className="bham-price-cta inline-flex items-center justify-center"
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
            Get a Free Birmingham Quote
          </UkAuditButton>
        </div>
      </div>
    </section>
  );
}
