import type { MetadataRoute } from 'next'
import { getFileLastMod } from '@/lib/sitemap-helpers'

export const dynamic = 'force-static'

const SITE_URL = 'https://factoryjet.com'

const PRIORITY = {
  topNav:   0.9,
  dynamic:  0.7,
} as const

const CHANGEFREQ = {
  topNav:   'monthly',
  dynamic:  'monthly',
} as const

type ChangeFreq = MetadataRoute.Sitemap[number]['changeFrequency']

// US route paths, hardcoded for now. The programmatic SEO pipeline will
// replace this with a data-layer enumeration once src/data/us/ exists,
// mirroring sitemap-uk.
// A URL belongs to exactly one sitemap. The homepage, /about, /portfolio and
// /pricing live in sitemap-pages; /blog lives in sitemap-blog (deduped 2026-09-30).
// 2026-10-21 index quality audit: 6 thin city pages were merged by 301
// (chattanooga, lincoln /seo; chattanooga, fargo, miami, sioux-falls
// /ecommerce-development) and 24 city pages were set to noindex,follow. Neither
// group is listed here. See docs/reports/2026-10-21-index-quality-audit.md.
const US_ROUTES: { path: string; source: string }[] = [
  { path: '/comparisons/factoryjet-vs-1digital-agency', source: 'src/app/comparisons/factoryjet-vs-1digital-agency/page.tsx' },
  { path: '/comparisons/factoryjet-vs-absolute-web', source: 'src/app/comparisons/factoryjet-vs-absolute-web/page.tsx' },
  { path: '/comparisons/factoryjet-vs-master-of-code-global', source: 'src/app/comparisons/factoryjet-vs-master-of-code-global/page.tsx' },
  { path: '/comparisons/factoryjet-vs-webfx', source: 'src/app/comparisons/factoryjet-vs-webfx/page.tsx' },
  { path: '/comparisons/factoryjet-vs-azumo', source: 'src/app/comparisons/factoryjet-vs-azumo/page.tsx' },
  { path: '/comparisons/factoryjet-vs-elogic-commerce', source: 'src/app/comparisons/factoryjet-vs-elogic-commerce/page.tsx' },
  { path: '/comparisons/factoryjet-vs-folio3', source: 'src/app/comparisons/factoryjet-vs-folio3/page.tsx' },
  { path: '/comparisons/factoryjet-vs-leewayhertz', source: 'src/app/comparisons/factoryjet-vs-leewayhertz/page.tsx' },
  { path: '/comparisons/factoryjet-vs-markovate', source: 'src/app/comparisons/factoryjet-vs-markovate/page.tsx' },
  { path: '/comparisons/factoryjet-vs-uncap', source: 'src/app/comparisons/factoryjet-vs-uncap/page.tsx' },
  { path: '/b2b-ecommerce',                                source: 'src/app/b2b-ecommerce/page.tsx' },
  { path: '/b2b-ecommerce/punchout-catalog',               source: 'src/app/b2b-ecommerce/punchout-catalog/page.tsx' },
  { path: '/ecommerce-for-manufacturers',                  source: 'src/app/ecommerce-for-manufacturers/page.tsx' },
  { path: '/ai-citation-study',                            source: 'src/app/ai-citation-study/page.tsx' },
  { path: '/ai-recommendation-study',                      source: 'src/app/ai-recommendation-study/page.tsx' },
  { path: '/replatforming',                                source: 'src/app/replatforming/page.tsx' },
  { path: '/replatforming/magento-to-shopify',             source: 'src/app/replatforming/magento-to-shopify/page.tsx' },
  { path: '/replatforming/woocommerce-to-shopify',         source: 'src/app/replatforming/woocommerce-to-shopify/page.tsx' },
  { path: '/replatforming/squarespace-to-shopify',         source: 'src/app/replatforming/squarespace-to-shopify/page.tsx' },
  { path: '/replatforming/wix-to-shopify',                  source: 'src/app/replatforming/wix-to-shopify/page.tsx' },
  { path: '/replatforming/wordpress-to-shopify',            source: 'src/app/replatforming/wordpress-to-shopify/page.tsx' },
  { path: '/replatforming/salesforce-commerce-cloud-to-shopify-plus', source: 'src/app/replatforming/salesforce-commerce-cloud-to-shopify-plus/page.tsx' },
  { path: '/omnichannel-commerce',                         source: 'src/app/omnichannel-commerce/page.tsx' },
  { path: '/ecommerce-consulting',                         source: 'src/app/ecommerce-consulting/page.tsx' },
  { path: '/bigcommerce-development',                       source: 'src/app/bigcommerce-development/page.tsx' },
  { path: '/headless-commerce',                            source: 'src/app/headless-commerce/page.tsx' },
  { path: '/commerceflo',                                  source: 'src/app/commerceflo/page.tsx' },
  { path: '/agentic-commerce',                             source: 'src/app/agentic-commerce/page.tsx' },
  { path: '/best-ecommerce-platforms',                     source: 'src/app/best-ecommerce-platforms/page.tsx' },
  { path: '/faq',                                          source: 'src/app/faq/page.tsx' },
  { path: '/case-studies',                                 source: 'src/app/case-studies/page.tsx' },
  { path: '/services',                                     source: 'src/app/services/page.tsx' },
  { path: '/services/web-design',                          source: 'src/app/services/web-design/page.tsx' },
  { path: '/services/shopify-development',                 source: 'src/app/services/shopify-development/page.tsx' },
  { path: '/services/website-redesign',                    source: 'src/app/services/website-redesign/page.tsx' },
  { path: '/services/wordpress-development',               source: 'src/app/services/wordpress-development/page.tsx' },
  { path: '/services/web-application-development',         source: 'src/app/services/web-application-development/page.tsx' },
  { path: '/services/webflow-development',                  source: 'src/app/services/webflow-development/page.tsx' },
  // /services/ai-agents retired 2026-08-06: 301 to /services/ai-agent-development.
  // A sitemap must never list a redirect source.
  { path: '/services/ai-automation',                       source: 'src/app/services/ai-automation/page.tsx' },
  { path: '/services/ai-quoting-software',                 source: 'src/app/services/ai-quoting-software/page.tsx' },
  // /services/seo retired 2026-09-23: 301 to /services/ai-seo (the AI Search & SEO hub).
  { path: '/services/local-seo',                           source: 'src/app/services/local-seo/page.tsx' },
  { path: '/services/google-business-profile-optimization', source: 'src/app/services/google-business-profile-optimization/page.tsx' },
  { path: '/services/home-services-seo',                   source: 'src/app/services/home-services-seo/page.tsx' },
  { path: '/services/hvac-seo',                            source: 'src/app/services/hvac-seo/page.tsx' },
  { path: '/services/ecommerce-seo',                       source: 'src/app/services/ecommerce-seo/page.tsx' },
  { path: '/services/shopify-seo',                         source: 'src/app/services/shopify-seo/page.tsx' },
  { path: '/services/small-business-seo',                  source: 'src/app/services/small-business-seo/page.tsx' },
  { path: '/services/seo-audit',                           source: 'src/app/services/seo-audit/page.tsx' },
  { path: '/services/technical-seo',                        source: 'src/app/services/technical-seo/page.tsx' },
  { path: '/services/international-seo',                    source: 'src/app/services/international-seo/page.tsx' },
  { path: '/services/seo-consulting',                      source: 'src/app/services/seo-consulting/page.tsx' },
  { path: '/services/white-label-seo',                     source: 'src/app/services/white-label-seo/page.tsx' },
  { path: '/services/seo-copywriting',                     source: 'src/app/services/seo-copywriting/page.tsx' },
  { path: '/services/roofing-seo',                         source: 'src/app/services/roofing-seo/page.tsx' },
  { path: '/services/plumber-seo',                         source: 'src/app/services/plumber-seo/page.tsx' },
  { path: '/services/electrician-seo',                     source: 'src/app/services/electrician-seo/page.tsx' },
  { path: '/services/cleaning-company-seo',                source: 'src/app/services/cleaning-company-seo/page.tsx' },
  { path: '/services/dental-seo',                           source: 'src/app/services/dental-seo/page.tsx' },
  { path: '/services/healthcare-seo',                       source: 'src/app/services/healthcare-seo/page.tsx' },
  { path: '/services/law-firm-seo',                         source: 'src/app/services/law-firm-seo/page.tsx' },
  { path: '/services/ai-seo',                              source: 'src/app/services/ai-seo/page.tsx' },
  { path: '/services/generative-engine-optimization',      source: 'src/app/services/generative-engine-optimization/page.tsx' },
  { path: '/services/shopify-plus-agency',                 source: 'src/app/services/shopify-plus-agency/page.tsx' },
  { path: '/services/headless-shopify-development',        source: 'src/app/services/headless-shopify-development/page.tsx' },
  { path: '/services/shopify-migration-agency',            source: 'src/app/services/shopify-migration-agency/page.tsx' },
  { path: '/services/shopify-development/korean-beauty-brands', source: 'src/app/services/shopify-development/korean-beauty-brands/page.tsx' },
  // ── AI agent cluster, moved from sitemap-india 2026-08-06 ──────────────────
  // Retargeted to the US: measured demand 8,250/mo, median KD 6, vs 1,711
  // impressions and 9 clicks earned over the prior 90 days.
  //
  // 2026-08-17: the page half of that retarget was finished today. Until then
  // these seven children still carried locale 'en_IN', areaServed 'IN' and
  // "India" in their titles while sitting in the US sitemap, so Google was
  // being told India pages were US pages. They are now genuinely US-targeted.
  // Nav labels in SiteHeader/Footer were already geo-neutral and untouched.
  //
  // Correction to the 8,250/mo figure above: US-only measurement on 2026-08-17
  // put realistically winnable commercial demand in this cluster at ~1,900/mo.
  // The larger number included DIY/informational terms ("how to build an ai
  // agent", 2,900/mo) that are not buyer intent. Size expectations accordingly;
  // see pipeline/research/US-ONLY-REALITY-2026-08-17.md.
  { path: '/services/ai-agent-development',                source: 'src/app/services/ai-agent-development/page.tsx' },
  { path: '/services/claude-ai-agent-development',         source: 'src/app/services/claude-ai-agent-development/page.tsx' },
  { path: '/services/ai-development',                       source: 'src/app/services/ai-development/page.tsx' },
  // 2026-10-18: LLM development services (batch 5 of the mid-market plan); owns the model work.
  { path: '/services/llm-development',                      source: 'src/app/services/llm-development/page.tsx' },
  // 2026-09-17: the chatbot, customer support, sales agent and workflow automation
  // children were merged by 301 into /services/ai-chatbot-development,
  // /services/ai-customer-support-agents, /services/ai-sdr and
  // /services/ai-workflow-automation, which are each listed once below.
  // 2026-09-26: /services/ai-agent-development/ai-voice-agent was merged by 301
  // into /services/ai-receptionist (listed below).
  { path: '/services/ai-agent-development/ai-marketing-agent',  source: 'src/app/services/ai-agent-development/ai-marketing-agent/page.tsx' },
  { path: '/services/ai-agent-development/ai-scheduling-agent', source: 'src/app/services/ai-agent-development/ai-scheduling-agent/page.tsx' },
  // ── Manufacturer/distributor capability spokes, added 2026-08-06 ───────────
  // Built as LLM-citation and sales-collateral assets, NOT SEO pages: the whole
  // US vertical-agent keyword space measured 7 keywords / 730 per month / zero
  // commercial intent. Judge these on citation rate, never on organic traffic.
  { path: '/services/ai-agent-development/rfq-bidding-agent',              source: 'src/app/services/ai-agent-development/rfq-bidding-agent/page.tsx' },
  { path: '/services/ai-agent-development/manufacturing-operations-agent', source: 'src/app/services/ai-agent-development/manufacturing-operations-agent/page.tsx' },
  { path: '/services/ai-agent-development/procurement-supply-chain-agent', source: 'src/app/services/ai-agent-development/procurement-supply-chain-agent/page.tsx' },
  { path: '/services/ai-chatbot-development',              source: 'src/app/services/ai-chatbot-development/page.tsx' },
  { path: '/services/ai-integration-services',             source: 'src/app/services/ai-integration-services/page.tsx' },
  { path: '/services/crm-ai-agents',                       source: 'src/app/services/crm-ai-agents/page.tsx' },
  { path: '/services/ai-consulting',                        source: 'src/app/services/ai-consulting/page.tsx' },
  { path: '/services/small-business-website-design',       source: 'src/app/services/small-business-website-design/page.tsx' },
  { path: '/services/magento-development',                 source: 'src/app/services/magento-development/page.tsx' },
  { path: '/services/woocommerce-development',             source: 'src/app/services/woocommerce-development/page.tsx' },
  { path: '/website-cost',                                 source: 'src/app/website-cost/page.tsx' },
  { path: '/services/law-firm-website-design',             source: 'src/app/services/law-firm-website-design/page.tsx' },
  { path: '/services/medical-website-design',              source: 'src/app/services/medical-website-design/page.tsx' },
  { path: '/services/real-estate-website-design',          source: 'src/app/services/real-estate-website-design/page.tsx' },
  { path: '/austin/web-design',                            source: 'src/app/austin/web-design/page.tsx' },
  { path: '/miami/web-design',                             source: 'src/app/miami/web-design/page.tsx' },
  { path: '/denver/web-design',                            source: 'src/app/denver/web-design/page.tsx' },
  { path: '/nashville/web-design',                         source: 'src/app/nashville/web-design/page.tsx' },
  { path: '/portland/web-design',                          source: 'src/app/portland/web-design/page.tsx' },
  { path: '/charlotte/web-design',                         source: 'src/app/charlotte/web-design/page.tsx' },
  { path: '/raleigh/web-design',                           source: 'src/app/raleigh/web-design/page.tsx' },
  { path: '/cleveland/web-design',                          source: 'src/app/cleveland/web-design/page.tsx' },
  { path: '/new-york/web-design',                           source: 'src/app/new-york/web-design/page.tsx' },
  { path: '/tampa/web-design',                              source: 'src/app/tampa/web-design/page.tsx' },
  // 2026-08-12 US build, wave 2: 8 industry and vertical service pages.
  // B2B first because it is the strongest theme in the US research and the only theme
  // FactoryJet has ever been AI-cited for (/b2b-ecommerce, 6 of 9 test runs).
  { path: '/services/b2b-website-design',                   source: 'src/app/services/b2b-website-design/page.tsx' },
  { path: '/services/manufacturing-website-design',         source: 'src/app/services/manufacturing-website-design/page.tsx' },
  { path: '/services/saas-website-design',                  source: 'src/app/services/saas-website-design/page.tsx' },
  { path: '/services/restaurant-website-design',            source: 'src/app/services/restaurant-website-design/page.tsx' },
  { path: '/services/nonprofit-website-design',             source: 'src/app/services/nonprofit-website-design/page.tsx' },
  { path: '/services/ai-agents-for-real-estate',            source: 'src/app/services/ai-agents-for-real-estate/page.tsx' },
  // 2026-09-17: the healthcare agents page built in this wave was merged by 301
  // into /services/healthcare-ai-agents, listed once further down.
  { path: '/services/ecommerce-app-development',            source: 'src/app/services/ecommerce-app-development/page.tsx' },
  // 2026-08-12 US build: 12 new major-metro city pages. Targets verified live on DataForSEO,
  // see pipeline/research/data/us4_city_demand.csv and pipeline/research/briefs/.
  { path: '/phoenix/web-design',                            source: 'src/app/phoenix/web-design/page.tsx' },
  { path: '/dallas/seo',                                    source: 'src/app/dallas/seo/page.tsx' },
  { path: '/chicago/seo',                                   source: 'src/app/chicago/seo/page.tsx' },
  { path: '/phoenix/seo',                                   source: 'src/app/phoenix/seo/page.tsx' },
  { path: '/san-diego/seo',                                 source: 'src/app/san-diego/seo/page.tsx' },
  { path: '/boston/seo',                                    source: 'src/app/boston/seo/page.tsx' },
  { path: '/las-vegas/seo',                                 source: 'src/app/las-vegas/seo/page.tsx' },
  { path: '/los-angeles/seo',                               source: 'src/app/los-angeles/seo/page.tsx' },
  // Four deliberate head-on high-KD city targets (Atlanta 75, Seattle 79, St Louis 72, Houston 50).
  // Not expected to rank quickly; published to compound as domain authority grows.
  { path: '/st-louis/web-design',                           source: 'src/app/st-louis/web-design/page.tsx' },
  { path: '/boise/seo', source: 'src/app/boise/seo/page.tsx' },
  { path: '/fargo/seo', source: 'src/app/fargo/seo/page.tsx' },
  { path: '/sioux-falls/seo', source: 'src/app/sioux-falls/seo/page.tsx' },
  { path: '/tampa/seo',                                     source: 'src/app/tampa/seo/page.tsx' },
  { path: '/charlotte/seo',                                 source: 'src/app/charlotte/seo/page.tsx' },
  { path: '/cleveland/seo',                                 source: 'src/app/cleveland/seo/page.tsx' },
  { path: '/nashville/seo',                                 source: 'src/app/nashville/seo/page.tsx' },
  { path: '/austin/seo',                                    source: 'src/app/austin/seo/page.tsx' },
  { path: '/colorado-springs/seo',                          source: 'src/app/colorado-springs/seo/page.tsx' },
  { path: '/denver/seo',                                    source: 'src/app/denver/seo/page.tsx' },
  { path: '/providence/seo',                                source: 'src/app/providence/seo/page.tsx' },
  { path: '/arlington/seo',                                 source: 'src/app/arlington/seo/page.tsx' },
  { path: '/corpus-christi/seo',                            source: 'src/app/corpus-christi/seo/page.tsx' },
  { path: '/huntington-beach/seo',                          source: 'src/app/huntington-beach/seo/page.tsx' },
  { path: '/lakewood-ranch/seo',                            source: 'src/app/lakewood-ranch/seo/page.tsx' },
  // 2026-09-26: the five city AI pages (/austin|denver|raleigh/ai-agents,
  // /charlotte|miami/ai-automation) were retired by 301 to the main AI pages.
  // Same day: 11 live, indexable, self-canonical US pages that had never been
  // listed here were added (each verified 200 on production, not a redirect).
  { path: '/atlanta/seo',                                   source: 'src/app/atlanta/seo/page.tsx' },
  { path: '/kansas-city/seo',                               source: 'src/app/kansas-city/seo/page.tsx' },
  { path: '/minneapolis/ecommerce-development',             source: 'src/app/minneapolis/ecommerce-development/page.tsx' },
  { path: '/services/shopify-theme-development',            source: 'src/app/services/shopify-theme-development/page.tsx' },
  { path: '/services/ecommerce-development',               source: 'src/app/services/ecommerce-development/page.tsx' },
  { path: '/services/ecommerce-growth-agency',             source: 'src/app/services/ecommerce-growth-agency/page.tsx' },
  { path: '/services/ecommerce-marketing-agency',          source: 'src/app/services/ecommerce-marketing-agency/page.tsx' },
  { path: '/services/ecommerce-audit',                     source: 'src/app/services/ecommerce-audit/page.tsx' },
  { path: '/services/dtc-ecommerce-agency',                source: 'src/app/services/dtc-ecommerce-agency/page.tsx' },
  { path: '/marketplace-management',                       source: 'src/app/marketplace-management/page.tsx' },
  { path: '/faire-wholesale-marketplace',                  source: 'src/app/faire-wholesale-marketplace/page.tsx' },
  { path: '/target-plus-marketplace',                      source: 'src/app/target-plus-marketplace/page.tsx' },
  { path: '/wayfair-marketplace',                          source: 'src/app/wayfair-marketplace/page.tsx' },
  { path: '/faire-alternatives',                           source: 'src/app/faire-alternatives/page.tsx' },
  { path: '/services/shopify-checkout-customization',      source: 'src/app/services/shopify-checkout-customization/page.tsx' },
  { path: '/services/shopify-quickbooks-integration',      source: 'src/app/services/shopify-quickbooks-integration/page.tsx' },
  { path: '/services/shopify-xero-integration',            source: 'src/app/services/shopify-xero-integration/page.tsx' },
  { path: '/services/shopify-netsuite-integration',       source: 'src/app/services/shopify-netsuite-integration/page.tsx' },
  { path: '/services/shopify-hubspot-integration',         source: 'src/app/services/shopify-hubspot-integration/page.tsx' },
  { path: '/services/wordpress-shopify-integration',       source: 'src/app/services/wordpress-shopify-integration/page.tsx' },
  { path: '/services/ecommerce-erp-integration',           source: 'src/app/services/ecommerce-erp-integration/page.tsx' },
  { path: '/services/shopify-edi-integration',             source: 'src/app/services/shopify-edi-integration/page.tsx' },
  { path: '/marketplace-fee-calculator',                   source: 'src/app/marketplace-fee-calculator/page.tsx' },
  { path: '/omnichannel-vs-multichannel-commerce',         source: 'src/app/omnichannel-vs-multichannel-commerce/page.tsx' },
  { path: '/agentic-commerce-for-brands',                  source: 'src/app/agentic-commerce-for-brands/page.tsx' },
  { path: '/services/shopify-plus-b2b',                    source: 'src/app/services/shopify-plus-b2b/page.tsx' },
  { path: '/services/shopify-maintenance-services',        source: 'src/app/services/shopify-maintenance-services/page.tsx' },
  { path: '/services/website-maintenance',                  source: 'src/app/services/website-maintenance/page.tsx' },
  { path: '/services/bigcommerce-b2b',                     source: 'src/app/services/bigcommerce-b2b/page.tsx' },
  { path: '/services/amazon-agency',                       source: 'src/app/services/amazon-agency/page.tsx' },
  { path: '/services/tiktok-shop-agency',                  source: 'src/app/services/tiktok-shop-agency/page.tsx' },
  { path: '/services/walmart-marketplace-agency',          source: 'src/app/services/walmart-marketplace-agency/page.tsx' },
  { path: '/ecommerce-speed-calculator',                   source: 'src/app/ecommerce-speed-calculator/page.tsx' },
  { path: '/comparisons/shopify-plus-vs-bigcommerce',      source: 'src/app/comparisons/shopify-plus-vs-bigcommerce/page.tsx' },
  { path: '/comparisons/shopify-vs-woocommerce',           source: 'src/app/comparisons/shopify-vs-woocommerce/page.tsx' },
  { path: '/comparisons/shopify-plus-vs-magento',          source: 'src/app/comparisons/shopify-plus-vs-magento/page.tsx' },
  { path: '/comparisons/headless-commerce-vs-monolithic',  source: 'src/app/comparisons/headless-commerce-vs-monolithic/page.tsx' },
  { path: '/replatforming/bigcommerce-to-shopify-plus',    source: 'src/app/replatforming/bigcommerce-to-shopify-plus/page.tsx' },
  { path: '/replatforming/netsuite-suitecommerce-to-shopify-plus', source: 'src/app/replatforming/netsuite-suitecommerce-to-shopify-plus/page.tsx' },
  { path: '/austin/ecommerce-development',        source: 'src/app/austin/ecommerce-development/page.tsx' },
  { path: '/boise/ecommerce-development',         source: 'src/app/boise/ecommerce-development/page.tsx' },
  { path: '/charlotte/ecommerce-development',     source: 'src/app/charlotte/ecommerce-development/page.tsx' },
  { path: '/denver/ecommerce-development',        source: 'src/app/denver/ecommerce-development/page.tsx' },
  { path: '/nashville/ecommerce-development',     source: 'src/app/nashville/ecommerce-development/page.tsx' },
  { path: '/raleigh/ecommerce-development',       source: 'src/app/raleigh/ecommerce-development/page.tsx' },
  // ── 2026-09-01 Lead Gen & Revenue Expansion ────────────────────────────────
  { path: '/tools/ai-agent-roi-calculator',                 source: 'src/app/tools/ai-agent-roi-calculator/page.tsx' },
  { path: '/tools/replatforming-cost-calculator',          source: 'src/app/tools/replatforming-cost-calculator/page.tsx' },
  { path: '/services/ai-customer-support-agents',          source: 'src/app/services/ai-customer-support-agents/page.tsx' },
  { path: '/services/shopify-ai-agents',                   source: 'src/app/services/shopify-ai-agents/page.tsx' },
  { path: '/services/ai-sdr',                  source: 'src/app/services/ai-sdr/page.tsx' },
  { path: '/services/ai-agent-monitoring',                 source: 'src/app/services/ai-agent-monitoring/page.tsx' },
  { path: '/services/ecommerce-cro-agency',                source: 'src/app/services/ecommerce-cro-agency/page.tsx' },
  { path: '/comparisons/n8n-vs-langchain-vs-crewai-enterprise', source: 'src/app/comparisons/n8n-vs-langchain-vs-crewai-enterprise/page.tsx' },
  { path: '/comparisons/shopify-plus-vs-custom-headless-nextjs', source: 'src/app/comparisons/shopify-plus-vs-custom-headless-nextjs/page.tsx' },
  { path: '/comparisons/netsuite-vs-quickbooks', source: 'src/app/comparisons/netsuite-vs-quickbooks/page.tsx' },
  { path: '/services/healthcare-ai-agents',                 source: 'src/app/services/healthcare-ai-agents/page.tsx' },
  // 2026-10-18: note and referral-letter drafting agents; landing page for AI agent film 2.
  { path: '/services/ai-medical-scribe-agents',              source: 'src/app/services/ai-medical-scribe-agents/page.tsx' },
  { path: '/services/property-management-ai-agents',        source: 'src/app/services/property-management-ai-agents/page.tsx' },
  { path: '/services/dental-support-organization-ai-agents', source: 'src/app/services/dental-support-organization-ai-agents/page.tsx' },
  { path: '/services/ai-receptionist',           source: 'src/app/services/ai-receptionist/page.tsx' },
  { path: '/services/ai-call-center-agents',                source: 'src/app/services/ai-call-center-agents/page.tsx' },
  { path: '/services/erp-ai-agents',                        source: 'src/app/services/erp-ai-agents/page.tsx' },
  { path: '/services/netsuite-ai-agents',                   source: 'src/app/services/netsuite-ai-agents/page.tsx' },
  { path: '/services/odoo-ai-agents',                       source: 'src/app/services/odoo-ai-agents/page.tsx' },
  { path: '/services/accounts-payable-automation',          source: 'src/app/services/accounts-payable-automation/page.tsx' },
  { path: '/services/accounts-receivable-automation',       source: 'src/app/services/accounts-receivable-automation/page.tsx' },
  { path: '/services/document-intake-ai-agents',            source: 'src/app/services/document-intake-ai-agents/page.tsx' },
  { path: '/services/sales-order-automation-ai-agents',     source: 'src/app/services/sales-order-automation-ai-agents/page.tsx' },
  { path: '/services/ai-inventory-management-agents',       source: 'src/app/services/ai-inventory-management-agents/page.tsx' },
  { path: '/services/ecommerce-ai-agents',                  source: 'src/app/services/ecommerce-ai-agents/page.tsx' },
  { path: '/services/construction-ai-agents',               source: 'src/app/services/construction-ai-agents/page.tsx' },
  { path: '/services/logistics-ai-agents',                  source: 'src/app/services/logistics-ai-agents/page.tsx' },
  { path: '/services/insurance-ai-agents',                  source: 'src/app/services/insurance-ai-agents/page.tsx' },
  { path: '/services/financial-services-ai-agents',         source: 'src/app/services/financial-services-ai-agents/page.tsx' },
  { path: '/services/ai-underwriting-agents',               source: 'src/app/services/ai-underwriting-agents/page.tsx' },
  { path: '/services/wealth-management-ai-agents',          source: 'src/app/services/wealth-management-ai-agents/page.tsx' },
  { path: '/services/accounting-firm-ai-agents',            source: 'src/app/services/accounting-firm-ai-agents/page.tsx' },
  { path: '/services/manufacturing-ai-agents',              source: 'src/app/services/manufacturing-ai-agents/page.tsx' },
  { path: '/services/restaurant-ai-voice-agents',           source: 'src/app/services/restaurant-ai-voice-agents/page.tsx' },
  { path: '/services/legal-ai-agents',                      source: 'src/app/services/legal-ai-agents/page.tsx' },
  { path: '/services/automotive-ai-voice-agents',           source: 'src/app/services/automotive-ai-voice-agents/page.tsx' },
  { path: '/services/chemical-pharmaceutical-ai-agents',     source: 'src/app/services/chemical-pharmaceutical-ai-agents/page.tsx' },
  { path: '/services/agriculture-equipment-ai-agents',      source: 'src/app/services/agriculture-equipment-ai-agents/page.tsx' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return US_ROUTES.map(({ path, source }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: getFileLastMod(source),
    changeFrequency: (path === '/' ? CHANGEFREQ.topNav : CHANGEFREQ.dynamic) as ChangeFreq,
    priority: path === '/' ? PRIORITY.topNav : PRIORITY.dynamic,
  }))
}
