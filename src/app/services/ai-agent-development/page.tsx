import type { Metadata } from 'next';
import AiAgentDevelopmentSections, { breadcrumbs } from '@/components/v2/AiAgentDevelopmentSections';
import { AI_AGENT_FAQS } from '@/components/v2/AiAgentDevelopmentFaqs';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/JsonLd';
import { ORG_ID } from '@/data/organization';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import StickyCtaLabel from '@/components/v2/StickyCtaLabel';

const url = 'https://factoryjet.com/services/ai-agent-development';
// Title and description follow US demand measured 2026-10-05 (DataForSEO):
// "ai agent development company" 720/mo, "ai agent development" 590,
// "ai agent development services" 480, "custom ai agent development" 110.
// 2026-11-08: led with "ai agents for business" (US 3,600/mo, $71 CPC, weakest
// page-one site 35 referring domains). Search Console 8 Aug to 6 Nov 2026 showed
// 185 impressions and 0 clicks, top non-brand queries "custom ai agent development
// services" and "ai agent development company in the usa", so both phrases stay.
// 2026-12-04 (batch 2): title leads with the category term "ai agent development
// company" (US 590/mo, buyer fit 3) and adds "US businesses" for the Search Console
// query "ai agent development company in the usa" (position 10, 90 days to 2 Dec).
// "AI agents for business" stays in the H2 and lead. One title, one description,
// used in metadata, Open Graph and Twitter.
const title = 'AI Agent Development Company for US Businesses | FactoryJet';
const description = 'AI agent development company for US businesses: custom AI agents built into your ERP, CRM, help desk and store. See one run on your own data before you sign.';
const socialImage = 'https://factoryjet.com/images/us/services/ai-agent-definition-workbench.webp';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'website', siteName: 'FactoryJet', url, title, description, locale: 'en_US', images: [{ url: socialImage, width: 1400, height: 933, alt: 'AI agent connected to documents, data, tools, and human approval' }] },
  twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: AI_AGENT_FAQS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

// Freshness signal. Bump only when the page content actually changes.
const PAGE_MODIFIED = '2026-12-04';

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${url}#webpage`,
  url,
  name: title,
  description,
  dateModified: PAGE_MODIFIED,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com', name: 'FactoryJet' },
  publisher: { '@id': ORG_ID },
  about: { '@id': `${url}#service` },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${url}#service`,
  name: 'Custom AI Agent Development',
  serviceType: 'AI agent development',
  alternateName: 'AI agents for business',
  description:
    'FactoryJet designs, builds, integrates and supports custom AI agents that work inside NetSuite, SAP, Odoo, Salesforce, HubSpot, Zendesk, Gorgias and Shopify, with human approval on decisions that matter. The client owns the code.',
  provider: { '@id': ORG_ID },
  areaServed: { '@type': 'Country', name: 'United States' },
  url,
};

export default function AiAgentDevelopmentPage() {
  return (
    <>
      <JsonLd id="ai-agent-faq-schema" data={faqSchema} />
      <JsonLd id="ai-agent-webpage-schema" data={webPageSchema} />
      <JsonLd id="ai-agent-service-schema" data={serviceSchema} />
      <BreadcrumbSchema items={breadcrumbs} />
      <SiteHeader cta={{ label: 'See a demo on my data', href: '/contact' }} />
        <StickyCtaLabel label="See a demo on my data" title="Demo first" />
      <AiAgentDevelopmentSections />
      <aside aria-label="Compare AI agent developers" className="bg-white px-6 py-8 md:px-8">
        <p className="mx-auto max-w-[1120px] font-fj-body text-base leading-relaxed text-fj-neutral-600">
          <a href="/comparisons/factoryjet-vs-azumo" className="font-semibold text-[#B23E13] underline">Compare FactoryJet and Azumo</a>;{' '}
          <a href="/comparisons/factoryjet-vs-leewayhertz" className="font-semibold text-[#B23E13] underline">compare FactoryJet and LeewayHertz</a>;{' '}
          <a href="/comparisons/factoryjet-vs-markovate" className="font-semibold text-[#B23E13] underline">compare FactoryJet and Markovate</a>.
          {' '}For pilot scope and workflow evidence, compare <a href="/comparisons/factoryjet-vs-master-of-code-global" className="font-semibold text-[#B23E13] underline">FactoryJet and Master of Code Global</a>.
        </p>
      </aside>
      <SiteFooter />
    </>
  );
}
