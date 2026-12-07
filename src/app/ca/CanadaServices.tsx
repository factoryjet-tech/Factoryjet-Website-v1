import { ArrowUpRight, Check, FileText, Globe2, MousePointer2, Search } from 'lucide-react';

type ServiceGroup = { group: string; items: { href: string; t: string }[] };

function ServiceLinks({ items }: { items: ServiceGroup['items'] }) {
  return (
    <ul className="ca-service-links">
      {items.map((service) => <li key={service.href}><a href={service.href}>{service.t}<ArrowUpRight size={17} aria-hidden="true" /></a></li>)}
    </ul>
  );
}

export default function CanadaServices({ groups }: { groups: ServiceGroup[] }) {
  return (
    <section className="section ca-services" id="services" aria-labelledby="ca-services-title">
      <div className="wrap">
        <div className="section-head plat-head">
          <div><div className="eyebrow">Services for Canada</div><h2 id="ca-services-title">Commerce, AI and web. <br />One team.</h2></div>
          <p>From the first storefront to the systems behind it. Choose what your business needs now; build on it when you’re ready.</p>
        </div>

        <article className="ca-service-chapter ca-commerce" aria-labelledby="ca-commerce-title">
          <div className="ca-service-copy">
            <div className="ca-service-kicker"><span>01 / Commerce</span><span>Storefront to back office</span></div>
            <h3 id="ca-commerce-title">Built to sell. <br />Connected to run.</h3>
            <p>Shopify and WooCommerce stores, B2B portals and ERP connections. Built around Canadian taxes, CAD and USD, and the way your customers buy.</p>
            <ServiceLinks items={groups[0].items} />
          </div>
          <figure className="ca-commerce-art">
            <div className="ca-store-window">
              <div className="ca-window-bar"><span className="ca-window-dots"><i /><i /><i /></span><span>mannik.co.uk</span><Globe2 size={12} /></div>
              <img src="/images/ca/proof/mannik-20261207.webp" alt="Mannik WooCommerce store homepage captured on 7 December 2026, showing its promotional merchandise catalogue" width={1440} height={960} loading="lazy" decoding="async" />
            </div>
            <div className="ca-store-detail" aria-hidden="true"><span className="ca-detail-symbol"><Check size={19} /></span><div><b>WooCommerce storefront</b><span>Promotional merchandise, online.</span></div></div>
            <figcaption>Selected FactoryJet work <span>Mannik · WooCommerce</span></figcaption>
          </figure>
        </article>

        <article className="ca-service-chapter ca-ai" aria-labelledby="ca-ai-title">
          <figure className="ca-ai-art">
            <div className="ca-workflow" aria-hidden="true">
              <div className="ca-workflow-top"><span className="ca-small-dot" />Your systems. Your AI.</div>
              <div className="ca-workflow-input"><FileText size={23} /><div><b>Purchase order received</b><span>Email + attachment</span></div><span className="ca-step-mark">01</span></div>
              <div className="ca-workflow-line" />
              <div className="ca-agent-core"><span className="ca-agent-mark">FJ</span><div><b>Read. Check. Prepare.</b><span>Agent checks the order against your data.</span></div></div>
              <div className="ca-workflow-line" />
              <div className="ca-approval"><div className="ca-approval-heading"><span>Draft sales order</span><span>For review</span></div><div className="ca-approval-row"><span>Customer &amp; products</span><Check size={16} /></div><div className="ca-approval-row"><span>Pricing &amp; availability</span><Check size={16} /></div><div className="ca-approval-action"><span className="ca-person">You</span><b>A person approves the next step.</b></div></div>
            </div>
            <figcaption>Illustrative workflow <span>People stay in control</span></figcaption>
          </figure>
          <div className="ca-service-copy">
            <div className="ca-service-kicker"><span>02 / Artificial intelligence</span><span>From advice to execution</span></div>
            <h3 id="ca-ai-title">Less repeat work. <br />More human judgement.</h3>
            <p>Find where AI pays off, then build agents that work with your data. Orders, appointments and customer questions, with a person in control where it matters.</p>
            <ServiceLinks items={groups[1].items} />
          </div>
        </article>

        <article className="ca-service-chapter ca-web" aria-labelledby="ca-web-title">
          <div className="ca-service-copy">
            <div className="ca-service-kicker"><span>03 / Web &amp; search</span><span>Publish. Be found.</span></div>
            <h3 id="ca-web-title">A site you can run. <br />A business people find.</h3>
            <p>WordPress your team can edit, with content and technical foundations for search engines and AI answers. Your next update shouldn’t need a developer.</p>
            <ServiceLinks items={groups[2].items} />
          </div>
          <figure className="ca-web-art">
            <div className="ca-publish-window" aria-hidden="true">
              <div className="ca-publish-toolbar"><span><span className="ca-wordpress-mark">W</span> Your website</span><span className="ca-published"><Check size={13} />Published</span></div>
              <div className="ca-publish-canvas"><div className="ca-edit-label">Make it yours.</div><div className="ca-edit-line" /><div className="ca-edit-line ca-edit-line-short" /><div className="ca-edit-image"><img src="/images/home/home-unified-commerce-model.webp" width={1400} height={934} loading="lazy" decoding="async" alt="" /></div><span className="ca-edit-cursor"><MousePointer2 size={18} />Your team</span></div>
            </div>
            <div className="ca-search-note" aria-hidden="true"><Search size={20} /><div><b>From search to your site.</b><span>Clear content. Crawlable pages.</span></div></div>
            <figcaption>WordPress + AI search <span>Built for your next update</span></figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
