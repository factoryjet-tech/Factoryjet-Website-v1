import type { Metadata } from 'next';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import HeroInlineForm from '@/components/HeroInlineForm';
import FAQ, { type FAQItem } from './FAQ';

export interface ComparisonData {
  firm: string;
  datePublished: string;
  dateModified?: string;
  path: string;
  title: string;
  description: string;
  headline: string;
  buyer: string;
  service: 'E-commerce' | 'AI Agent Development' | 'SEO';
  comparedOn?: { iso: string; label: string };
  formTrustText?: string;
  decision: string;
  answer: string;
  rows: ReadonlyArray<{ topic: string; factoryjet: string; competitor: string; source?: string }>;
  competitorFit: ReadonlyArray<string>;
  factoryjetFit: ReadonlyArray<string>;
  questions: ReadonlyArray<string>;
  faqs: ReadonlyArray<FAQItem>;
  sources: ReadonlyArray<{ label: string; url: string }>;
  links: ReadonlyArray<{ label: string; url: string }>;
}

export function comparisonMetadata(data: ComparisonData): Metadata {
  const url = `https://factoryjet.com${data.path}`;
  return {
    title: { absolute: data.title },
    description: data.description,
    alternates: { canonical: url },
    openGraph: {
      title: data.title,
      description: data.description,
      url,
      type: 'website',
      images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet' }],
    },
    twitter: { card: 'summary', title: data.title, description: data.description },
  };
}

export default function ComparisonPage({ data }: { data: ComparisonData }) {
  const url = `https://factoryjet.com${data.path}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: data.headline, description: data.description,
        mainEntity: { '@id': `${url}#article` } },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@id': url },
        headline: data.headline,
        datePublished: data.datePublished,
        dateModified: data.dateModified ?? data.datePublished,
        description: data.description,
        author: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet' },
        publisher: { '@id': 'https://factoryjet.com/#organization' },
      },
      { '@type': 'FAQPage', mainEntity: data.faqs.map(({ question, answer }) => ({
        '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
      })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://factoryjet.com/' },
        { '@type': 'ListItem', position: 2, name: `FactoryJet vs ${data.firm}`, item: url },
      ] },
    ],
  };
  return (
    <>
      <SiteHeader locale="us" />
      <main className="fj-comparison">
        <style>{`
          .fj-comparison{background:#fff;color:#14110F;font-family:var(--font-inter),sans-serif;line-height:1.7}
          .fj-comparison *{box-sizing:border-box}
          .fj-comparison .cmp-wrap{max-width:1200px;margin:auto;padding:0 24px}
          .fj-comparison a{color:#A63710;text-decoration:underline;text-underline-offset:4px}
          .fj-comparison a:focus-visible,.fj-comparison .cmp-table:focus-visible{outline:2px solid #A63710;outline-offset:5px}
          .fj-comparison h1,.fj-comparison h2,.fj-comparison h3{font-family:var(--font-plus-jakarta),sans-serif;font-weight:800;letter-spacing:-.03em;line-height:1.15}
          .fj-comparison h1{font-size:clamp(32px,4vw,54px);margin:14px 0 20px;max-width:850px}
          .fj-comparison h2{font-size:clamp(26px,3vw,38px);margin:0 0 24px}
          .fj-comparison p{margin:0 0 20px;color:#46403B}
          .fj-comparison .cmp-eyebrow{font:12px var(--font-geist-mono),monospace;letter-spacing:.08em;color:#A63710;text-transform:uppercase}
          .fj-comparison .cmp-breadcrumb{padding-top:20px;font-size:13px;color:#46403B}
          .fj-comparison .cmp-hero{background:#FAFAF7;padding-bottom:36px;border-bottom:1px solid #E7DED6}
          .fj-comparison .cmp-hero-grid{display:grid;grid-template-columns:7fr 5fr;gap:64px;padding-top:28px;align-items:center}
          .fj-comparison .cmp-lead{font-size:18px;max-width:660px}
          .fj-comparison .cmp-note{border-top:3px solid #F05A28;padding:24px 0 0;margin:0;color:#46403B}
          .fj-comparison .cmp-note strong{display:block;font-family:var(--font-plus-jakarta),sans-serif;font-size:24px;line-height:1.3;color:#14110F;margin-bottom:12px}
          .fj-comparison .cmp-section{padding:64px 0;border-bottom:1px solid #E7DED6}
          .fj-comparison .cmp-answer{font-size:21px;max-width:880px}
          .fj-comparison .cmp-table{overflow-x:auto;border:1px solid #E7DED6;border-radius:8px}
          .fj-comparison table{width:100%;min-width:740px;border-collapse:collapse;table-layout:fixed;font-size:15px}
          .fj-comparison caption{text-align:left;padding:16px;color:#46403B;background:#FFF8F5;font-size:14px}
          .fj-comparison th,.fj-comparison td{padding:20px;text-align:left;vertical-align:top;border-bottom:1px solid #E7DED6;overflow-wrap:anywhere}
          .fj-comparison th:first-child{width:23%}.fj-comparison thead th{font-family:var(--font-plus-jakarta),sans-serif;font-size:18px}
          .fj-comparison td:nth-child(2),.fj-comparison thead th:nth-child(2){background:#FFF8F5}
          .fj-comparison .cmp-source{display:block;margin-top:10px;font-size:13px}
          .fj-comparison .cmp-split{display:grid;grid-template-columns:4fr 8fr;gap:64px}
          .fj-comparison .cmp-questions{margin:0;padding-left:22px;max-width:900px}
          .fj-comparison .cmp-questions li{padding:0 0 18px 8px;color:#46403B}
          .fj-comparison .cmp-sources{list-style:none;padding:0;display:grid;gap:12px;overflow-wrap:anywhere}
          .fj-comparison .cmp-related{display:flex;flex-wrap:wrap;gap:16px 32px}
          .fj-comparison #final-cta{scroll-margin-top:110px}
          .fj-comparison #faq p{color:#46403B}
          .fj-comparison #faq{background:#fff}
          @media(max-width:767px){
            .fj-comparison .cmp-wrap{padding:0 20px}
            .fj-comparison .cmp-hero-grid,.fj-comparison .cmp-split{grid-template-columns:1fr;gap:24px}
            .fj-comparison .cmp-hero-grid{padding-top:22px}
            .fj-comparison .cmp-hero{padding-bottom:24px}
            .fj-comparison .cmp-lead{font-size:16px;margin-bottom:0}
            .fj-comparison h1{font-size:32px;margin:10px 0 16px}
            .fj-comparison .cmp-note{display:none}
            .fj-comparison .cmp-section{padding:40px 0}
            .fj-comparison .cmp-answer{font-size:18px}
          }
        `}</style>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <section className="cmp-hero" aria-labelledby="comparison-title">
          <div className="cmp-wrap">
            <nav className="cmp-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / FactoryJet vs {data.firm}</nav>
            <div className="cmp-hero-grid">
              <div>
                <span className="cmp-eyebrow">Supplier comparison · Published <time dateTime={data.datePublished}>{new Date(data.datePublished).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time></span>
                <h1 id="comparison-title">{data.headline}</h1>
                <p className="cmp-lead">{data.buyer}</p>
                <HeroInlineForm region="us" source={`comparison_${data.path.split('-vs-')[1]}_hero`} service={data.service} submitLabel="Discuss my project" trustText={data.formTrustText ?? 'Send the systems and workflow you need to connect. Each phase is scoped and priced before work starts.'} />
              </div>
              <aside className="cmp-note"><strong>{data.decision}</strong>Start with a project that matches yours. Check the platform, the work delivered and the contract terms before comparing quotes.</aside>
            </div>
          </div>
        </section>
        <div className="cmp-wrap">
          <section className="cmp-section" aria-labelledby="short-answer"><p className="cmp-eyebrow">The decision</p><h2 id="short-answer">Which firm fits your project?</h2><p className="cmp-answer">{data.answer}</p></section>
          <section className="cmp-section" aria-labelledby="comparison-facts">
            <h2 id="comparison-facts">Compare the published scope</h2>
            <p style={{ fontSize: 14 }}>On a phone, scroll the table sideways to compare both firms.</p>
            <div className="cmp-table" role="region" aria-label={`FactoryJet and ${data.firm} comparison table`} tabIndex={0}>
              <table><caption>{data.comparedOn ? `Sources checked on ${data.comparedOn.label}.` : 'Sources checked on 1 December 2026 and reviewed on 2 December 2026.'} Supplier descriptions are self-published. Where terms remain unverified, ask for them in writing.</caption>
                <thead><tr><th scope="col">What to check</th><th scope="col">FactoryJet</th><th scope="col">{data.firm}</th></tr></thead>
                <tbody>{data.rows.map(row => <tr key={row.topic}><th scope="row">{row.topic}</th><td>{row.factoryjet}</td><td>{row.competitor}{row.source && <a className="cmp-source" href={row.source} rel="nofollow noopener">{data.firm} source</a>}</td></tr>)}</tbody>
              </table>
            </div>
            <p style={{ marginTop: 16, fontSize: 14 }}>FactoryJet project evidence is limited to the work described below. <a href="https://factoryjet.com/how-we-work">Read our ownership and support terms</a>.</p>
          </section>
          <section className="cmp-section cmp-split"><h2>When {data.firm} is the better fit</h2><div>{data.competitorFit.map(p => <p key={p}>{p}</p>)}</div></section>
          <section className="cmp-section cmp-split"><h2>When FactoryJet is the better fit</h2><div>{data.factoryjetFit.map(p => <p key={p}>{p}</p>)}</div></section>
          <section className="cmp-section"><h2>What to ask either firm before signing</h2><ol className="cmp-questions">{data.questions.map(q => <li key={q}>{q}</li>)}</ol></section>
        </div>
        <FAQ headline={`Questions about FactoryJet vs ${data.firm}`} items={data.faqs} categories={[{ key: 'decision', label: 'Your buying decision' }]} animate={false} bgClassName="bg-white" />
        <div className="cmp-wrap">
          <section className="cmp-section" aria-labelledby="sources-title"><h2 id="sources-title">Sources and disclosure</h2><p>Compared using public information as of {data.comparedOn?.label ?? '1 December 2026'}. {data.comparedOn ? 'FactoryJet wrote this comparison and lists itself first.' : 'FactoryJet wrote this comparison.'}</p><p>These sources describe each supplier’s offer. They do not establish your project’s result. The firms are independent; this page does not imply an endorsement.</p><ul className="cmp-sources">{data.sources.map(s => <li key={s.url}><a href={s.url} rel={new URL(s.url).hostname === 'factoryjet.com' ? undefined : 'nofollow noopener'}>{s.label}</a></li>)}</ul></section>
          <section className="cmp-section" id="final-cta"><h2>Check the service behind the comparison</h2><div className="cmp-related">{data.links.map(s => <a href={s.url} key={s.url}>{s.label}</a>)}</div><p style={{ marginTop: 24 }}><a href="#comparison-title">Discuss your project with FactoryJet</a></p></section>
        </div>
      </main>
      <SiteFooter locale="us" />
    </>
  );
}
