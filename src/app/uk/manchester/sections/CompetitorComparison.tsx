import { Check } from "lucide-react";

// 2026-11-30: the "Typical Manchester Agency" column, the named competitor
// cards and the Lighthouse and SEO score rows that promised fixed scores were removed. They
// made claims about named firms and promises we cannot evidence.
const TABLE_ROWS = [
  {
    feature: "Technology",
    factoryjet: "Next.js 15 + React, or your existing WordPress, Shopify or Webflow site",
  },
  {
    feature: "Page speed",
    factoryjet: "Tested against Google's Core Web Vitals pass marks on a real mobile connection, results sent to you",
  },
  {
    feature: "AI Search Visibility",
    factoryjet: "Full schema stack (GEO/AEO)",
  },
  {
    feature: "Mobile Experience",
    factoryjet: "Designed for phones first",
  },
  {
    feature: "Delivery Timeline",
    factoryjet: "Most builds go live in 2 to 4 weeks; your quote states the date",
  },
  {
    feature: "Web Design Cost",
    factoryjet: "Fixed price, quoted upfront",
  },
  {
    feature: "Post-Launch Support",
    factoryjet: "Included 90 days",
  },
];

export default function CompetitorComparison() {
  // 2026-09-26 (perf): the GSAP scroll entrance (fade/slide-in) was removed; this
  // section is a server component and paints in its final state.

  return (
    <section
      id="competitor-comparison"
      style={{ background: "#FFFFFF", padding: "128px 0" }}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: "1400px" }}>

        {/* ── Header ───────────────────────────────────────────────────── */}
        <div>
          <p
            className="font-semibold uppercase"
            style={{ color: "#B23E13", fontSize: "13px", letterSpacing: "0.15em", marginBottom: "16px" }}
          >
            What You Get
          </p>

          <h2
            className="font-clash"
            style={{
              fontWeight: 800,
              letterSpacing: "-0.03em",
              fontSize: "clamp(2rem, 1.7rem + 1.3vw, 3rem)",
              lineHeight: 1.15,
              color: "#0a0f1c",
              maxWidth: "750px",
              marginBottom: "12px",
            }}
          >
            What you can check before you hire FactoryJet in Manchester
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: "#374151",
              maxWidth: "65ch",
              marginBottom: "48px",
              lineHeight: 1.7,
            }}
          >
            Whichever Manchester agency you speak to, ask each one the same
            questions. Here are our answers on the things a buyer can actually
            check.
          </p>
        </div>

        {/* ── Comparison table ─────────────────────────────────────────── */}
        <div className="overflow-x-auto rounded-xl" style={{ border: "1px solid #E5E7EB" }}>
          <table className="w-full" style={{ borderCollapse: "collapse", minWidth: "480px" }}>

            {/* Sticky header */}
            <thead>
              <tr style={{ position: "sticky", top: "72px", zIndex: 10 }}>
                {/* Feature col */}
                <th
                  className="text-left uppercase"
                  style={{
                    background: "#F8FAFC",
                    padding: "16px 24px",
                    fontSize: "12px",
                    letterSpacing: "0.1em",
                    color: "#4B5563",
                    fontWeight: 600,
                    width: "40%",
                    borderBottom: "1px solid #E5E7EB",
                  }}
                >
                  Feature
                </th>
                {/* FactoryJet col */}
                <th
                  className="text-left uppercase"
                  style={{
                    background: "#B23E13",
                    padding: "16px 24px",
                    fontSize: "13px",
                    letterSpacing: "0.08em",
                    color: "white",
                    fontWeight: 700,
                    width: "60%",
                    borderBottom: "1px solid #0047b3",
                  }}
                >
                  FactoryJet
                </th>
              </tr>
            </thead>

            {/* Data rows */}
            <tbody>
              {TABLE_ROWS.map(({ feature, factoryjet }, i) => (
                <tr
                  key={feature}
                  style={{ background: i % 2 === 0 ? "white" : "#FAFBFC" }}
                >
                  {/* Feature */}
                  <td
                    style={{
                      padding: "16px 24px",
                      fontSize: "14px",
                      color: "#374151",
                      fontWeight: 500,
                      borderBottom: "1px solid #F3F4F6",
                    }}
                  >
                    {feature}
                  </td>
                  {/* FactoryJet value */}
                  <td
                    style={{
                      padding: "16px 24px",
                      borderBottom: "1px solid #dbeafe",
                      background: i % 2 === 0 ? "#F5F8FF" : "#EEF4FF",
                    }}
                  >
                    <span className="flex items-center gap-2">
                      <Check
                        size={15}
                        style={{ color: "#10B981", flexShrink: 0 }}
                        aria-hidden="true"
                      />
                      <span
                        style={{ fontSize: "14px", color: "#B23E13", fontWeight: 600 }}
                      >
                        {factoryjet}
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* ── "Why the price difference?" callout ──────────────────────── */}
        <div
          className="rounded-xl"
          style={{
            background: "#F0F4FF",
            padding: "32px",
            marginTop: "32px",
          }}
        >
          <h3
            className="font-clash"
            style={{ fontWeight: 800, letterSpacing: "-0.03em", fontSize: "22px", color: "#0a0f1c", marginBottom: "12px" }}
          >
            Why we can work this way
          </h3>
          <p
            style={{
              fontSize: "16px",
              color: "#374151",
              maxWidth: "65ch",
              lineHeight: 1.7,
            }}
          >
            We run a small senior team and no account-handler layer, so the
            person who scopes your build is the person who writes the code. Scope
            is fixed at milestones rather than billed by the day, you talk to
            engineers directly during UK business hours, and the finished codebase
            is pushed to your own GitHub at handover.
          </p>
        </div>

      </div>
    </section>
  );
}
