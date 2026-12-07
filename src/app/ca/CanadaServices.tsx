import { ArrowUpRight } from 'lucide-react';

type ServiceGroup = { group: string; items: { href: string; t: string }[] };
const CHAPTERS = [
  { title: 'Commerce', subtitle: 'Storefront to back office', description: 'Shopify and WooCommerce stores, B2B portals and ERP connections. Built around Canadian taxes, CAD and USD, and the way your customers buy.', image: '/images/ca/proof/mannik-20261207.webp', alt: 'Mannik WooCommerce store homepage captured on 7 December 2026', caption: 'Mannik / WooCommerce' },
  { title: 'AI systems', subtitle: 'Advice, agents and automation', description: 'Find where AI pays off, then build agents that work with your data. Orders, appointments and customer questions, with a person in control where it matters.', caption: 'Illustrative workflow / Human approval' },
  { title: 'Web & search', subtitle: 'Publish and be found', description: 'WordPress your team can edit, with content and technical foundations for search engines and AI answers. Your next update shouldn’t need a developer.', image: '/images/ca/proof/impulse-branding-20261207.webp', alt: 'Impulse Branding Solutions website captured on 7 December 2026', caption: 'Impulse Branding Solutions / Website + SEO' },
];

export default function CanadaServices({ groups }: { groups: ServiceGroup[] }) {
  return (
    <section className="section ca-services" id="services" aria-labelledby="ca-services-title">
      <div className="wrap ca-services-layout">
        <div className="ca-services-intro"><div className="eyebrow">02 / What we build</div><h2 id="ca-services-title">Stores.<br />Systems.</h2><p>Commerce, AI and web development. Choose what your business needs now; build on it when you’re ready.</p><a className="ca-text-link" href="#finalcta">Let’s talk about your project ↗</a></div>
        <div className="ca-service-list">
          {CHAPTERS.map((chapter, index) => <details className="ca-service-item" key={chapter.title} open={index === 0}>
            <summary><span className="ca-service-number">0{index + 1}</span><span className="ca-service-name">{chapter.title}<small>{chapter.subtitle}</small></span><span className="ca-service-thumbnail" aria-hidden="true">{chapter.image ? <img src={chapter.image} alt="" width={1440} height={960} loading="lazy" decoding="async" /> : <span className="ca-mini-flow"><span>IN</span><i>→</i><b>AI</b><i>→</i><span>YOU</span></span>}</span><span className="ca-service-toggle" aria-hidden="true">+</span></summary>
            <div className="ca-service-expanded"><p>{chapter.description}</p><figure>{chapter.image ? <img src={chapter.image} alt={chapter.alt} width={1440} height={960} loading="lazy" decoding="async" /> : <div className="ca-ai-diagram"><div><span>01 / Input</span><b>Purchase order</b><small>Email + attachment</small></div><span aria-hidden="true">↓</span><div className="ca-ai-core"><span>02 / Agent</span><b>Read. Check. Prepare.</b><small>Your products, pricing and availability</small></div><span aria-hidden="true">↓</span><div><span>03 / Review</span><b>You approve the next step.</b><small>A draft order, ready for a person</small></div></div>}<figcaption>{chapter.caption}</figcaption></figure><ul className="ca-service-links">{groups[index].items.map(service => <li key={service.href}><a href={service.href}>{service.t}<ArrowUpRight size={17} aria-hidden="true" /></a></li>)}</ul></div>
          </details>)}
        </div>
      </div>
    </section>
  );
}
