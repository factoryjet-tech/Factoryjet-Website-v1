import type { SiteFooterColumn } from '@/components/v2/SiteFooter';

/**
 * US-locale footer link columns.
 *
 * Rebuilt 2026-08-03, 58 links in 6 columns down to 30 in 4.
 *
 * What changed and why. Reference footers were pulled rather than guessed:
 * Anthropic ships 75 links, Stripe ~67, Linear 37. Link COUNT was never the
 * problem. Three things were, and only the first two live in this file:
 *
 *   1. A 16-item "US Cities" column reading "Austin, TX" next to "Austin SEO"
 *      next to "Charlotte SEO". That is a keyword list, not navigation, and no
 *      reference footer contains anything like it. Removed. City pages are reached
 *      from the service hubs, which is a stronger internal link.
 *   2. Duplication. "AI SEO" appeared in both the SEO and AI Services columns;
 *      E-Commerce carried 11 links including three marketplace agencies that
 *      already cross-link each other.
 *   3. (In the component) no typographic hierarchy across six identical columns.
 *
 * Before removing anything from this array, run:
 *     node scripts/footer-orphan-risk.mjs
 * It reports which footer links are the ONLY inbound internal link to their page.
 * It excludes sitemaps deliberately: a sitemap entry declares a URL, it does not
 * link to it, and counting sitemaps once made every US link look safe to cut.
 * At the last run, /colorado-springs/seo was the single US page at risk; it is
 * kept reachable from /services/seo.
 *
 * 2026-09-17: the SiteHeader dropdown panels only mount on hover, so none of their
 * links exist in the HTML crawlers receive. This footer is the crawlable path to
 * money pages. 13 menu destinations in the AI agent, ecommerce and replatforming
 * lines had no crawlable sitewide link and were added. City pages stay out on
 * purpose (see point 1).
 *
 * 2026-09-17 (later): the duplicate workflow automation page under the AI agent
 * hub was merged by 301 into /services/ai-workflow-automation (itself merged into /services/ai-automation on 2026-10-16), so the "AI
 * Workflow Automation" link below now points at the kept page directly.
 *
 * 2026-09-20 (Tier 1 content swarm): added /services/ecommerce-audit (free
 * commerce audit offer page) and /services/dtc-ecommerce-agency (DTC scaling
 * partner page) to Commerce for the same crawlable-path reason as the
 * 2026-09-17 note above.
 *
 * 2026-09-17 (wave 1 wiring): added the two new support pages
 * (/services/shopify-maintenance-services, /services/ai-agent-monitoring) and
 * renamed the Commerceflo link to "Commerceflo by FactoryJet" so the maker's
 * name sits in the sitewide crawl path.
 */
export const US_FOOTER_COLUMNS: ReadonlyArray<SiteFooterColumn> = [
  {
    heading: 'Commerce',
    links: [
      { label: 'E-Commerce Development', href: '/services/ecommerce-development' },
      { label: 'DTC Ecommerce Agency',   href: '/services/dtc-ecommerce-agency' },
      { label: 'Free Ecommerce Audit',   href: '/services/ecommerce-audit' },
      { label: 'Shopify Maintenance & Support', href: '/services/shopify-maintenance-services' },
      { label: 'Ecommerce Consulting',   href: '/ecommerce-consulting' },
      { label: 'Ecommerce Growth Agency', href: '/services/ecommerce-growth-agency' },
      { label: 'Ecommerce CRO Agency',   href: '/services/ecommerce-cro-agency' },
      { label: 'B2B E-Commerce',         href: '/b2b-ecommerce' },
      { label: 'Omnichannel Commerce',   href: '/omnichannel-commerce' },
      { label: 'Marketplace Management', href: '/marketplace-management' },
      { label: 'Replatforming',          href: '/replatforming' },
      { label: 'Headless Commerce',      href: '/headless-commerce' },
      { label: 'Agentic Commerce',       href: '/agentic-commerce' },
      { label: 'For Manufacturers',      href: '/ecommerce-for-manufacturers' },
      { label: 'Amazon Agency',          href: '/services/amazon-agency' },
      { label: 'TikTok Shop Agency',     href: '/services/tiktok-shop-agency' },
      { label: 'Walmart Marketplace Agency', href: '/services/walmart-marketplace-agency' },
      { label: 'Target Plus Marketplace',href: '/target-plus-marketplace' },
      { label: 'Faire Wholesale Agency', href: '/faire-wholesale-marketplace' },
      { label: 'Faire Alternatives',     href: '/faire-alternatives' },
      { label: 'Wayfair Marketplace',    href: '/wayfair-marketplace' },
      { label: 'Shopify Checkout Customization', href: '/services/shopify-checkout-customization' },
      { label: 'Shopify QuickBooks Integration', href: '/services/shopify-quickbooks-integration' },
      { label: 'Shopify Xero Integration', href: '/services/shopify-xero-integration' },
      { label: 'Shopify HubSpot Integration', href: '/services/shopify-hubspot-integration' },
      { label: 'WordPress Shopify Integration', href: '/services/wordpress-shopify-integration' },
      { label: 'Ecommerce ERP Integration', href: '/services/ecommerce-erp-integration' },
      { label: 'Shopify EDI Integration', href: '/services/shopify-edi-integration' },
      { label: 'Replatforming Calculator', href: '/tools/replatforming-cost-calculator' },
      { label: 'Marketplace Fee Calculator', href: '/marketplace-fee-calculator' },
      { label: 'Ecommerce Speed Calculator', href: '/ecommerce-speed-calculator' },
    ],
  },
  {
    heading: 'Platforms',
    links: [
      { label: 'Best Ecommerce Platforms',href: '/best-ecommerce-platforms' },
      { label: 'Shopify Plus vs Headless', href: '/comparisons/shopify-plus-vs-custom-headless-nextjs' },
      { label: 'Shopify vs WooCommerce',  href: '/comparisons/shopify-vs-woocommerce' },
      { label: 'Shopify Plus vs BigCommerce', href: '/comparisons/shopify-plus-vs-bigcommerce' },
      { label: 'Shopify Plus vs Magento', href: '/comparisons/shopify-plus-vs-magento' },
      { label: 'Headless vs Monolithic',  href: '/comparisons/headless-commerce-vs-monolithic' },
      { label: 'NetSuite vs QuickBooks',  href: '/comparisons/netsuite-vs-quickbooks' },
      { label: 'BigCommerce to Shopify',  href: '/replatforming/bigcommerce-to-shopify-plus' },
      { label: 'SuiteCommerce to Shopify',href: '/replatforming/netsuite-suitecommerce-to-shopify-plus' },
      { label: 'Magento to Shopify',      href: '/replatforming/magento-to-shopify' },
      { label: 'WooCommerce to Shopify',  href: '/replatforming/woocommerce-to-shopify' },
      { label: 'Salesforce CC to Shopify Plus', href: '/replatforming/salesforce-commerce-cloud-to-shopify-plus' },
      { label: 'Shopify Development',     href: '/services/shopify-development' },
      { label: 'Shopify Plus B2B',        href: '/services/shopify-plus-b2b' },
      { label: 'Magento Development',     href: '/services/magento-development' },
      { label: 'WooCommerce Development', href: '/services/woocommerce-development' },
      { label: 'BigCommerce Development', href: '/bigcommerce-development' },
      { label: 'BigCommerce B2B Edition', href: '/services/bigcommerce-b2b' },
      { label: 'Commerceflo by FactoryJet', href: '/commerceflo' },
      { label: 'WordPress Development',   href: '/services/wordpress-development' },
    ],
  },
  {
    heading: 'AI Agents & Automation',
    links: [
      { label: 'AI Consulting Services',      href: '/services/ai-consulting' },
      { label: 'AI Development Services',     href: '/services/ai-development' },
      { label: 'Custom AI Agent Development', href: '/services/ai-agent-development' },
      { label: 'Claude AI Agent Development', href: '/services/claude-ai-agent-development' },
      { label: 'AI Automation Agency',        href: '/services/ai-automation' },
      { label: 'AI Chatbot Development',      href: '/services/ai-chatbot-development' },
      { label: 'AI Integration Services',     href: '/services/ai-integration-services' },
      { label: 'Chemical & Pharma AI Agents', href: '/services/chemical-pharmaceutical-ai-agents' },
      { label: 'Ag Equipment AI Agents',      href: '/services/agriculture-equipment-ai-agents' },
      { label: 'Legal AI Agents',             href: '/services/legal-ai-agents' },
      { label: 'Automotive AI Voice Agents',  href: '/services/automotive-ai-voice-agents' },
      { label: 'ERP AI Agents',               href: '/services/erp-ai-agents' },
      { label: 'NetSuite AI Agents',          href: '/services/netsuite-ai-agents' },
      { label: 'Odoo AI Agents',              href: '/services/odoo-ai-agents' },
      { label: 'Accounts Payable Automation', href: '/services/accounts-payable-automation' },
      { label: 'Accounts Receivable Automation', href: '/services/accounts-receivable-automation' },
      { label: 'Document Intake AI Agents',   href: '/services/document-intake-ai-agents' },
      { label: 'Sales Order Automation Agents', href: '/services/sales-order-automation-ai-agents' },
      { label: 'AI Inventory Management Agents', href: '/services/ai-inventory-management-agents' },
      { label: 'Construction AI Agents',      href: '/services/construction-ai-agents' },
      { label: 'Logistics AI Agents',         href: '/services/logistics-ai-agents' },
      { label: 'Insurance AI Agents',         href: '/services/insurance-ai-agents' },
      { label: 'Financial Services AI Agents', href: '/services/financial-services-ai-agents' },
      { label: 'Manufacturing AI Agents',     href: '/services/manufacturing-ai-agents' },
      { label: 'Restaurant AI Voice Agents',  href: '/services/restaurant-ai-voice-agents' },
      { label: 'Healthcare AI Agents',        href: '/services/healthcare-ai-agents' },
      { label: 'Property Management AI Agents', href: '/services/property-management-ai-agents' },
      { label: 'DSO & Dental Group AI Agents', href: '/services/dental-support-organization-ai-agents' },
      { label: 'AI Receptionist',              href: '/services/ai-receptionist' },
      { label: 'AI Call Center Agents',       href: '/services/ai-call-center-agents' },
      { label: 'AI Customer Support Agents',  href: '/services/ai-customer-support-agents' },
      { label: 'Shopify AI Agents',           href: '/services/shopify-ai-agents' },
      { label: 'Ecommerce AI Agents',         href: '/services/ecommerce-ai-agents' },
      { label: 'AI SDR & BDR Agents',         href: '/services/ai-sdr' },
      { label: 'CRM AI Agents',               href: '/services/crm-ai-agents' },
      { label: 'AI Agent Monitoring & Support', href: '/services/ai-agent-monitoring' },
      { label: 'AI Agent ROI Calculator',     href: '/tools/ai-agent-roi-calculator' },
      { label: 'n8n vs LangChain vs CrewAI',  href: '/comparisons/n8n-vs-langchain-vs-crewai-enterprise' },
      { label: 'n8n Automation',              href: '/n8n-automation' },
      { label: 'AI SEO & Visibility',         href: '/services/ai-seo' },
      { label: 'GEO Agency',                  href: '/services/generative-engine-optimization' },
      { label: 'AI Visibility Checker',       href: '/ai-visibility-checker' },
      { label: 'Best AI Consulting Firms (USA)', href: '/blog/best-ai-consulting-firms-usa-2026' },
    ],
  },
  {
    heading: 'Services & SEO',
    links: [
      { label: 'Web Design',             href: '/services/web-design' },
      { label: 'Webflow Development',    href: '/services/webflow-development' },
      { label: 'Website Maintenance',    href: '/services/website-maintenance' },
      { label: 'SEO Services',           href: '/services/ai-seo' },
      { label: 'Technical SEO',          href: '/services/technical-seo' },
      { label: 'E-Commerce SEO',         href: '/services/ecommerce-seo' },
      { label: 'Shopify SEO',            href: '/services/shopify-seo' },
      { label: 'Local SEO',              href: '/services/local-seo' },
      { label: 'Healthcare SEO',         href: '/services/healthcare-seo' },
      { label: 'Web App Development',    href: '/services/web-application-development' },
      { label: 'All Services',           href: '/services' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About FactoryJet',   href: '/about' },
      { label: 'How we work',        href: '/how-we-work' },
      { label: 'Case Studies',       href: '/case-studies' },
      { label: 'Portfolio',          href: '/portfolio' },
      { label: 'Blog',               href: '/blog' },
      { label: 'AI Citation Study',  href: '/ai-citation-study' },
      { label: 'AI Recommendation Study', href: '/ai-recommendation-study' },
      { label: 'Glossary',           href: '/glossary' },
      { label: 'FAQ',                href: '/faq' },
      { label: 'Website Cost Guide', href: '/website-cost' },
      { label: 'Contact',            href: '/contact' },
    ],
  },
];

/** The compact footer is a curated view, not a second copy of link labels.
 * The complete array above remains server-rendered in the directory disclosure.
 * This preserves every crawlable destination, including chrome-only pages. */
function featuredLinks(paths: ReadonlyArray<string>) {
  return paths.map((href) => {
    const link = US_FOOTER_COLUMNS.flatMap((column) => column.links).find((item) => item.href === href);
    if (!link) throw new Error(`Unknown US footer destination: ${href}`);
    return link;
  });
}

export const US_FOOTER_FEATURED_COLUMNS: ReadonlyArray<SiteFooterColumn> = [
  {
    heading: 'Commerce',
    links: featuredLinks([
      '/services/ecommerce-development', '/services/dtc-ecommerce-agency',
      '/b2b-ecommerce', '/omnichannel-commerce', '/replatforming', '/services/ecommerce-audit',
    ]),
  },
  {
    heading: 'AI Agents & Automation',
    links: featuredLinks([
      '/services/ai-consulting', '/services/ai-development', '/services/ai-agent-development',
      '/services/ai-automation', '/services/ai-integration-services', '/services/erp-ai-agents',
    ]),
  },
  {
    heading: 'Services & SEO',
    links: featuredLinks([
      '/services/web-design', '/services/webflow-development', '/services/website-maintenance',
      '/services/technical-seo', '/services/ai-seo', '/services/wordpress-development',
    ]),
  },
  // Work and Insights mirror the header menus (Wave 2, 13 Nov 2026).
  {
    heading: 'Work',
    links: featuredLinks(['/case-studies', '/portfolio', '/commerceflo', '/about', '/contact']),
  },
  {
    heading: 'Insights',
    links: featuredLinks(['/blog', '/ai-citation-study', '/ai-visibility-checker', '/glossary', '/faq']),
  },
];
