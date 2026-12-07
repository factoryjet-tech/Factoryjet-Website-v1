import { ArrowUpRight } from 'lucide-react';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

// Customer selection supplied by Bhavesh, 7 Dec 2026. No outcome figures inferred.
const CUSTOMERS = [
  { name: 'European Garden', domain: 'europeangarden.com', href: 'https://europeangarden.com/' },
  { name: 'Shop Holistico', domain: 'shopholistico.com', href: 'https://shopholistico.com/' },
  { name: 'Holistico Consulting', domain: 'consultholistico.com', href: 'https://consultholistico.com/' },
  { name: 'Mannik', domain: 'mannik.co.uk', href: 'https://mannik.co.uk/' },
  { name: 'Impulse Branding Solutions', domain: 'impulsebranding.in', href: 'https://impulsebranding.in/' },
  { name: 'Yadav Entrance Automation', domain: 'yadaventranceautomation.com', href: 'https://yadaventranceautomation.com/' },
  { name: 'CadenceWorks', domain: 'cadenceworks.com', href: 'https://www.cadenceworks.com/' },
  { name: 'Alertmi', domain: 'alertmi.com', href: 'https://alertmi.com/' },
  { name: 'Akanksha Barot', domain: 'akankshabarot.com', href: 'https://akankshabarot.com/' },
  { name: 'Formative Concepts', domain: 'formativeconcepts.com', href: 'https://formativeconcepts.com/' },
];

const PROJECTS = [
  {
    name: 'European Garden', client: 'Exaco', image: 'european-garden',
    scope: 'Shopify + QuickBooks Enterprise',
    description: 'A Shopify storefront connected to QuickBooks Enterprise. The store and accounting link are both live.',
    caseHref: '/case-studies/exaco-shopify-quickbooks-enterprise', site: 'https://europeangarden.com/',
    alt: 'European Garden homepage captured on 7 December 2026, with its Gifts for the gardener seasonal collection',
  },
  {
    name: 'Shop Holistico', client: 'Whole-food supplements', image: 'shopholistico',
    scope: 'Custom Shopify theme + subscriptions',
    description: 'A custom theme, subscription plans and landing pages for a whole-food supplement brand.',
    caseHref: '/case-studies/shopholistico-shopify-store', site: 'https://shopholistico.com/',
    alt: 'Shop Holistico homepage captured on 7 December 2026, with its whole-food vitamin D product and pink storefront design',
  },
  {
    name: 'Impulse Branding Solutions', client: 'Signage & fit-outs', image: 'impulse-branding',
    scope: 'Website + ongoing SEO',
    description: 'A website built around the company’s signage, fit-out and civil works services.',
    caseHref: '/case-studies/impulse-branding-migration', site: 'https://impulsebranding.in/',
    alt: 'Impulse Branding Solutions homepage captured on 7 December 2026, showing its civil works and signage services',
  },
];

export default function CanadaProof() {
  return (
    <section className="ca-proof" id="work" aria-labelledby="ca-proof-title">
      <div className="ca-proof-strip"><div className="wrap"><p>Real businesses.<br /><b>Work you can explore.</b></p><a className="ca-round-link" href="#ca-proof-title" aria-label="Explore selected work">↗</a><span>Stores, websites<br />and the systems behind them.</span><div className="ca-proof-rating"><span aria-hidden="true">★★★★★</span><ClutchRatingLink prefix="" showReviewCount={false} /></div></div></div>
      <div className="wrap section">
        <div className="ca-section-top"><div><div className="eyebrow">Selected FactoryJet work</div><h2 id="ca-proof-title">Take a<br />closer look.</h2></div><p>Visit the stores. Explore the websites. Read what we built and how the pieces connect.</p><span className="ca-year">©26</span></div>
        <div className="ca-proof-projects">
          {PROJECTS.map((project, index) => (
            <article key={project.image} className="ca-proof-project">
              <div className="ca-proof-caption"><span className="ca-project-number">0{index + 1} / Selected work</span><h3><a href={project.caseHref}>{project.name}</a></h3><p>{project.description}</p><dl><div><dt>Business</dt><dd>{project.client}</dd></div><div><dt>Built by FactoryJet</dt><dd>{project.scope}</dd></div></dl><div className="ca-proof-actions"><a className="ca-project-button" href={project.caseHref}>View project <ArrowUpRight size={18} aria-hidden="true" /></a><a href={project.site} target="_blank" rel="noopener noreferrer">Live website <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></div></div>
              <a href={project.caseHref} className="ca-proof-picture" aria-label={`Read the ${project.name} case study`}><img src={`/images/ca/proof/${project.image}-20261207.webp`} width={1440} height={960} alt={project.alt} loading="lazy" decoding="async" sizes="(max-width: 767px) calc(100vw - 48px), 60vw" /><span className="ca-proof-picture-link" aria-hidden="true"><ArrowUpRight size={22} /></span></a>
            </article>
          ))}
        </div>
        <div className="ca-proof-customer-heading"><h3>In good company.</h3><span>Selected FactoryJet customers</span></div>
        <ul className="ca-proof-customers" aria-label="Selected FactoryJet customers">
          {CUSTOMERS.map(customer => <li key={customer.domain}><a href={customer.href} target="_blank" rel="noopener noreferrer"><span>{customer.name}</span><span className="ca-proof-domain"><span title={customer.domain}>{customer.domain}</span><ArrowUpRight size={13} aria-hidden="true" /></span><span className="sr-only"> (opens in a new tab)</span></a></li>)}
        </ul>
        <p className="ca-proof-footnote">Homepage snapshots captured 7 December 2026. Visit each website for its latest version.</p>
      </div>
    </section>
  );
}
