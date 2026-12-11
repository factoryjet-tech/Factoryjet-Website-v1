/**
 * Hreflang mapping for FactoryJet pages.
 *
 * Rules enforced:
 *   - Absolute URLs only.
 *   - Where x-default is supplied, choose a fallback appropriate to the topic.
 *   - Only pair true equivalents. Never point a topic page at a country homepage
 *     (/uae, /uk): those homepages belong to the homepage cluster and cannot return
 *     the tag, so the pair is non-reciprocal and ignored (Ahrefs flagged 7 pages on
 *     2026-11-25 for exactly this). Omit en-AE / en-GB until a dedicated country page
 *     exists for that topic. Dedicated UAE pages are handled as follows; the first shipped 2026-08-01:
 *     ecommerce-development now has a dedicated /uae/ecommerce-development page,
 *     so en-AE for that topic points there instead (see
 *     ecommerceDevelopmentAlternatesUAE below). Repeat this pattern: a new
 *     single-country UAE alternates object, NOT joining the US-owned
 *     `ecommerceAlternates`, as more dedicated UAE service pages ship.
 *   - Pages that exist in only one country omit all other locale keys;
 *     India-only web-design city pages and the India SEO hub/cities intentionally
 *     have no x-default. They target en-IN without selecting a global fallback.
 *
 * Consume via Next.js Metadata API:
 *     import { homeAlternates } from '@/data/hreflangMap'
 *     alternates: { canonical: '...', languages: homeAlternates }
 */

// ===========================================================================
// COUNTRY-LEVEL LANDING PAGES
// ===========================================================================

/** Home-page cluster: / (US) ↔ /uae ↔ /uk ↔ /au.
 *  No en-IN (2026-10-31): it pointed at "/", the US homepage, so the set claimed
 *  two regions for one URL. India has no root page; Indian searchers fall back to
 *  x-default ("/"), which is where en-IN sent them anyway. /uk dropped the same
 *  entry on 2026-08-25, so the cluster was also no longer reciprocal. */
export const homeAlternates = {
  'en-US': 'https://factoryjet.com',
  'en-AE': 'https://factoryjet.com/uae',
  'en-GB': 'https://factoryjet.com/uk',
  'en-AU': 'https://factoryjet.com/au',
  'en-CA': 'https://factoryjet.com/ca',
  'x-default': 'https://factoryjet.com',
} as const

/** US market hub page (/us) — US-only, no India/UAE equivalent */
/**
 * /us homepage. Bilingual cluster mirrors India / homepage's emission so
 * Google sees consistent reciprocal hreflang. Fixed 2026-05-25 in PR #2 —
 * previously emitted only en-US + x-default, leaving the en-IN reciprocal
 * to /us asymmetric vs India's en-US → /us back-pointer.
 */
export const usHubAlternates = {
  'en-US': 'https://factoryjet.com',
  'en-AE': 'https://factoryjet.com/uae',
  'en-GB': 'https://factoryjet.com/uk',
  'en-AU': 'https://factoryjet.com/au',
  'en-CA': 'https://factoryjet.com/ca',
  'x-default': 'https://factoryjet.com',
} as const

/**
 * /au homepage (AU market hub). Full cluster so Google sees consistent
 * reciprocal hreflang — en-AU added to homeAlternates / usHubAlternates /
 * /uk metadata.ts in the same change (PR #2 lesson: never emit asymmetric
 * hreflang). Added 2026-06-11 with the AU market launch.
 */
export const auHubAlternates = {
  'en-US': 'https://factoryjet.com',
  'en-AE': 'https://factoryjet.com/uae',
  'en-GB': 'https://factoryjet.com/uk',
  'en-AU': 'https://factoryjet.com/au',
  'en-CA': 'https://factoryjet.com/ca',
  'x-default': 'https://factoryjet.com',
} as const

/**
 * /ca (Canada market hub). Added 2026-12-06 with the Canada launch
 * (pipeline/research/CA-MARKET-RESEARCH-2026-12-06.md). Same members as
 * homeAlternates; en-CA was added to homeAlternates, usHubAlternates,
 * auHubAlternates and /uk metadata.ts in the same change so every member returns it.
 */
export const caHubAlternates = {
  'en-US': 'https://factoryjet.com',
  'en-AE': 'https://factoryjet.com/uae',
  'en-GB': 'https://factoryjet.com/uk',
  'en-AU': 'https://factoryjet.com/au',
  'en-CA': 'https://factoryjet.com/ca',
  'x-default': 'https://factoryjet.com',
} as const

// ===========================================================================
// SERVICE PAGES (IN + US variants exist; UAE points to /uae landing)
// ===========================================================================

/** Full 3-locale cluster for /services/web-design ↔ /us/services/web-design */
export const webDesignAlternates = {
  'en-IN': 'https://factoryjet.com/web-design',
  'en-US': 'https://factoryjet.com/services/web-design',
  // en-AE removed 2026-11-26: /uae is a homepage and never returned the tag.
  // en-GB → the dedicated /uk/web-design page, not the /uk country landing.
  // Corrected 2026-08-04: a dedicated UK web-design page exists, but this map
  // still pointed en-GB at /uk while /uk/web-design emitted no languages at all,
  // so the cluster was asymmetric in both directions. Same pattern as the UAE
  // ecommerce-development exception above: when a dedicated country page ships,
  // repoint that locale at it AND make the new page emit this same object back.
  'en-GB': 'https://factoryjet.com/uk/web-design',
  // x-default → US hub (not the India hub) so NA/generic searchers land on the US
  // web-design page, not the India one. Matches the aiSeoAlternates fix. (geo-seg 2026-07-06)
  'x-default': 'https://factoryjet.com/services/web-design',
} as const

/**
 * Ecommerce development service hub — US-owned.
 *
 * US owns /services/ecommerce-development (US is the primary domain). Previously
 * this emitted BOTH en-IN and en-US pointing at the SAME URL — a self-referential
 * duplicate that told Google two locales share one page, which is invalid and let
 * India intent bleed onto the US hub. Fixed 2026-07-05: en-US + x-default only,
 * per the single-country page rule.
 *
 * NOTE: India ecommerce has no dedicated hub page yet. When the India ecommerce
 * hub is built (its own URL, e.g. /ecommerce-development), convert this back to a
 * bilingual cluster: add 'en-IN' → the new India URL and repoint x-default to it.
 * The India ecommerce *city* pages (ecommerceCityAlternatesIN) are unaffected.
 */
/**
 * 2026-08-04: was `en-US` + `x-default`. Changed to `en` + `x-default`.
 *
 * Why: this URL is not a US page. It sits in BOTH sitemap-us and sitemap-india, it is the canonical
 * parent of the 13 India ecommerce city pages, and it links the 13 US city pages. One URL genuinely
 * serves India, the US, the UK and the UAE. Declaring `en-US` told Google the page was for United
 * States users only, which is the structural reason its copy had drifted US-exclusive.
 *
 * `en` is language-targeted with no country restriction, which is what a single English page serving
 * several English-speaking markets should declare. No new URL is invented and no duplicate content is
 * created, so this is the lowest-risk correction available.
 *
 * If a dedicated India ecommerce hub is ever built at its own URL, convert this back to a bilingual
 * cluster: `en-IN` -> the new India URL, `en-US` -> this one, and repoint x-default.
 */
export const ecommerceAlternates = {
  'en': 'https://factoryjet.com/services/ecommerce-development',
  'x-default': 'https://factoryjet.com/services/ecommerce-development',
} as const

/**
 * Ecommerce development service page, UAE-only.
 * UAE: /uae/ecommerce-development
 *
 * Added 2026-08-01 (first dedicated UAE service page, see the file-level note
 * above). Deliberately a SEPARATE object rather than joining `ecommerceAlternates`
 * above: that object is US-owned and consumed by /services/ecommerce-development,
 * so folding UAE in there would silently change that page's emitted hreflang tags.
 * Per the single-country page rule: en-AE + x-default only, since there is no
 * India or US page at this exact URL pattern.
 */
export const ecommerceDevelopmentAlternatesUAE = {
  'en-AE': 'https://factoryjet.com/uae/ecommerce-development',
  'x-default': 'https://factoryjet.com/uae/ecommerce-development',
} as const

// ===========================================================================
// GENERAL PAGES (IN + US variants exist)
// ===========================================================================

/** Pricing pages: /pricing ↔ /us/pricing */
export const pricingAlternates = {
  'en-IN': 'https://factoryjet.com/pricing',
  'en-US': 'https://factoryjet.com/pricing',
  // No UAE or UK pricing page exists; en-AE/en-GB pointed at country homepages (removed 2026-11-26).
  'x-default': 'https://factoryjet.com/pricing',
} as const

/** About pages: /about ↔ /us/about */
export const aboutAlternates = {
  'en-IN': 'https://factoryjet.com/about',
  'en-US': 'https://factoryjet.com/about',
  // No UAE or UK about page exists; en-AE/en-GB pointed at country homepages (removed 2026-11-26).
  'x-default': 'https://factoryjet.com/about',
} as const

// ===========================================================================
// SINGLE-COUNTRY PAGES (no alternates in other countries)
// ===========================================================================

/** Contact page — GLOBAL/primary-domain page (renders the US header). Signalled
 *  as en-US so Google does not treat /contact as India-only. (geo-segmentation 2026-07-06) */
export const contactAlternates = {
  'en-US': 'https://factoryjet.com/contact',
  'x-default': 'https://factoryjet.com/contact',
} as const

/** FAQ page (US only) */
export const faqAlternates = {
  'en-US': 'https://factoryjet.com/faq',
  'x-default': 'https://factoryjet.com/faq',
} as const

/** Website Cost guide page (US only — no India equivalent) */
export const websiteCostAlternates = {
  'en-US': 'https://factoryjet.com/website-cost',
  'x-default': 'https://factoryjet.com/website-cost',
} as const

/** Small Business Website Design service page (US only — no India equivalent) */
export const smallBusinessWebDesignAlternates = {
  'en-US': 'https://factoryjet.com/services/small-business-website-design',
  'x-default': 'https://factoryjet.com/services/small-business-website-design',
} as const

/** Magento Development service page (US only — no India equivalent) */
export const magentoDevelopmentAlternates = {
  'en-US': 'https://factoryjet.com/services/magento-development',
  'x-default': 'https://factoryjet.com/services/magento-development',
} as const

/** WooCommerce Development service page (US only — no India equivalent) */
export const woocommerceDevelopmentAlternates = {
  'en-US': 'https://factoryjet.com/services/woocommerce-development',
  'x-default': 'https://factoryjet.com/services/woocommerce-development',
} as const

/** Ecommerce App Development service page (US only — no India equivalent) */
export const ecommerceAppDevelopmentAlternates = {
  'en-US': 'https://factoryjet.com/services/ecommerce-app-development',
  'x-default': 'https://factoryjet.com/services/ecommerce-app-development',
} as const

/**
 * seoServicesAlternatesUS removed 2026-09-23: /services/seo was retired with a
 * 301 to /services/ai-seo, which uses aiSeoAlternates below.
 */

/**
 * Local SEO service hub — US-only. The India local-seo page (/seo/local-seo)
 * targets a different market and intent, so it is intentionally NOT linked as a
 * locale alternate. en-US + x-default per the single-country page rule.
 * US: /us/services/local-seo. Added 2026-06-02.
 */
export const localSeoServicesAlternatesUS = {
  'en-US': 'https://factoryjet.com/services/local-seo',
  'x-default': 'https://factoryjet.com/services/local-seo',
} as const

/**
 * Ecommerce SEO service hub — US-only. en-US + x-default per the single-country
 * page rule. US: /us/services/ecommerce-seo. Added 2026-06-02.
 */
export const ecommerceSeoServicesAlternatesUS = {
  'en-US': 'https://factoryjet.com/services/ecommerce-seo',
  'x-default': 'https://factoryjet.com/services/ecommerce-seo',
} as const

/**
 * Small business SEO service hub — US-only. en-US + x-default per the single-country
 * page rule. US: /us/services/small-business-seo. Added 2026-06-03.
 */
export const smallBusinessSeoServicesAlternatesUS = {
  'en-US': 'https://factoryjet.com/services/small-business-seo',
  'x-default': 'https://factoryjet.com/services/small-business-seo',
} as const

/**
 * SEO audit & technical SEO service hub — US-only. en-US + x-default per the
 * single-country page rule. US: /us/services/seo-audit. Added 2026-06-03.
 */
export const seoAuditServicesAlternatesUS = {
  'en-US': 'https://factoryjet.com/services/seo-audit',
  'x-default': 'https://factoryjet.com/services/seo-audit',
} as const

/**
 * AI SEO / GEO / AEO service page — bilingual cluster.
 * US:    /services/ai-seo   (targets "AI SEO agency/services/company", US-qualified)
 * India: /ai-seo            (root path, matches India URL pattern for services)
 * UAE / UK: generic regional landings.
 * Added 2026-05-25 in PR #2 for the new Framework B+ AI SEO service.
 *
 * RETARGETED 2026-07-29: /ai-seo was previously GEO-scoped, i.e. its title and H1
 * led with "Generative Engine Optimization (GEO) Services in India" so it could not
 * collide with the US page on the "AI SEO" head term. That scoping cost it the term:
 * 90-day GSC showed /ai-seo earning 32 impressions and 0 clicks, ranking ~pos 36 for
 * its own GEO title, while India commercial queries ("ai seo company india" pos 5.0,
 * "ai seo agency in india" pos 5.8) landed on /blog/best-ai-seo-agencies-india instead.
 * The collision the scoping guarded against is already prevented by the country
 * pairing below: en-IN and en-US are exactly how two country-targeted pages share a
 * concept. So /ai-seo now leads with "AI SEO Company in India" and keeps GEO + AEO as
 * sections. Do NOT re-scope it back to GEO.
 *
 * x-default DEVIATION (2026-07-06): this page intentionally breaks the file-wide
 * "x-default → India" convention. The commercial head term "ai seo agency" is
 * US-intent and lives only in /services/ai-seo's title/H1, but x-default previously
 * pointed to the India GEO page (/ai-seo), so Google served the India-scoped page to
 * generic searchers — splitting authority and pinning the correct US page to ~pos 50.
 * x-default now points to the US page. Do NOT "restore" it to /ai-seo. Keep
 * en-IN → /ai-seo so India intent still resolves to the India page.
 */
// 2026-09-28: en-GB and en-AU now point at the real /uk/ai-seo and /au/ai-seo
// pages (previously en-GB -> /uk homepage, en-AE -> /uae homepage, while the UK and
// AU pages each declared themselves x-default). en-AE dropped: no UAE AI SEO page.
// The UK and AU pages use this same map so the cluster is reciprocal.
export const aiSeoAlternates = {
  'en-IN': 'https://factoryjet.com/ai-seo',
  'en-US': 'https://factoryjet.com/services/ai-seo',
  'en-GB': 'https://factoryjet.com/uk/ai-seo',
  'en-AU': 'https://factoryjet.com/au/ai-seo',
  'x-default': 'https://factoryjet.com/services/ai-seo',
} as const

/**
 * Digital Marketing hub, India-positioned (/digital-marketing). Single-country page, so
 * only en-IN + x-default (rule above). Until 2026-11-26 en-US/x-default pointed at
 * /services and en-AE/en-GB at /uae and /uk; none of those pages returned the tag, so
 * search engines ignored the pairs. US/CA humans are still steered by the edge
 * geo-redirect in functions/_middleware.js.
 */
export const digitalMarketingAlternates = {
  'en-IN': 'https://factoryjet.com/digital-marketing',
  'x-default': 'https://factoryjet.com/digital-marketing',
} as const

// ===========================================================================
// CITY-SPECIFIC SERVICE PAGES
// ===========================================================================

// ---------------------------------------------------------------------------
// India-only city pages  (no US / UAE equivalents exist)
// Keep these pages specific to en-IN (geo-segmentation decision, 2026-07-06).
// ---------------------------------------------------------------------------

export const webDesignCityAlternatesIN = {
  delhi: {
    'en-IN': 'https://factoryjet.com/web-design/delhi',
  },
  mumbai: {
    'en-IN': 'https://factoryjet.com/web-design/mumbai',
  },
  bangalore: {
    'en-IN': 'https://factoryjet.com/web-design/bangalore',
  },
  chennai: {
    'en-IN': 'https://factoryjet.com/web-design/chennai',
  },
  hyderabad: {
    'en-IN': 'https://factoryjet.com/web-design/hyderabad',
  },
  pune: {
    'en-IN': 'https://factoryjet.com/web-design/pune',
  },
  ahmedabad: {
    'en-IN': 'https://factoryjet.com/web-design/ahmedabad',
  },
  madurai: {
    'en-IN': 'https://factoryjet.com/web-design/madurai',
  },
  surat: {
    'en-IN': 'https://factoryjet.com/web-design/surat',
  },
  indore: {
    'en-IN': 'https://factoryjet.com/web-design/indore',
  },
  visakhapatnam: {
    'en-IN': 'https://factoryjet.com/web-design/visakhapatnam',
  },
  coimbatore: {
    'en-IN': 'https://factoryjet.com/web-design/coimbatore',
  },
  jaipur: {
    'en-IN': 'https://factoryjet.com/web-design/jaipur',
  },
  kochi: {
    'en-IN': 'https://factoryjet.com/web-design/kochi',
  },
  kolkata: {
    'en-IN': 'https://factoryjet.com/web-design/kolkata',
  },
  gurgaon: {
    'en-IN': 'https://factoryjet.com/web-design/gurgaon',
  },
  vadodara: {
    'en-IN': 'https://factoryjet.com/web-design/vadodara',
  },
  bhubaneswar: {
    'en-IN': 'https://factoryjet.com/web-design/bhubaneswar',
  },
  thiruvananthapuram: {
    'en-IN': 'https://factoryjet.com/web-design/thiruvananthapuram',
  },
  rajkot: {
    'en-IN': 'https://factoryjet.com/web-design/rajkot',
  },
} as const

// ---------------------------------------------------------------------------
// US-only city pages  (no India / UAE equivalents exist)
// Per CITY PAGE RULE: only en-US + x-default.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// US priority city pages — /us/{city}/web-design route pattern
// (no India / UAE equivalents exist)
// Per CITY PAGE RULE: only en-US + x-default.
// ---------------------------------------------------------------------------

export const webDesignPriorityCityAlternatesUS = {
  austin: {
    'en-US': 'https://factoryjet.com/austin/web-design',
    'x-default': 'https://factoryjet.com/austin/web-design',
  },
  charlotte: {
    'en-US': 'https://factoryjet.com/charlotte/web-design',
    'x-default': 'https://factoryjet.com/charlotte/web-design',
  },
  denver: {
    'en-US': 'https://factoryjet.com/denver/web-design',
    'x-default': 'https://factoryjet.com/denver/web-design',
  },
  miami: {
    'en-US': 'https://factoryjet.com/miami/web-design',
    'x-default': 'https://factoryjet.com/miami/web-design',
  },
  nashville: {
    'en-US': 'https://factoryjet.com/nashville/web-design',
    'x-default': 'https://factoryjet.com/nashville/web-design',
  },
  portland: {
    'en-US': 'https://factoryjet.com/portland/web-design',
    'x-default': 'https://factoryjet.com/portland/web-design',
  },
  raleigh: {
    'en-US': 'https://factoryjet.com/raleigh/web-design',
    'x-default': 'https://factoryjet.com/raleigh/web-design',
  },
  tampa: {
    'en-US': 'https://factoryjet.com/tampa/web-design',
    'x-default': 'https://factoryjet.com/tampa/web-design',
  },
  'new-york': {
    'en-US': 'https://factoryjet.com/new-york/web-design',
    'x-default': 'https://factoryjet.com/new-york/web-design',
  },
  cleveland: {
    'en-US': 'https://factoryjet.com/cleveland/web-design',
    'x-default': 'https://factoryjet.com/cleveland/web-design',
  },
} as const

// ---------------------------------------------------------------------------
// US-only e-commerce city pages  (no India / UAE equivalents exist)
// Per CITY PAGE RULE: only en-US + x-default.
// ---------------------------------------------------------------------------

export const ecommerceCityAlternatesUS: Record<string, { 'en-US': string; 'x-default': string }> = {
  'austin': {
    'en-US': 'https://factoryjet.com/austin/ecommerce-development',
    'x-default': 'https://factoryjet.com/austin/ecommerce-development',
  },
  'boise': {
    'en-US': 'https://factoryjet.com/boise/ecommerce-development',
    'x-default': 'https://factoryjet.com/boise/ecommerce-development',
  },
  'charlotte': {
    'en-US': 'https://factoryjet.com/charlotte/ecommerce-development',
    'x-default': 'https://factoryjet.com/charlotte/ecommerce-development',
  },
  'denver': {
    'en-US': 'https://factoryjet.com/denver/ecommerce-development',
    'x-default': 'https://factoryjet.com/denver/ecommerce-development',
  },
  'lincoln': {
    'en-US': 'https://factoryjet.com/lincoln/ecommerce-development',
    'x-default': 'https://factoryjet.com/lincoln/ecommerce-development',
  },
  'nashville': {
    'en-US': 'https://factoryjet.com/nashville/ecommerce-development',
    'x-default': 'https://factoryjet.com/nashville/ecommerce-development',
  },
  'portland': {
    'en-US': 'https://factoryjet.com/portland/ecommerce-development',
    'x-default': 'https://factoryjet.com/portland/ecommerce-development',
  },
  'raleigh': {
    'en-US': 'https://factoryjet.com/raleigh/ecommerce-development',
    'x-default': 'https://factoryjet.com/raleigh/ecommerce-development',
  },
  'tampa': {
    'en-US': 'https://factoryjet.com/tampa/ecommerce-development',
    'x-default': 'https://factoryjet.com/tampa/ecommerce-development',
  },
}

// ===========================================================================
// US-ONLY GENERAL PAGES
// ===========================================================================

/** Portfolio (US only — no India/UAE equivalent) */
export const portfolioAlternatesUS = {
  'en-US': 'https://factoryjet.com/portfolio',
  'x-default': 'https://factoryjet.com/portfolio',
} as const

// ===========================================================================
// US-ONLY SERVICE PAGES
// Per CITY PAGE RULE: only en-US + x-default.
// ===========================================================================

export const usServiceAlternates = {
  'ai-agents': {
    'en-US': 'https://factoryjet.com/services/ai-agent-development',
    'x-default': 'https://factoryjet.com/services/ai-agent-development',
  },
  'ai-automation': {
    'en-US': 'https://factoryjet.com/services/ai-automation',
    'x-default': 'https://factoryjet.com/services/ai-automation',
  },
  'ecommerce-growth-agency': {
    'en-US': 'https://factoryjet.com/services/ecommerce-growth-agency',
    'x-default': 'https://factoryjet.com/services/ecommerce-growth-agency',
  },
  'amazon-agency': {
    'en-US': 'https://factoryjet.com/services/amazon-agency',
    'x-default': 'https://factoryjet.com/services/amazon-agency',
  },
  'tiktok-shop-agency': {
    'en-US': 'https://factoryjet.com/services/tiktok-shop-agency',
    'x-default': 'https://factoryjet.com/services/tiktok-shop-agency',
  },
  'walmart-marketplace-agency': {
    'en-US': 'https://factoryjet.com/services/walmart-marketplace-agency',
    'x-default': 'https://factoryjet.com/services/walmart-marketplace-agency',
  },
  'law-firm-website-design': {
    'en-US': 'https://factoryjet.com/services/law-firm-website-design',
    'x-default': 'https://factoryjet.com/services/law-firm-website-design',
  },
  'real-estate-website-design': {
    'en-US': 'https://factoryjet.com/services/real-estate-website-design',
    'x-default': 'https://factoryjet.com/services/real-estate-website-design',
  },
  'web-application-development': {
    'en-US': 'https://factoryjet.com/services/web-application-development',
    'x-default': 'https://factoryjet.com/services/web-application-development',
  },
  'website-redesign': {
    'en-US': 'https://factoryjet.com/services/website-redesign',
    'x-default': 'https://factoryjet.com/services/website-redesign',
  },
  'wordpress-development': {
    'en-US': 'https://factoryjet.com/services/wordpress-development',
    'x-default': 'https://factoryjet.com/services/wordpress-development',
  },
  'ai-chatbot-development': {
    'en-US': 'https://factoryjet.com/services/ai-chatbot-development',
    'x-default': 'https://factoryjet.com/services/ai-chatbot-development',
  },
  'ai-integration-services': {
    'en-US': 'https://factoryjet.com/services/ai-integration-services',
    'x-default': 'https://factoryjet.com/services/ai-integration-services',
  },
  // US Tier 1 (2026-09-26). No UK/AU/IN twin exists for either topic.
  // /services/technical-seo is NOT paired with the India /seo/technical-seo page (different market).
  'technical-seo': {
    'en-US': 'https://factoryjet.com/services/technical-seo',
    'x-default': 'https://factoryjet.com/services/technical-seo',
  },
  'webflow-development': {
    'en-US': 'https://factoryjet.com/services/webflow-development',
    'x-default': 'https://factoryjet.com/services/webflow-development',
  },
} as const

// ===========================================================================
// US / UK / AU SERVICE CLUSTERS (added 2026-09-26)
// One topic, one page per market. Every page in a cluster emits the SAME
// object, so the tags are reciprocal. x-default = the US page (the US is the
// priority market). Before this, each UK/AU page declared itself x-default,
// giving one topic two or three competing x-defaults.
// If you add a market page for one of these topics, add it here, not inline.
// ===========================================================================

/** /services/ai-consulting (US), /uk/ai-consulting, /au/ai-consulting. */
export const aiConsultingAlternates = {
  'en-US': 'https://factoryjet.com/services/ai-consulting',
  'en-GB': 'https://factoryjet.com/uk/ai-consulting',
  'en-AU': 'https://factoryjet.com/au/ai-consulting',
  'en-CA': 'https://factoryjet.com/ca/ai-consulting',
  'x-default': 'https://factoryjet.com/services/ai-consulting',
} as const

/** /services/ai-development (US), /uk/ai-development, /au/ai-development. */
export const aiDevelopmentAlternates = {
  'en-US': 'https://factoryjet.com/services/ai-development',
  'en-GB': 'https://factoryjet.com/uk/ai-development',
  'en-AU': 'https://factoryjet.com/au/ai-development',
  'x-default': 'https://factoryjet.com/services/ai-development',
} as const

/** Website maintenance US/UK/AU cluster. Pages now import twinAlternates instead; kept in sync. */
export const websiteMaintenanceAlternates = {
  'en-US': 'https://factoryjet.com/services/website-maintenance',
  'en-GB': 'https://factoryjet.com/uk/website-maintenance',
  'en-AU': 'https://factoryjet.com/au/website-maintenance',
  'x-default': 'https://factoryjet.com/services/website-maintenance',
} as const

// US CITY × AI SERVICE PAGES: retired 2026-09-26 (301 to /services/ai-agent-development
// and /services/ai-automation in public/_redirects). City AI demand is near zero.

// ===========================================================================
// NEW YORK SUB-PAGES (US only)
// ===========================================================================

// ===========================================================================
// INDIA ECOMMERCE CITY PAGES (en-IN)
// ===========================================================================

export const ecommerceCityAlternatesIN: Record<string, { 'en-IN': string; 'x-default': string }> = {
  'mumbai': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/mumbai',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/mumbai',
  },
  'bangalore': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/bangalore',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/bangalore',
  },
  'delhi': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/delhi',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/delhi',
  },
  'hyderabad': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/hyderabad',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/hyderabad',
  },
  'chennai': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/chennai',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/chennai',
  },
  'pune': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/pune',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/pune',
  },
  'ahmedabad': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/ahmedabad',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/ahmedabad',
  },
  'kolkata': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/kolkata',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/kolkata',
  },
  'surat': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/surat',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/surat',
  },
  'jaipur': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/jaipur',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/jaipur',
  },
  'kochi': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/kochi',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/kochi',
  },
  'lucknow': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/lucknow',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/lucknow',
  },
  'chandigarh': {
    'en-IN': 'https://factoryjet.com/services/ecommerce-development/chandigarh',
    'x-default': 'https://factoryjet.com/services/ecommerce-development/chandigarh',
  },
} as const

// ===========================================================================
// SEO SERVICE PAGES (India only — no US/UAE equivalents yet)
// The hub and cities target en-IN only. Sub-service pages below set their own fallback.
// ===========================================================================

/** /seo hub — India only. */
export const seoHubAlternates = {
  'en-IN': 'https://factoryjet.com/seo',
} as const

/** /seo/[city] pages — India only. */
export const seoCityAlternatesIN = {
  mumbai: {
    'en-IN': 'https://factoryjet.com/seo/mumbai',
  },
  bangalore: {
    'en-IN': 'https://factoryjet.com/seo/bangalore',
  },
  pune: {
    'en-IN': 'https://factoryjet.com/seo/pune',
  },
  delhi: {
    'en-IN': 'https://factoryjet.com/seo/delhi',
  },
  ahmedabad: {
    'en-IN': 'https://factoryjet.com/seo/ahmedabad',
  },
  noida: {
    'en-IN': 'https://factoryjet.com/seo/noida',
  },
  jaipur: {
    'en-IN': 'https://factoryjet.com/seo/jaipur',
  },
  vadodara: {
    'en-IN': 'https://factoryjet.com/seo/vadodara',
  },
  kolkata: {
    'en-IN': 'https://factoryjet.com/seo/kolkata',
  },
  hyderabad: {
    'en-IN': 'https://factoryjet.com/seo/hyderabad',
  },
  chennai: {
    'en-IN': 'https://factoryjet.com/seo/chennai',
  },
} as const

/** /seo/[discipline]-seo sub-service pages — India only. */
export const seoSubServiceAlternatesIN = {
  'local-seo': {
    'en-IN': 'https://factoryjet.com/seo/local-seo',
    'x-default': 'https://factoryjet.com/seo/local-seo',
  },
  'technical-seo': {
    'en-IN': 'https://factoryjet.com/seo/technical-seo',
    'x-default': 'https://factoryjet.com/seo/technical-seo',
  },
  'ecommerce-seo': {
    'en-IN': 'https://factoryjet.com/seo/ecommerce-seo',
    'x-default': 'https://factoryjet.com/seo/ecommerce-seo',
  },
  'link-building': {
    'en-IN': 'https://factoryjet.com/seo/link-building',
    'x-default': 'https://factoryjet.com/seo/link-building',
  },
  'seo-audit': {
    'en-IN': 'https://factoryjet.com/seo/seo-audit',
    'x-default': 'https://factoryjet.com/seo/seo-audit',
  },
} as const

// ===========================================================================
// NEW YORK SUB-PAGES (US only)
// ===========================================================================

// ===========================================================================
// US / UK / AU SERVICE TWINS (added 2026-10-31)
// ===========================================================================

/**
 * One reciprocal cluster per service topic. Every twin page in the cluster
 * imports the same object, so each URL lists all the others and they agree
 * on x-default (the US URL when one exists, else the UK URL). Fixes the
 * self-only en-GB / en-AU sets found in the 31 Oct QA, where each twin also
 * claimed x-default for itself. Only URLs in the sitemap are listed.
 */
export const twinAlternates = {
  'accounts-receivable-automation': {
    'en-US': 'https://factoryjet.com/services/accounts-receivable-automation',
    'en-GB': 'https://factoryjet.com/uk/accounts-receivable-automation',
    'en-AU': 'https://factoryjet.com/au/accounts-receivable-automation',
    'x-default': 'https://factoryjet.com/services/accounts-receivable-automation',
  },
  'ai-automation': {
    'en-US': 'https://factoryjet.com/services/ai-automation',
    'en-GB': 'https://factoryjet.com/uk/ai-automation',
    'x-default': 'https://factoryjet.com/services/ai-automation',
  },
  'ai-integration-services': {
    'en-US': 'https://factoryjet.com/services/ai-integration-services',
    'en-AU': 'https://factoryjet.com/au/ai-integration-services',
    'x-default': 'https://factoryjet.com/services/ai-integration-services',
  },
  'amazon-agency': {
    'en-US': 'https://factoryjet.com/services/amazon-agency',
    'en-GB': 'https://factoryjet.com/uk/amazon-agency',
    'en-AU': 'https://factoryjet.com/au/amazon-agency',
    'x-default': 'https://factoryjet.com/services/amazon-agency',
  },
  'bigcommerce-b2b': {
    'en-US': 'https://factoryjet.com/services/bigcommerce-b2b',
    'en-GB': 'https://factoryjet.com/uk/bigcommerce-b2b',
    'x-default': 'https://factoryjet.com/services/bigcommerce-b2b',
  },
  'crm-ai-agents': {
    'en-US': 'https://factoryjet.com/services/crm-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/crm-ai-agents',
    'en-AU': 'https://factoryjet.com/au/crm-ai-agents',
    'x-default': 'https://factoryjet.com/services/crm-ai-agents',
  },
  'document-intake-ai-agents': {
    'en-US': 'https://factoryjet.com/services/document-intake-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/document-intake-ai-agents',
    'en-AU': 'https://factoryjet.com/au/document-intake-ai-agents',
    'x-default': 'https://factoryjet.com/services/document-intake-ai-agents',
  },
  'ecommerce-ai-agents': {
    'en-US': 'https://factoryjet.com/services/ecommerce-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/ecommerce-ai-agents',
    'en-AU': 'https://factoryjet.com/au/ecommerce-ai-agents',
    'x-default': 'https://factoryjet.com/services/ecommerce-ai-agents',
  },
  'ecommerce-audit': {
    'en-US': 'https://factoryjet.com/services/ecommerce-audit',
    'en-GB': 'https://factoryjet.com/uk/ecommerce-audit',
    'x-default': 'https://factoryjet.com/services/ecommerce-audit',
  },
  'ecommerce-erp-integration': {
    'en-US': 'https://factoryjet.com/services/ecommerce-erp-integration',
    'en-GB': 'https://factoryjet.com/uk/ecommerce-erp-integration',
    'en-AU': 'https://factoryjet.com/au/ecommerce-erp-integration',
    'x-default': 'https://factoryjet.com/services/ecommerce-erp-integration',
  },
  'erp-ai-agents': {
    'en-US': 'https://factoryjet.com/services/erp-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/erp-ai-agents',
    'en-AU': 'https://factoryjet.com/au/erp-ai-agents',
    'x-default': 'https://factoryjet.com/services/erp-ai-agents',
  },
  'headless-shopify-development': {
    'en-US': 'https://factoryjet.com/services/headless-shopify-development',
    'en-GB': 'https://factoryjet.com/uk/headless-shopify-development',
    'x-default': 'https://factoryjet.com/services/headless-shopify-development',
  },
  'netsuite-ai-agents': {
    'en-US': 'https://factoryjet.com/services/netsuite-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/netsuite-ai-agents',
    'en-AU': 'https://factoryjet.com/au/netsuite-ai-agents',
    'x-default': 'https://factoryjet.com/services/netsuite-ai-agents',
  },
  'odoo-ai-agents': {
    'en-US': 'https://factoryjet.com/services/odoo-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/odoo-ai-agents',
    'x-default': 'https://factoryjet.com/services/odoo-ai-agents',
  },
  'sales-order-automation-ai-agents': {
    'en-US': 'https://factoryjet.com/services/sales-order-automation-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/sales-order-automation-ai-agents',
    'en-AU': 'https://factoryjet.com/au/sales-order-automation-ai-agents',
    'x-default': 'https://factoryjet.com/services/sales-order-automation-ai-agents',
  },
  'shopify-ai-agents': {
    'en-US': 'https://factoryjet.com/services/shopify-ai-agents',
    'en-GB': 'https://factoryjet.com/uk/shopify-ai-agents',
    'en-AU': 'https://factoryjet.com/au/shopify-ai-agents',
    'x-default': 'https://factoryjet.com/services/shopify-ai-agents',
  },
  'shopify-edi-integration': {
    'en-US': 'https://factoryjet.com/services/shopify-edi-integration',
    'en-GB': 'https://factoryjet.com/uk/shopify-edi-integration',
    'x-default': 'https://factoryjet.com/services/shopify-edi-integration',
  },
  'shopify-maintenance-services': {
    'en-US': 'https://factoryjet.com/services/shopify-maintenance-services',
    'en-GB': 'https://factoryjet.com/uk/shopify-maintenance-services',
    'en-AU': 'https://factoryjet.com/au/shopify-maintenance-services',
    'x-default': 'https://factoryjet.com/services/shopify-maintenance-services',
  },
  'shopify-plus-b2b': {
    'en-US': 'https://factoryjet.com/services/shopify-plus-b2b',
    'en-GB': 'https://factoryjet.com/uk/shopify-plus-b2b',
    'x-default': 'https://factoryjet.com/services/shopify-plus-b2b',
  },
  'website-maintenance': {
    'en-US': 'https://factoryjet.com/services/website-maintenance',
    'en-GB': 'https://factoryjet.com/uk/website-maintenance',
    'en-AU': 'https://factoryjet.com/au/website-maintenance',
    'x-default': 'https://factoryjet.com/services/website-maintenance',
  },
  'b2b-ecommerce': {
    'en-US': 'https://factoryjet.com/b2b-ecommerce',
    'en-GB': 'https://factoryjet.com/uk/b2b-ecommerce',
    'en-AU': 'https://factoryjet.com/au/b2b-ecommerce',
    'x-default': 'https://factoryjet.com/b2b-ecommerce',
  },
  'shopify-plus': {
    'en-US': 'https://factoryjet.com/services/shopify-plus-agency',
    'en-GB': 'https://factoryjet.com/uk/shopify-plus',
    'en-AU': 'https://factoryjet.com/au/shopify-plus',
    'x-default': 'https://factoryjet.com/services/shopify-plus-agency',
  },
  'shopify-migration': {
    'en-US': 'https://factoryjet.com/services/shopify-migration-agency',
    'en-GB': 'https://factoryjet.com/uk/shopify-migration',
    'en-AU': 'https://factoryjet.com/au/shopify-migration',
    'x-default': 'https://factoryjet.com/services/shopify-migration-agency',
  },
  'woocommerce': {
    'en-US': 'https://factoryjet.com/services/woocommerce-development',
    'en-GB': 'https://factoryjet.com/uk/woocommerce',
    'en-AU': 'https://factoryjet.com/au/woocommerce',
    'x-default': 'https://factoryjet.com/services/woocommerce-development',
  },
  'ecommerce-consultant': {
    'en-GB': 'https://factoryjet.com/uk/ecommerce-consultant',
    'en-AU': 'https://factoryjet.com/au/ecommerce-consultant',
    'x-default': 'https://factoryjet.com/uk/ecommerce-consultant',
  },
  'ecommerce-redesign': {
    'en-GB': 'https://factoryjet.com/uk/ecommerce-redesign',
    'en-AU': 'https://factoryjet.com/au/ecommerce-redesign',
    'x-default': 'https://factoryjet.com/uk/ecommerce-redesign',
  },
  'shopify-xero-integration': {
    'en-US': 'https://factoryjet.com/services/shopify-xero-integration',
    'en-GB': 'https://factoryjet.com/uk/shopify-xero-integration',
    'en-AU': 'https://factoryjet.com/au/shopify-xero-integration',
    'x-default': 'https://factoryjet.com/services/shopify-xero-integration',
  },
} as const
