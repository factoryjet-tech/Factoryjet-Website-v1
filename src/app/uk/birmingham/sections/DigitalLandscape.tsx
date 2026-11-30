// 2026-11-30 (UK Wave 0): removed four stat tiles (£31.9bn GDP, 60,000+ businesses,
// 2.6M+ population, £2.9bn+ regeneration) and an unattributed "youngest population"
// quote. None had a source in this page's citation list. Add a figure back only with a
// fetched, dated source in pageData.ts CITATIONS.

export default function DigitalLandscape() {
  return (
    <section
      id="digital-landscape"
      aria-label="The Birmingham digital opportunity"
      className="relative w-full"
      style={{ backgroundColor: "#FFFFFF", maxWidth: "100vw" }}
    >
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
            The Birmingham Opportunity
          </p>

          <h2
            className="font-clash mt-5"
            style={{
              color: "#0A0F1C",
              fontWeight: 700,
              fontSize: "clamp(24px, 3.5vw, 44px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 900,
            }}
          >
            Birmingham has several economies, and each one searches differently
          </h2>

          <span
            aria-hidden="true"
            className="mt-6 block"
            style={{ width: 48, height: 2, backgroundColor: "#FF6B35" }}
          />
        </div>

        {/* Editorial two-column */}
        <div className="mt-16">
          {/* Prose */}
          <div>
            <div
              className="space-y-6"
              style={{
                maxWidth: 720,
                color: "#374151",
                fontFamily: "var(--font-sans)",
                fontWeight: 400,
                fontSize: "clamp(15px, 1.1vw, 17px)",
                lineHeight: 1.8,
              }}
            >
              <p>
                Birmingham does not have one economy, it has several sitting on
                top of each other. Independent makers in the Jewellery Quarter.
                Banking and professional services around Colmore Row and
                Brindleyplace. Engineering and logistics out through Erdington,
                Tyseley and the Black Country. Studios and food businesses in
                Digbeth. They search differently, and a page written for one of
                them will not work for the others.
              </p>
              <p>
                The city is also still being rebuilt around itself. Paradise at
                Chamberlain Square, the Smithfield masterplan and the Curzon
                Street terminus keep moving where people work and how they
                travel, which over time moves the map results too. The
                Office for National Statistics publishes regional business counts
                for the West Midlands, and reported the UK total of
                VAT and PAYE registered businesses rising by 0.4% over the year.
              </p>
              <p>
                What that means for your website is simple enough. Buyers arrive
                already informed, usually having looked at two or three other
                firms first. Whatever your site says is your proposal, written
                before you ever get in the room.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
