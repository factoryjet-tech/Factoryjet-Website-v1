import type { Metadata } from 'next'
import Breadcrumbs from '@/components/v2/Breadcrumbs'
import { notFound } from 'next/navigation'
import Link from 'next/link'

import SiteHeader from '@/components/v2/SiteHeader'
import SiteFooter from '@/components/v2/SiteFooter'
import { CALENDLY_URL } from '@/components/v2/TalkToFounder'
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import { AccidentAgentWorkflow } from '@/components/v2/CaseStudyVisuals'
import '@/components/v2/CaseStudyVisuals.css'
import '@/components/v2/CaseStudyDetail.css'

import {
  CASE_STUDIES,
  CLIENT_ENGAGEMENTS,
  getCaseStudyBySlug,
  type CaseStudy,
  type CaseStudyScreenshot,
} from '@/data/case-studies'
import { parseInlineLinks } from '@/data/case-studies/inline-links'

/**
 * Case study page, `/case-studies/{slug}/`.
 *
 * Layout approved by Bhavesh on 3 Dec 2026 from the "Case study page redesign"
 * artifact, modelled on the Devora case study template: a split hero, the whole
 * story in one 760px reading column on the warm tint, plain result cards, a
 * two-column FAQ, two related cases and one dark closing band. It replaced the
 * May 2026 ten-section layout (dot grids, glow orbs, two dark sections).
 *
 * Every section renders only when its CaseStudy field has content, so older
 * cases with fewer fields still read cleanly. Pure server component; styles in
 * src/components/v2/CaseStudyDetail.css.
 */

const WLG_SLUG = 'washington-law-group-accident-detection-agent'

type Props = {
  params: Promise<{ slug: string }>
}

// ───── Static generation ────────────────────────────────────────────────────
export async function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }))
}

// ───── Metadata ─────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cs = getCaseStudyBySlug(slug)

  if (!cs) {
    return { title: 'Case Study Not Found | FactoryJet' }
  }

  const title = cs.seoTitle ?? `${cs.headline} | FactoryJet`
  const description = cs.metaDescription ?? cs.summary
  const url = `https://factoryjet.com/case-studies/${slug}`
  const ogImage = cs.ogImageUrl?.startsWith('http')
    ? cs.ogImageUrl
    : `https://factoryjet.com${cs.ogImageUrl || '/og-default.png'}`

  return {
    title,
    description,
    robots: {
      index: !cs.noindex,
      follow: true,
      googleBot: {
        index: !cs.noindex,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      siteName: 'FactoryJet',
      title,
      description,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: cs.headline }],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

// ───── JSON-LD generators ───────────────────────────────────────────────────
function articleJsonLd(cs: CaseStudy, slug: string) {
  const image = cs.ogImageUrl?.startsWith('http')
    ? cs.ogImageUrl
    : `https://factoryjet.com${cs.ogImageUrl || '/og-default.png'}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cs.headline,
    description: cs.summary,
    image,
    datePublished: new Date(cs.publishedDate).toISOString(),
    dateModified: new Date(cs.modifiedDate ?? cs.publishedDate).toISOString(),
    author: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
    publisher: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
    about: {
      '@type': 'Organization',
      name: cs.client,
      ...(cs.clientUrl ? { url: cs.clientUrl } : {}),
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://factoryjet.com/case-studies/${slug}`,
    },
  }
}

function faqJsonLd(faqs: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

function clientOrganizationJsonLd(cs: CaseStudy, slug: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `https://factoryjet.com/case-studies/${slug}#client-organization`,
    name: cs.client,
    ...(cs.clientUrl ? { url: cs.clientUrl } : {}),
  }
}

// ───── Helpers ──────────────────────────────────────────────────────────────

/** "https://www.example.com/" becomes "example.com". A path is kept when there is one. */
function clientUrlLabel(url: string) {
  const { hostname, pathname } = new URL(url)
  return hostname.replace(/^www\./, '') + pathname.replace(/\/$/, '')
}

/**
 * One paragraph of body copy with its inline links rendered as plain <a href>.
 * Link syntax and its limits: src/data/case-studies/inline-links.ts.
 */
function renderInline(text: string) {
  return parseInlineLinks(text).map((segment, i) =>
    typeof segment === 'string' ? (
      segment
    ) : (
      <a key={i} href={segment.href} target="_blank" rel="noopener">
        {segment.text}
      </a>
    )
  )
}

function paragraphs(body?: string) {
  return (body ?? '').split('\n').map((p) => p.trim()).filter(Boolean)
}

function Paras({ body }: { body?: string }) {
  return (
    <>
      {paragraphs(body).map((p, i) => (
        <p key={i}>{renderInline(p)}</p>
      ))}
    </>
  )
}

function formatUpdated(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

type Fact = { label: string; value: string; note?: string; href?: string }

/** Hero facts: the glance tiles when a case has them, else the basics we always know. */
function heroFacts(cs: CaseStudy): Fact[] {
  const engagement = CLIENT_ENGAGEMENTS.find((entry) => entry.caseSlug === cs.slug)
  // Glance labels are stored in capitals ("URLS KEPT"); show them in sentence case.
  const ACRONYMS: Record<string, string> = { URLS: 'URLs', URL: 'URL', SKUS: 'SKUs', AI: 'AI', SEO: 'SEO', ERP: 'ERP', B2B: 'B2B', US: 'US', UK: 'UK' }
  const sentence = (label: string) =>
    label
      .split(' ')
      .map((w, i) => ACRONYMS[w.toUpperCase()] ?? (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()))
      .join(' ')
  if (cs.glanceTiles?.length) {
    const facts: Fact[] = cs.glanceTiles.slice(0, 6).map((t) => ({ label: sentence(t.label), value: t.value, note: t.note }))
    if (engagement && !facts.some((f) => f.label === 'Status')) facts.push({ label: 'Status', value: engagement.status })
    return facts
  }
  const facts: Fact[] = [{ label: 'Client', value: cs.client, note: cs.location }]
  facts.push({ label: 'Industry', value: cs.industry })
  if (cs.clientUrl) facts.push({ label: 'Website', value: clientUrlLabel(cs.clientUrl), href: cs.clientUrl })
  if (engagement) facts.push({ label: 'Status', value: engagement.status })
  return facts
}

function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl className="csd-facts">
      {facts.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd>
            {f.href ? (
              <a href={f.href} target="_blank" rel="noopener">
                {f.value}
              </a>
            ) : (
              f.value
            )}
            {f.note && <span>{f.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

// ───── Hero ─────────────────────────────────────────────────────────────────
function HeroSection({ cs }: { cs: CaseStudy }) {
  const desktop = cs.screenshots?.find((s) => s.device !== 'mobile')
  const phone = cs.screenshots?.find((s) => s.device === 'mobile')
  const image = cs.heroImage ?? (desktop ? { src: desktop.src, alt: desktop.alt, caption: desktop.caption } : undefined)
  const facts = heroFacts(cs)
  const wlg = cs.slug === WLG_SLUG

  let media: React.ReactNode
  if (wlg) {
    media = (
      <div className="csd-visual" data-visual-enhancement>
        <AccidentAgentWorkflow animated />
      </div>
    )
  } else if (image) {
    media = (
      <>
        <div className="csd-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="is-main" src={image.src} alt={image.alt} fetchPriority="high" decoding="async" />
          {phone && !cs.heroImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="is-phone" src={phone.src} alt="" aria-hidden="true" decoding="async" />
          )}
        </div>
        {image.caption && <p className="csd-credit">{image.caption}</p>}
      </>
    )
  } else {
    media = (
      <div className="csd-panel">
        <FactList facts={facts} />
      </div>
    )
  }

  return (
    <section className="csd-hero">
      <div className="csd-wrap csd-hero-grid">
        <div className="csd-hero-text">
          <Link className="csd-back" href="/case-studies">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            All case studies
          </Link>
          <h1>{cs.headline}</h1>
          {cs.tagline && <p className="csd-lede">{cs.tagline}</p>}
          <p className="csd-lede">{cs.summary}</p>
          {/* 30 Nov 2026 (ChatGPT landing fix 1): keep a contact link in the
              first screen on a 390px phone. */}
          <Link className="csd-btn" href="/contact">
            Talk to us about a project like this
          </Link>
          {(image || wlg) && <FactList facts={facts} />}
        </div>
        <div className="csd-media">{media}</div>
      </div>
    </section>
  )
}

// ───── Story column ─────────────────────────────────────────────────────────
function InShort({ cs }: { cs: CaseStudy }) {
  const snap = cs.snapshot
  if (!snap) return null
  const updated = cs.modifiedDate ?? cs.publishedDate
  const rows: Array<[string, string]> = [
    ['Client', snap.who],
    ['Problem', snap.problem],
    ['What we built', snap.built],
    ['Status', snap.status],
  ]
  return (
    <div className="csd-short">
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="csd-updated">
        Last updated <time dateTime={updated}>{formatUpdated(updated)}</time>
      </p>
    </div>
  )
}

function Screenshots({ shots }: { shots?: CaseStudyScreenshot[] }) {
  if (!shots?.length) return null
  const list = shots.slice(0, 2)
  const hasPhone = list.some((s) => s.device === 'mobile')
  const layout = list.length === 1 ? ' is-single' : hasPhone ? '' : ' is-pair'
  return (
    <div className={`csd-shots${layout}`}>
      {list.map((s) => (
        <figure key={s.src} className={s.device === 'mobile' ? 'is-phone' : undefined}>
          <div className="csd-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
          </div>
          {s.caption && <figcaption>{s.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function StorySection({ cs }: { cs: CaseStudy }) {
  const approach = paragraphs(cs.approach)
  const steps = cs.approachSteps ?? []
  const approachShown = steps.length ? approach.slice(0, 1) : approach
  const metrics = cs.resultsMetrics ?? []
  const hasNotes = metrics.some((m) => m.note)

  return (
    <section className="csd-story" aria-label={`The ${cs.client} project`}>
      <div className="csd-col">
        <InShort cs={cs} />

        {cs.challenge && (
          <>
            <h2>The challenge</h2>
            <Paras body={cs.challenge} />
          </>
        )}

        {cs.challengeList && cs.challengeList.items.length > 0 && (
          <>
            <h2>{cs.challengeList.heading}</h2>
            <ul className="csd-list">
              {cs.challengeList.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}

        {cs.testimonial ? (
          <blockquote className="csd-quote">
            <p>&ldquo;{cs.testimonial.quote}&rdquo;</p>
            <footer>
              <b>{cs.testimonial.author}</b>, {cs.testimonial.title}
            </footer>
          </blockquote>
        ) : (
          cs.challengePullQuote && (
            <div className="csd-quote">
              <p>{cs.challengePullQuote}</p>
            </div>
          )
        )}

        {cs.keyMetrics?.length > 0 && (
          <>
            <h2>Results at a glance</h2>
            <div className="csd-cards">
              {cs.keyMetrics.slice(0, 4).map((m) => (
                <div className="csd-card" key={m.label}>
                  <div className={m.value.length > 14 ? 'is-v is-long' : 'is-v'}>{m.value}</div>
                  <div className="is-l">{m.label}</div>
                  {m.note && <div className="is-n">{m.note}</div>}
                </div>
              ))}
            </div>
          </>
        )}

        {approachShown.length > 0 && (
          <>
            <h2>How we did it</h2>
            {approachShown.map((p, i) => (
              <p key={i}>{renderInline(p)}</p>
            ))}
            {steps.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <p>{renderInline(s.body)}</p>
              </div>
            ))}
          </>
        )}
      </div>

      <Screenshots shots={cs.screenshots} />

      <div className="csd-col">
        {(cs.solution || cs.techStack?.length) && (
          <>
            <h2>What we built</h2>
            <Paras body={cs.solution} />
            {cs.techStack && cs.techStack.length > 0 && (
              <p className="csd-tools">
                <b>Built with</b> {cs.techStack.join(', ')}.
              </p>
            )}
          </>
        )}

        {(cs.results || metrics.length > 0) && (
          <>
            <h2>Where it stands</h2>
            {metrics.length > 0 && (
              <div className="csd-table-box">
                <table className="csd-table">
                  <thead>
                    <tr>
                      <th scope="col">Measure</th>
                      <th scope="col">Result</th>
                      {hasNotes && <th scope="col">Detail</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {metrics.slice(0, 8).map((m) => (
                      <tr key={m.label}>
                        <td>{m.label}</td>
                        <td className="is-v">{m.value}</td>
                        {hasNotes && <td className="is-n">{m.note}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <Paras body={cs.results} />
          </>
        )}

        {cs.serviceLinks && cs.serviceLinks.length > 0 && (
          <p className="csd-services">
            <b>Services on this project:</b>{' '}
            {cs.serviceLinks.map((l, i) => (
              <span key={l.href}>
                {i > 0 && ', '}
                <Link href={l.href}>{l.label}</Link>
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  )
}

// ───── FAQ ──────────────────────────────────────────────────────────────────
function FAQSection({ cs }: { cs: CaseStudy }) {
  if (!cs.faqs?.length) return null
  return (
    <section className="csd-faq" aria-labelledby="csd-faq-h">
      <div className="csd-wrap csd-faq-grid">
        <div className="csd-faq-head">
          <h2 id="csd-faq-h">Questions about the {cs.client} project</h2>
        </div>
        <div>
          {cs.faqs.map((f) => (
            <details key={f.q}>
              <summary>
                <span data-faq-question>{f.q}</span>
                <span className="csd-pm" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

// ───── Related cases ────────────────────────────────────────────────────────
function cardImage(cs: CaseStudy) {
  if (cs.heroImage) return cs.heroImage
  const desktop = cs.screenshots?.find((s) => s.device !== 'mobile')
  // Not imageUrl: on most older cases it is a text card made for social sharing.
  return desktop ? { src: desktop.src, alt: desktop.alt } : undefined
}

function RelatedCasesSection({ current }: { current: CaseStudy }) {
  // Prefer explicit related slugs; fall back to the next cases in list order.
  let related: CaseStudy[] = []
  if (current.relatedSlugs?.length) {
    related = current.relatedSlugs
      .map((s) => CASE_STUDIES.find((cs) => cs.slug === s))
      .filter((cs): cs is CaseStudy => Boolean(cs))
      .slice(0, 2)
  }
  if (related.length < 2) {
    // Cases with a real picture first, so the two cards match.
    const fallback = CASE_STUDIES.filter(
      (cs) => cs.slug !== current.slug && !related.some((r) => r.slug === cs.slug)
    )
      .sort((a, b) => Number(Boolean(cardImage(b))) - Number(Boolean(cardImage(a))))
      .slice(0, 2 - related.length)
    related = [...related, ...fallback]
  }
  if (!related.length) return null

  return (
    <section className="csd-related" aria-labelledby="csd-rel-h">
      <div className="csd-wrap">
        <div className="csd-related-head">
          <h2 id="csd-rel-h">More case studies</h2>
          <Link href="/case-studies">All case studies</Link>
        </div>
        <div className="csd-rel">
          {related.map((r) => {
            const img = cardImage(r)
            return (
              <Link key={r.slug} href={`/case-studies/${r.slug}`}>
                {img && (
                  <div className="csd-rel-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
                  </div>
                )}
                <div className="csd-rel-t">
                  <h3>{r.client}</h3>
                  <p>{r.tagline || r.headline}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ───── Closing band ─────────────────────────────────────────────────────────
function ClosingSection({ cs }: { cs: CaseStudy }) {
  return (
    <section className="csd-cta" aria-labelledby="csd-cta-h">
      <div className="csd-wrap">
        <h2 id="csd-cta-h">Planning a project like this?</h2>
        <p>
          {cs.ctaTeaser ??
            'Tell us what you are trying to build. Every discovery call is run by our founder, Bhavesh.'}
        </p>
        <div className="csd-cta-row">
          <a className="csd-btn" href={CALENDLY_URL} target="_blank" rel="noopener">
            Book a 30-minute call
          </a>
          <Link className="csd-btn is-ghost" href="/contact">
            Send a written brief
          </Link>
        </div>
      </div>
    </section>
  )
}

// ───── Page ─────────────────────────────────────────────────────────────────
export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const cs = getCaseStudyBySlug(slug)
  if (!cs) notFound()

  const articleSchema = articleJsonLd(cs, slug)
  const faqSchema = cs.faqs?.length ? faqJsonLd(cs.faqs) : null
  const clientSchema = clientOrganizationJsonLd(cs, slug)
  const crumbs = [
    { name: 'Home', url: 'https://factoryjet.com' },
    { name: 'Case Studies', url: 'https://factoryjet.com/case-studies' },
    { name: cs.headline, url: `https://factoryjet.com/case-studies/${slug}` },
  ]

  return (
    <>
      <BreadcrumbSchema items={crumbs} />
      <script
        id="case-study-article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          id="case-study-faq-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        id="case-study-localbiz-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clientSchema) }}
      />

      <SiteHeader />
      <main className="csd" data-case-visual={slug === WLG_SLUG ? slug : undefined}>
        <Breadcrumbs items={crumbs} />
        <HeroSection cs={cs} />
        <StorySection cs={cs} />
        <FAQSection cs={cs} />
        <RelatedCasesSection current={cs} />
        <ClosingSection cs={cs} />
      </main>
      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  )
}
