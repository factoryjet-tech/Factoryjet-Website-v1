import { factoryJetAuthor, sectionArticle, SectionByline } from '@/components/SectionArticle';
import type { Metadata } from 'next';
import { Fragment, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import SiteHeader from '@/components/v2/SiteHeader';
import UsSiteFooter from '@/components/v2/UsSiteFooter';
import { canadaFooterColumns, canadaRegions, canadaLegalLinks } from '@/data/canada/footer';
import HeroInlineForm from '@/components/HeroInlineForm';
import CanadaMotion from './CanadaMotion';
import { canadaPages, canadaVisual, type CanadaPage, type CopyBlock } from '@/data/canada/content';
import './canada-devora.css';

function inline(text: string): ReactNode {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) return <a key={index} href={link[2].replace(/^https:\/\/factoryjet\.com(?=\/)/, '')}>{link[1]}</a>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

function Blocks({ blocks, groupCards = false, context = 'Page content' }: { blocks: CopyBlock[]; groupCards?: boolean; context?: string }) {
  if (groupCards && blocks.filter(block => block.kind === 'h3').length > 1) {
    const groups: CopyBlock[][] = [];
    const lead: CopyBlock[] = [];
    for (const block of blocks) {
      if (block.kind === 'h3') groups.push([block]);
      else if (groups.length) groups[groups.length - 1].push(block);
      else lead.push(block);
    }
    return <><Blocks blocks={lead} context={context} /><div className="cd-capabilities" data-scroll-stage>{groups.map((group, index) => <article className="cd-capability" key={index} data-stage-item><span className="cd-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><Blocks blocks={group} context={`${context}: ${group[0].text}`} /></article>)}</div></>;
  }
  return <>{blocks.map((block, index) => {
    if (block.kind === 'h3') return <h3 key={index}>{inline(block.text ?? '')}</h3>;
    if (block.kind === 'quote') return <blockquote key={index}>{inline(block.text ?? '')}</blockquote>;
    if (block.kind === 'ul' || block.kind === 'ol') {
      const Tag = block.kind;
      return <Tag key={index}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{inline(item)}</li>)}</Tag>;
    }
    if (block.kind === 'table') return <div className="cd-table" key={index} tabIndex={0} role="region" aria-label={`${context}: comparison table ${index + 1}`}><table><thead><tr>{block.rows?.[0]?.map((cell, cellIndex) => <th scope="col" key={cellIndex}>{inline(cell)}</th>)}</tr></thead><tbody>{block.rows?.slice(1).map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
    return <p key={index}>{inline(block.text ?? '')}</p>;
  })}</>;
}

export function canadaMetadata(page: CanadaPage): Metadata {
  const visual = canadaVisual(page);
  return {
    title: page.title, description: page.description,
    alternates: { canonical: `https://factoryjet.com${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `https://factoryjet.com${page.slug}`, siteName: 'FactoryJet', locale: 'en_CA', type: page.article ? 'article' : 'website', images: [{ url: `https://factoryjet.com${visual.src}`, alt: visual.alt }] },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images: [`https://factoryjet.com${visual.src}`] },
  };
}

export default function CanadaDevoraPage({ page }: { page: CanadaPage }) {
  const rootId = `canada-${page.id}`;
  const visual = canadaVisual(page);
  const shortName = page.title.split(' | ')[0];
  const crumbs = [{ name: 'FactoryJet', item: 'https://factoryjet.com' }, { name: 'Canada', item: 'https://factoryjet.com/ca' }, { name: shortName, item: `https://factoryjet.com${page.slug}` }];
  const pageUrl = `https://factoryjet.com${page.slug}`;
  const guide = page.sectionArticle && sectionArticle({
    pageId: `${pageUrl}#webpage`,
    url: `${pageUrl}#${page.sectionArticle.sectionId}`,
    headline: page.sectionArticle.headline,
    author: factoryJetAuthor,
    datePublished: page.sectionArticle.datePublished,
  });
  const schema = [
    ...(guide ? [
      { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: page.heading,
        mainEntity: { '@id': `${pageUrl}#service` }, hasPart: { '@id': guide['@id'] } },
      guide,
    ] : []),
    { '@context': 'https://schema.org', '@type': page.article ? 'BlogPosting' : 'Service', name: page.heading, ...(page.article ? { headline: page.heading, datePublished: page.datePublished, image: `https://factoryjet.com${visual.src}`, author: { '@type': 'Person', name: 'Bhavesh Barot', url: 'https://factoryjet.com/author/bhavesh-barot' }, publisher: { '@id': 'https://factoryjet.com/#organization' }, inLanguage: 'en-CA' } : { ...(guide ? { '@id': `${pageUrl}#service` } : {}), provider: { '@id': 'https://factoryjet.com/#organization' }, areaServed: { '@type': 'Country', name: 'Canada' } }), description: page.description, url: `https://factoryjet.com${page.slug}` },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, ...crumb })) },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.plainAnswer } })) },
  ];
  const related = canadaPages.filter(candidate => candidate.id !== page.id && candidate.article === !page.article).slice(0, 4);
  return <>
    <a className="cd-skip" href={`#${rootId}`}>Skip to main content</a>
    <SiteHeader logoHref="/ca" cta={{ label: 'Talk to us', href: '#project-brief' }} />
    <main className="cd" id={rootId} tabIndex={-1}>
      <CanadaMotion rootId={rootId} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className="cd-hero">
        <div className="cd-wrap">
          <nav className="cd-crumbs" aria-label="Breadcrumb"><a href="/ca">Canada</a><span aria-hidden="true">/</span><span>{shortName}</span></nav>
          <p className="cd-eyebrow" data-hero-rise>FactoryJet / {page.article ? 'A Canadian buyer guide' : 'Services for Canadian businesses'}</p>
          <h1 data-mask-heading>{page.heading}</h1>
          {page.article && <p className="cd-byline" data-hero-rise>By <a href="/author/bhavesh-barot">Bhavesh Barot</a> · <time dateTime={page.datePublished}>{new Date(page.datePublished!).toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time> · {Math.ceil(page.wordCount / 220)} min read</p>}
          <div className="cd-hero-lead" data-hero-rise><Blocks blocks={page.hero} context={page.heading} /></div>
          {!page.article && <div className="cd-hero-form" data-hero-rise><HeroInlineForm showLabels region="ca" source={`ca_devora_hero_${page.id}`} formId={`${rootId}-hero-form`} service={shortName} submitLabel="Discuss my project" trustText="Share the task and the systems involved. No passwords or private records." /></div>}
          <a className="cd-scroll-link" href="#page-content">Explore the details <ArrowDown size={17} aria-hidden="true" /></a>
          <figure className="cd-hero-art" data-clip-reveal><img src={visual.src} alt={visual.alt} width={1440} height={960} fetchPriority="high" decoding="async" /><figcaption>{visual.caption}</figcaption></figure>
        </div>
      </section>
      <section className="cd-intro-strip" aria-label="Explore this page"><div className="cd-wrap cd-intro-links"><span className="cd-eyebrow">In this guide</span>{page.sections.slice(0, 3).map(section => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}<a href="#buyer-questions">Buyer questions <ArrowDown size={16} aria-hidden="true" /></a></div></section>
      <div id="page-content">
        {page.sections.map((section, index) => <section className={`cd-section ${index % 3 === 1 ? 'cd-tint' : ''}`} id={section.id} key={section.id} aria-labelledby={`${rootId}-${section.id}`}>
          <div className="cd-wrap cd-pair">
            <div className="cd-aside"><div className="cd-sticky"><p className="cd-eyebrow">{String(index + 1).padStart(2, '0')} / {page.article ? 'Buying decisions' : 'The work, explained'}</p><h2 id={`${rootId}-${section.id}`} data-mask-heading>{section.title}</h2>{guide && section.id === page.sectionArticle?.sectionId && <SectionByline article={guide} />}<a className="cd-text-link" href="#project-brief">Discuss your project <ArrowUpRight size={17} aria-hidden="true" /></a></div></div>
            <div className="cd-body" data-card-reveal><Blocks blocks={section.blocks} groupCards={!page.article && index === 1} context={section.title} /></div>
          </div>
        </section>)}
      </div>
      <section className="cd-section cd-faq-section" id="buyer-questions" aria-labelledby={`${rootId}-faq`}>
        <div className="cd-wrap"><div className="cd-faq-heading"><p className="cd-eyebrow">Clarity before the next step</p><h2 id={`${rootId}-faq`} data-mask-heading>Questions you may be asking.</h2><p>Scope, handover and the decisions that matter to your business.</p></div>
          <div className="cd-faq">{page.faqs.map((faq, index) => <details key={faq.question} name={`${rootId}-faq`} open={index === 0}><summary><h3>{faq.question}</h3><span aria-hidden="true" className="cd-plus">+</span></summary><div className="cd-answer-shell"><div className="cd-answer"><Blocks blocks={faq.blocks} context={faq.question} /></div></div></details>)}</div>
        </div>
      </section>
      <section className="cd-section cd-related"><div className="cd-wrap"><p className="cd-eyebrow">Related / Keep the context</p><div className="cd-related-list">{related.map(item => <a key={item.id} href={item.slug}><span>{item.title.split(' | ')[0]}</span><ArrowUpRight size={24} aria-hidden="true" /></a>)}</div></div></section>
      <section className="cd-section cd-tint" id="project-brief" aria-labelledby={`${rootId}-brief`}><div className="cd-wrap cd-closing"><div><p className="cd-eyebrow">Bring us the brief</p><h2 id={`${rootId}-brief`} data-mask-heading>One useful next step.</h2><p>Tell us what needs to work differently, which systems are involved and the decision your team needs to make.</p><a className="cd-text-link" href="/ca">Explore Canada services <ArrowUpRight size={17} aria-hidden="true" /></a></div><div className="cd-form"><HeroInlineForm showLabels region="ca" source={`ca_devora_${page.id}`} formId={`${rootId}-final-form`} service={shortName} submitLabel="Discuss my project" trustText="Share your project brief. Keep passwords and private customer records out of this form." /></div></div></section>
    </main>
    <UsSiteFooter logoText="FactoryJet" tagline="Ecommerce and AI development for Canadian businesses." copyright="© 2026 FactoryJet" regions={canadaRegions} bottomLinks={canadaLegalLinks} currentRegion="Canada" isDark={false} showRecognition className="" columns={canadaFooterColumns} featured={canadaFooterColumns} contactLabel="Talk to us" showClients={false} recognitionHeading="Recognised on" />
  </>;
}
