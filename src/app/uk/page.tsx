import type { Metadata } from "next";

import Hero from "./sections/Hero";
import AnswerFirst from "./sections/AnswerFirst";
import DigitalLandscape from "./sections/DigitalLandscape";
import Services from "./sections/Services";
import Cities from "./sections/Cities";
import Deliverables from "./sections/Deliverables";
import Guides from "./sections/Guides";
import TechStack from "./sections/TechStack";
import Pricing from "./sections/Pricing";
import FAQ from "./sections/FAQ";
import FinalCTA from "./sections/FinalCTA";
import Footer from "./sections/Footer";
import AuthorCard from '@/components/v2/AuthorCard';
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import MidPageCTA from '@/components/v2/MidPageCTA';

import { ukMetadata } from "./metadata";
import { ukSchemas, UK_CRUMBS } from "./schema";

// Last date the content of /uk actually changed. Matches the `UPDATED` const
// convention used by the UK hub pages (see src/app/uk/ai-agents/page.tsx).
const UPDATED = "2026-11-30";

// 2026-11-30 (Wave 2): new title and description from the UK copy audit. The
// hub targets "digital agency uk" plus the brand; "ecommerce agency uk" belongs
// to /uk/ecommerce-development, so "Ecommerce" left the title. Set here so the
// shared ./metadata.ts (alternates, robots, OG image) stays untouched.
const UK_TITLE = "UK Digital Agency: Web, Shopify, AI Agents | FactoryJet";
const UK_DESCRIPTION =
  "FactoryJet builds websites, Shopify stores and AI agents for UK firms, and gets them found in Google and AI answers. Fixed price per scope, demo before you sign. Free audit.";

export function generateMetadata(): Metadata {
  return {
    ...ukMetadata,
    title: UK_TITLE,
    description: UK_DESCRIPTION,
    openGraph: { ...ukMetadata.openGraph, title: UK_TITLE, description: UK_DESCRIPTION },
    twitter: { ...ukMetadata.twitter, title: UK_TITLE, description: UK_DESCRIPTION },
  };
}

export default function UKPage() {
  return (
    <div className="uk-page-root">
      {/* Skip-to-content, keyboard accessibility */}
      <a href="#main-content" className="uk-skip-link">
        Skip to main content
      </a>

      {/* LCP image preload, homepage hero only (moved out of the shared UK layout) */}
      <link rel="preload" as="image" type="image/webp" href="/images/uk/hero-uk.webp" fetchPriority="high" />
      {/* JetBrains Mono for the TechStack ticker is self-hosted via next/font
          inside ./sections/TechStack.tsx. Do NOT re-add a fonts.googleapis.com
          <link> here: in <body> above the hero it blocks the hero (LCP) paint. */}

      {/* JSON-LD: Organization, Service ×4, FAQPage, BreadcrumbList */}
      {ukSchemas.map((s) => (
        <script
          key={s.id}
          id={s.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s.data) }}
        />
      ))}

      {/* JSON-LD: WebPage + Speakable */}
      <script
        id="ld-webpage-speakable"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://factoryjet.com/uk#webpage",
            inLanguage: "en-GB",
            // 2026-08-03: /uk shipped without dateModified, one of the 293 URLs
            // the rendered audit flagged. Honest date: the footer city list and
            // the /uk/ecommerce service-schema URL both changed on this date.
            // Bump this only when the page actually changes; a build-date stamp
            // on unchanged content is a freshness lie, not a fix.
            dateModified: UPDATED,
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", "h2:first-of-type"],
            },
            url: "https://factoryjet.com/uk",
          }),
        }}
      />

      <main id="main-content" className="min-h-screen bg-white">
        {/* Visible trail. Same UK_CRUMBS array drives the BreadcrumbList JSON-LD
            above, so the two cannot drift. Wrapped in the cream band so it reads
            as part of the hero rather than a white strip above it. */}
        <div className="bg-fj-cream pb-1">
          <Breadcrumbs items={UK_CRUMBS} />
        </div>

        <Hero />
        <AnswerFirst />
        <DigitalLandscape />
        <Services />
        <Cities />
        <Deliverables />

        {/* 2026-10-29: UK guides grouped by job, so the indexed hub links the
            UK posts and the UK service pages Google has not crawled yet. */}
        <Guides />

        {/* Mid-page CTA, roughly halfway down. Before this the page had a hero
            CTA and a closing CTA and nothing in between. */}
        <MidPageCTA
          headline={'Want to know where your UK site stands right now?'}
          sub={'Send us the URL and we will run a free audit: technical issues, Google visibility, and whether ChatGPT and Perplexity can see you at all. You get the findings whether or not you hire us.'}
          label={'Get a free UK digital audit'}
          note={'Bhavesh replies within one business day.'}
        />

        <TechStack />
        <Pricing />

        {/* 2026-11-30: web design blueprint (7-day sprint protocol) and the
            value calculator (£ revenue projections) removed: modelled
            revenue printed as an outcome, and the 7-day claim had no scope. */}

        <FAQ />

        {/* 2026-11-01: CityLinksUK removed here. It repeated the Cities and
            Services sections; all 21 UK city roots are in the footer. */}

        <section className="sec-lg" style={{ backgroundColor: "#F6F6F9", padding: "48px 0", borderTop: "1px solid #E6E6EC" }}>
          <div className="wrap" style={{ maxWidth: 1120, margin: "0 auto", padding: "0 16px" }}>
            <AuthorCard />
          </div>
        </section>
        <FinalCTA />
        <Footer />
      </main>
    </div>
  );
}
