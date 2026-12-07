import type { CaseStudy } from './index'

// Exaco (European Garden): Shopify connected to QuickBooks Enterprise.
//
// Every claim below comes from proof register row P01, recorded 2026-12-01,
// and the live FactoryJet Austin ecommerce page, source line 838 at b2ebd47.
// The store-build wording uses that live page's permission exception.
// The live accounting-firm service page, line 554, confirms both are live.
// Full claim sources and fetched pages are recorded in the lane B brief at
// pipeline/research/data/content-program-2026-12/build/lane-b/brief.md.
// Founder edition/year, system master and screen-path answers were blank.
// No implementation detail, measured outcome or client quote is inferred.
// Required image URL strings stay empty because no screen was supplied.
export const exacoShopifyQuickBooksEnterpriseCaseStudy: CaseStudy = {
  slug: 'exaco-shopify-quickbooks-enterprise',
  seoTitle: 'Exaco: Shopify Connected to QuickBooks Enterprise',
  metaDescription:
    'Exaco’s European Garden Shopify store is connected to QuickBooks Enterprise. The store and the QuickBooks link are both live.',
  client: 'Exaco',
  tagline: 'The store and the QuickBooks link are both live.',
  industry: 'Garden products',
  services: ['Shopify development', 'QuickBooks Enterprise integration'],
  headline: 'Exaco: Shopify with QuickBooks Enterprise',
  summary:
    'Exaco chose us to build the new Shopify store for its European Garden brand and to connect it to QuickBooks Enterprise. The store and the QuickBooks link are both live.',
  keyMetrics: [],
  challenge: '',
  approach: '',
  solution:
    'Before Exaco signed, we built a [draft theme](https://factoryjet.com/how-we-work) inside its own Shopify store.\nExaco chose us to build the new Shopify store for its European Garden brand and to connect it to QuickBooks Enterprise.',
  results: 'The store and the QuickBooks link are both live.',
  imageUrl: '',
  heroImage: { src: '/images/ca/proof/european-garden-20261207.webp', alt: 'European Garden Shopify store home page, built by FactoryJet for Exaco' },
  ogImageUrl: '',
  publishedDate: '2026-12-02',
  modifiedDate: '2026-12-07',
  faqs: [],
  relatedSlugs: ['gpsuk-promotional-products', 'washington-law-group-accident-detection-agent'],
  serviceLinks: [
    { label: 'Shopify and QuickBooks integration', href: '/services/shopify-quickbooks-integration' },
    { label: 'Ecommerce and ERP integration', href: '/services/ecommerce-erp-integration' },
  ],
}
