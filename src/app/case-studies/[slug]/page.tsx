import type { Metadata } from 'next'
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import { notFound } from 'next/navigation'
import Link from 'next/link'

import SiteHeader from '@/components/v2/SiteHeader'
import SiteFooter from '@/components/v2/SiteFooter'
import Heading from '@/components/v2/Heading'
import FAQ from '@/components/v2/FAQ'
import TalkToFounder from '@/components/v2/TalkToFounder'
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns'
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import {
  AccidentAgentWorkflow,
  CaseStudyHeroVisual,
  CaseStudyScreenshotGallery,
  CaseVisualIcon,
  VISUAL_CASE_SLUGS,
} from '@/components/v2/CaseStudyVisuals'
import '@/components/v2/CaseStudyVisuals.css'

import {
  CASE_STUDIES,
  CLIENT_ENGAGEMENTS,
  getCaseStudyBySlug,
  type CaseStudy,
  type CaseStudyMetric,
  type CaseStudyGlanceTile,
  type CaseStudyScreenshot,
  type CaseStudySnapshot,
  type CaseStudyServiceLink,
} from '@/data/case-studies'
import { parseInlineLinks } from '@/data/case-studies/inline-links'

/**
 * Case Study Visual Template — `/case-studies/{slug}/`.
 *
 * 10-section layout per audit-current-state/26_case_study_mockup_and_repositioning_2026-05-28.md
 * "Visual template mockup". Dark/light rhythm: hero light → at-a-glance cream
 * → challenge dark → approach light → solution cream → results dark
 * → testimonial light → CTA cream → related light → FAQ cream.
 *
 * Every section gracefully degrades when its CaseStudy field is undefined,
 * so cases can ship progressively as interview data lands.
 *
 * Pure server component — no `'use client'`. Native HTML/CSS only.
 * v2 tokens: orange #F05A28, cream #FAFAF7, charcoal #0F0F12. No blue.
 */

const ORANGE = '#F05A28'
const ORANGE_DEEP = '#C94A1A'
// Body-size link text on white and cream. #C94A1A is 4.49:1 on cream, just under AA.
const ORANGE_LINK = '#B23E13'
const CHARCOAL = '#0F0F12'
const CREAM = '#FAFAF7'
const EXACO_SLUG = 'exaco-shopify-quickbooks-enterprise'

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

// ───── Section helpers ──────────────────────────────────────────────────────

/** Orange eyebrow used at the top of every section. */
function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className="font-fj-mono text-[11px] font-bold uppercase"
      style={{ letterSpacing: '0.14em', color: dark ? ORANGE : ORANGE_DEEP }}
    >
      {children}
    </p>
  )
}

/** "https://www.example.com/" becomes "example.com". A path is kept when there is one. */
function clientUrlLabel(url: string) {
  const { hostname, pathname } = new URL(url)
  return hostname.replace(/^www\./, '') + pathname.replace(/\/$/, '')
}

/**
 * One paragraph of body copy with its inline links rendered as plain <a href>.
 * Link syntax and its limits: src/data/case-studies/inline-links.ts.
 */
function renderInline(text: string, dark = false) {
  return parseInlineLinks(text).map((segment, i) =>
    typeof segment === 'string' ? (
      segment
    ) : (
      <a
        key={i}
        href={segment.href}
        target="_blank"
        rel="noopener"
        className="font-medium underline underline-offset-2"
        style={{ color: dark ? ORANGE : ORANGE_LINK }}
      >
        {segment.text}
      </a>
    )
  )
}

/** Crystal card — v2 "premium" surface used for KPI tiles + result cards. */
function CrystalCard({
  children,
  dark = false,
  className = '',
}: {
  children: React.ReactNode
  dark?: boolean
  className?: string
}) {
  if (dark) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/10 p-6 ${className}`.trim()}
        style={{
          backgroundColor: 'rgba(255,255,255,0.03)',
          backgroundImage:
            'radial-gradient(ellipse 100% 80% at 20% 0%, rgba(240,90,40,0.10) 0%, transparent 65%)',
        }}
      >
        {children}
      </div>
    )
  }
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-black/[0.08] bg-white p-6 ${className}`.trim()}
      style={{
        backgroundImage:
          'radial-gradient(ellipse 100% 80% at 20% 0%, rgba(240,90,40,0.04) 0%, transparent 65%)',
        boxShadow: '0 1px 2px rgba(15,15,18,0.04), 0 4px 16px rgba(15,15,18,0.04)',
      }}
    >
      {children}
    </div>
  )
}

// ───── SECTION 1 — HERO ─────────────────────────────────────────────────────
function HeroSection({ cs }: { cs: CaseStudy }) {
  const exaco = cs.slug === EXACO_SLUG
  const engagement = CLIENT_ENGAGEMENTS.find((entry) => entry.caseSlug === cs.slug)
  const stats = cs.heroStats ?? []
  const enhanced = VISUAL_CASE_SLUGS.has(cs.slug)
  const accidentAgent = cs.slug === 'washington-law-group-accident-detection-agent'
  return (
    <section
      className="cs-hero relative overflow-hidden py-14 md:py-20"
      style={{
        backgroundColor: CREAM,
        backgroundImage: [
          'radial-gradient(circle 380px at -60px -80px, rgba(240,90,40,0.14) 0%, rgba(240,90,40,0.05) 55%, transparent 72%)',
          'radial-gradient(circle, rgba(15,15,18,0.09) 1px, transparent 1px)',
        ].join(', '),
        backgroundSize: '100%, 22px 22px',
      }}
    >
      {/* Bottom shimmer separator */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(240,90,40,0.22) 30%, rgba(240,90,40,0.22) 70%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT, eyebrow + headline + tagline + stats */}
          <div className="lg:col-span-7">
            <Eyebrow>Case Study · {cs.category ?? cs.industry}</Eyebrow>
            <Heading as="h1" size="hero" className="mt-4 text-fj-ink">
              {cs.headline}
            </Heading>
            {engagement && (
              <p className="mt-4 font-fj-mono text-sm text-[#C94A1A]">
                {engagement.status}
              </p>
            )}
            {cs.tagline && (
              <p
                className="mt-5 max-w-[620px] font-fj-body text-fj-neutral-600"
                style={{ fontSize: '1.125rem', lineHeight: 1.6 }}
              >
                {cs.tagline}
              </p>
            )}

            {/* 30 Nov 2026 (ChatGPT landing fix 1): on a 390px phone the first
                contact option sat ~1,500px down (the Calendly card). This puts a
                plain link to /contact in the first screen. Same style as the
                TalkToFounder compact button. */}
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-fj-body text-sm font-semibold text-white transition-all hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: ORANGE_LINK,
                boxShadow: '0 4px 16px rgba(178,62,19,0.25), 0 1px 3px rgba(178,62,19,0.15)',
                outlineColor: ORANGE,
              }}
            >
              Talk to us about a project like this
            </Link>

            {enhanced && <div className="csv-hero-mobile" data-visual-enhancement>{accidentAgent ? <AccidentAgentWorkflow animated /> : <CaseStudyHeroVisual cs={cs} />}</div>}

            {/* Hero maxi-stats row (3) */}
            {stats.length > 0 && (
              <div className="mt-10 grid gap-6 border-t border-black/[0.08] pt-8"
                style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>
                {stats.slice(0, 3).map((s, i) => (
                  <div key={i} style={{ minWidth: 0 }}>
                    <p
                      className="fj-display font-fj-display font-bold tracking-[-0.025em]"
                      style={{ color: ORANGE, fontSize: s.value.length > 8 ? 'clamp(1.25rem, 2vw, 1.75rem)' : 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.2, overflowWrap: 'anywhere' }}
                    >
                      {s.value}
                    </p>
                    <p className="mt-2 font-fj-body text-[12px] sm:text-[13px] leading-[1.45] text-fj-neutral-600">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT, client logo + meta */}
          <div className="lg:col-span-5">
            {enhanced && <div className="csv-hero-desktop" data-visual-enhancement>{accidentAgent ? <div className="mb-6"><AccidentAgentWorkflow animated /></div> : <CaseStudyHeroVisual cs={cs} />}</div>}
            <div
              className="cs-hero-meta flex h-full min-h-[260px] flex-col justify-between rounded-2xl border border-black/[0.08] bg-white p-7"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse 100% 80% at 80% 10%, rgba(240,90,40,0.06) 0%, transparent 65%)',
              }}
            >
              <div>
                <p
                  className="font-fj-mono text-[10px] font-bold uppercase"
                  style={{ letterSpacing: '0.16em', color: 'rgba(15,15,18,0.45)' }}
                >
                  Client
                </p>
                <div className="mt-3 flex items-center gap-4">
                  {cs.clientLogoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cs.clientLogoUrl}
                      alt={`${cs.client} logo`}
                      width={64}
                      height={64}
                      className="h-12 w-12 rounded-lg object-contain"
                    />
                  ) : (
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-lg text-white"
                      style={{
                        background: `linear-gradient(135deg, ${CHARCOAL} 0%, ${ORANGE} 100%)`,
                        fontFamily: 'var(--font-clash-display), serif',
                        fontWeight: 700,
                      }}
                      aria-hidden="true"
                    >
                      {cs.client.charAt(0)}
                    </div>
                  )}
                  <p className="fj-display font-fj-display text-[1.5rem] font-semibold text-fj-ink">
                    {cs.client}
                  </p>
                </div>
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-y-4 gap-x-6">
                <div>
                  <dt className="font-fj-mono text-[10px] font-bold uppercase text-fj-neutral-400" style={{ letterSpacing: '0.14em' }}>
                    Industry
                  </dt>
                  <dd className="mt-1 font-fj-body text-[0.9375rem] font-medium text-fj-ink">{cs.industry}</dd>
                </div>
                {cs.location && (
                  <div>
                    <dt className="font-fj-mono text-[10px] font-bold uppercase text-fj-neutral-400" style={{ letterSpacing: '0.14em' }}>
                      Location
                    </dt>
                    <dd className="mt-1 font-fj-body text-[0.9375rem] font-medium text-fj-ink">{cs.location}</dd>
                  </div>
                )}
                {cs.clientUrl && (
                  <div className="col-span-2">
                    <dt className="font-fj-mono text-[10px] font-bold uppercase text-fj-neutral-400" style={{ letterSpacing: '0.14em' }}>
                      Website
                    </dt>
                    <dd className="mt-0.5 font-fj-body text-[0.9375rem] font-medium" style={{ overflowWrap: 'anywhere' }}>
                      <a
                        href={cs.clientUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-block py-0.5 underline underline-offset-2"
                        style={{ color: ORANGE_LINK }}
                      >
                        {clientUrlLabel(cs.clientUrl)}
                      </a>
                    </dd>
                  </div>
                )}
                {cs.services?.length > 0 && (
                  <div className="col-span-2">
                    <dt className="font-fj-mono text-[10px] font-bold uppercase text-fj-neutral-400" style={{ letterSpacing: '0.14em' }}>
                      Services
                    </dt>
                    <dd className={accidentAgent ? 'csv-service-map mt-2' : 'mt-2 flex flex-wrap gap-1.5'}>
                      {cs.services.map((s, i) => (
                        <span
                          key={s}
                          className="inline-flex items-center rounded-full px-2.5 py-1 font-fj-body text-[11px] font-medium"
                          style={{ background: 'rgba(240,90,40,0.08)', color: ORANGE_DEEP }}
                        >
                          {accidentAgent && <CaseVisualIcon kind={i} />}
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>

        {/* Pinned founder card at hero bottom */}
        {!exaco && <div className="cs-hero-founder mt-12">
          <TalkToFounder
            variant="compact"
            theme="light"
            mailtoSubject={`About the ${cs.client} case study`}
          />
        </div>}
      </div>
    </section>
  )
}

// ───── SECTION 1b — IN SHORT (answer-first summary) ─────────────────────────
function formatUpdated(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function SnapshotSection({ cs }: { cs: CaseStudy }) {
  const snap: CaseStudySnapshot | undefined = cs.snapshot
  if (!snap) return null
  const updated = cs.modifiedDate ?? cs.publishedDate
  const rows: Array<[string, string]> = [
    ['Client', snap.who],
    ['Problem', snap.problem],
    ['What we built', snap.built],
    ['Status', snap.status],
  ]
  return (
    <section className="cs-snapshot bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="max-w-[820px]">
          <Eyebrow>In short</Eyebrow>
          <Heading as="h2" size="h3" className="mt-4 text-fj-ink">
            The {cs.client} project in four lines.
          </Heading>
          <p className="mt-5 font-fj-body text-fj-neutral-600" style={{ fontSize: '1.0625rem', lineHeight: 1.7 }}>
            {cs.summary}
          </p>
          <dl className="mt-8 divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {rows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-6">
                <dt
                  className="font-fj-mono text-[11px] font-bold uppercase sm:col-span-3 sm:pt-1"
                  style={{ letterSpacing: '0.14em', color: ORANGE_DEEP }}
                >
                  {label}
                </dt>
                <dd className="font-fj-body text-fj-ink sm:col-span-9" style={{ fontSize: '1rem', lineHeight: 1.65 }}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-fj-mono text-[12px] text-fj-neutral-600">
            Last updated <time dateTime={updated}>{formatUpdated(updated)}</time>
          </p>
        </div>
      </div>
    </section>
  )
}

// ───── SECTION 8b — SERVICES USED (light) ───────────────────────────────────
function ServiceLinksSection({ links, client }: { links?: CaseStudyServiceLink[]; client: string }) {
  if (!links?.length) return null
  return (
    <section className="cs-services bg-fj-cream py-12 md:py-16">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="max-w-[760px]">
          <Eyebrow>Services on this project</Eyebrow>
          <Heading as="h2" size="h3" className="mt-4 text-fj-ink">
            The services behind the {client} work.
          </Heading>
          <ul className="mt-6 space-y-3">
            {links.map((l) => (
              <li key={l.href} className="font-fj-body" style={{ fontSize: '1.0625rem', lineHeight: 1.6 }}>
                <Link
                  href={l.href}
                  className="font-semibold underline underline-offset-2"
                  style={{ color: ORANGE_LINK }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

// ───── SECTION 2 — AT A GLANCE ──────────────────────────────────────────────
function AtAGlanceSection({ tiles }: { tiles: CaseStudyGlanceTile[] }) {
  if (!tiles?.length) return null
  return (
    <section className="cs-glance bg-fj-cream py-14 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="mb-10 max-w-[640px]">
          <Eyebrow>At a glance</Eyebrow>
          <Heading as="h2" size="h3" className="mt-4 text-fj-ink">
            The vitals.
          </Heading>
        </div>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.slice(0, 6).map((t, i) => (
            <li key={i}>
            <CrystalCard className="h-full">
              <p
                className="font-fj-mono text-[10px] font-bold uppercase"
                style={{ letterSpacing: '0.16em', color: 'rgba(15,15,18,0.45)' }}
              >
                {t.label}
              </p>
              <p style={{ overflowWrap: 'anywhere' }} className="fj-display font-fj-display mt-3 text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.015em] text-fj-ink md:text-[1.625rem]">
                {t.value}
              </p>
              {t.note && (
                <p className="mt-2 font-fj-body text-[13px] leading-[1.5] text-fj-neutral-600">
                  {t.note}
                </p>
              )}
            </CrystalCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ───── SECTION 3 — CHALLENGE (dark) ─────────────────────────────────────────
function ChallengeSection({ body, pullQuote }: { body: string; pullQuote?: string }) {
  if (!body) return null
  return (
    <section
      className="cs-challenge relative overflow-hidden py-14 md:py-20"
      style={{
        backgroundColor: CHARCOAL,
        backgroundImage: [
          'radial-gradient(circle, rgba(255,255,255,0.045) 1px, transparent 1px)',
          'linear-gradient(135deg, #060D1F 0%, #0F0F12 45%, #0D0818 100%)',
        ].join(', '),
        backgroundSize: '28px 28px, 100% 100%',
      }}
    >
      {/* Orange aurora orb left */}
      <div
        className="pointer-events-none absolute"
        style={{
          left: '-10%',
          top: '15%',
          width: '620px',
          height: '620px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(240,90,40,0.18) 0%, transparent 65%)',
          filter: 'blur(48px)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="mb-10 max-w-[700px]">
          <Eyebrow dark>The Challenge</Eyebrow>
          <Heading as="h2" size="h3" className="mt-4" style={{ color: CREAM }}>
            The problem to solve.
          </Heading>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div
              className="font-fj-body"
              style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: 'rgba(250,250,247,0.82)' }}
            >
              {body.split('\n').filter(Boolean).map((p, i) => (
                <p key={i} className={i > 0 ? 'mt-5' : ''}>
                  {renderInline(p, true)}
                </p>
              ))}
            </div>
          </div>
          {pullQuote && (
            <aside className="lg:col-span-5">
              <div
                className="relative rounded-2xl border border-white/10 p-7"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  backgroundImage:
                    'radial-gradient(ellipse 100% 80% at 20% 0%, rgba(240,90,40,0.10) 0%, transparent 65%)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-2 font-fj-display"
                  style={{ fontSize: '4rem', color: ORANGE, lineHeight: 1, opacity: 0.55 }}
                >
                  &ldquo;
                </span>
                <p
                  className="fj-display font-fj-display relative"
                  style={{
                    fontSize: '1.625rem',
                    lineHeight: 1.35,
                    fontStyle: 'italic',
                    color: CREAM,
                    paddingTop: '1.5rem',
                  }}
                >
                  {pullQuote}
                </p>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  )
}

// ───── SECTION 4 — APPROACH (light) ─────────────────────────────────────────
function ApproachSection({ body, techStack }: { body: string; techStack?: string[] }) {
  if (!body) return null
  return (
    <section className="cs-approach bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="mb-10 max-w-[700px]">
          <Eyebrow>Our Approach</Eyebrow>
          <Heading as="h2" size="h3" className="mt-4 text-fj-ink">
            How we approached it.
          </Heading>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div
              className="font-fj-body text-fj-neutral-600"
              style={{ fontSize: '1.0625rem', lineHeight: 1.7 }}
            >
              {body.split('\n').filter(Boolean).map((p, i) => (
                <p key={i} className={i > 0 ? 'mt-5' : ''}>
                  {renderInline(p)}
                </p>
              ))}
            </div>
          </div>
          {techStack && techStack.length > 0 && (
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-black/[0.08] bg-fj-cream p-7">
                <p
                  className="font-fj-mono text-[10px] font-bold uppercase"
                  style={{ letterSpacing: '0.16em', color: ORANGE_DEEP }}
                >
                  Tech Stack
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {techStack.map((t) => (
                    <li
                      key={t}
                      className="inline-flex items-center rounded-full border border-black/[0.08] bg-white px-3 py-1.5 font-fj-body text-[13px] font-medium text-fj-ink"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  )
}

// ───── SECTION 5 — SOLUTION (cream) ─────────────────────────────────────────
function SolutionSection({
  body,
  screenshots,
  visualSlug,
}: {
  body: string
  screenshots?: CaseStudyScreenshot[]
  visualSlug?: string
}) {
  if (!body && !screenshots?.length) return null
  return (
    <section className="cs-solution bg-fj-cream py-14 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="mb-10 max-w-[760px]">
          <Eyebrow>What We Built</Eyebrow>
          <Heading as="h2" size="h3" className="mt-4 text-fj-ink">
            What we built.
          </Heading>
        </div>

        {body && (
          <div
            className="mb-12 max-w-[760px] font-fj-body text-fj-neutral-600"
            style={{ fontSize: '1.0625rem', lineHeight: 1.7 }}
          >
            {body.split('\n').filter(Boolean).map((p, i) => (
              <p key={i} className={i > 0 ? 'mt-5' : ''}>
                {renderInline(p)}
              </p>
            ))}
          </div>
        )}

        {visualSlug === 'washington-law-group-accident-detection-agent' && <div data-visual-enhancement><AccidentAgentWorkflow /></div>}
        {visualSlug && screenshots?.length ? <CaseStudyScreenshotGallery screenshots={screenshots} /> : screenshots && screenshots.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {screenshots.slice(0, 5).map((s, i) => {
              const isMobile = s.device === 'mobile'
              return (
                <figure
                  key={i}
                  className={`relative overflow-hidden rounded-2xl border border-black/[0.08] bg-white ${
                    !isMobile && i === 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div
                    className="relative w-full"
                    style={{
                      aspectRatio: isMobile ? '9 / 16' : '16 / 10',
                      background: '#F5F5F2',
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.src}
                      alt={s.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {s.caption && (
                    <figcaption className="border-t border-black/[0.06] px-5 py-3 font-fj-body text-[13px] leading-[1.5] text-fj-neutral-600">
                      {s.caption}
                    </figcaption>
                  )}
                </figure>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

// ───── SECTION 6 — RESULTS (dark) ───────────────────────────────────────────
function ResultsSection({
  body,
  headlineMetric,
  resultsMetrics,
  visualSlug,
}: {
  body?: string
  headlineMetric?: CaseStudyMetric
  resultsMetrics?: CaseStudyMetric[]
  visualSlug?: string
}) {
  if (!headlineMetric && !resultsMetrics?.length && !body) return null
  return (
    <section
      className="cs-results relative overflow-hidden py-14 md:py-20"
      style={{
        backgroundColor: CHARCOAL,
        backgroundImage: [
          'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
          'linear-gradient(135deg, #060D1F 0%, #0F0F12 45%, #0D0818 100%)',
        ].join(', '),
        backgroundSize: '28px 28px, 100% 100%',
      }}
    >
      {/* Aurora orb right */}
      <div
        className="pointer-events-none absolute"
        style={{
          right: '-8%',
          top: '20%',
          width: '640px',
          height: '640px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(240,90,40,0.18) 0%, transparent 65%)',
          filter: 'blur(56px)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="mb-10 max-w-[700px]">
          <Eyebrow dark>Results</Eyebrow>
          <Heading as="h2" size="h3" className="mt-4" style={{ color: CREAM }}>
            Results and where it stands.
          </Heading>
        </div>

        {/* Huge headline metric */}
        {headlineMetric && (
          <div className="mb-14 border-y border-white/10 py-10">
            <p
              className="fj-display font-fj-display font-bold leading-none tracking-[-0.035em]"
              style={{ color: ORANGE, fontSize: headlineMetric.value.length > 12 ? 'clamp(1.75rem, 4vw, 3.5rem)' : 'clamp(2.5rem, 7vw, 6rem)', lineHeight: 1.15, overflowWrap: 'anywhere' }}
            >
              {headlineMetric.value}
            </p>
            <p
              className="mt-5 max-w-[640px] font-fj-body font-medium"
              style={{ fontSize: '1.125rem', color: 'rgba(250,250,247,0.82)' }}
            >
              {headlineMetric.label}
              {headlineMetric.note && (
                <span className="block mt-2 text-[0.9375rem]" style={{ color: 'rgba(250,250,247,0.55)' }}>
                  {headlineMetric.note}
                </span>
              )}
            </p>
          </div>
        )}

        {/* 5-6 metric crystal cards */}
        {resultsMetrics && resultsMetrics.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resultsMetrics.slice(0, 6).map((m, i) => (
              <CrystalCard key={i} dark>
                {visualSlug && <div className="csv-metric-icon" data-visual-enhancement><CaseVisualIcon kind={i} /></div>}
                <p
                  className="fj-display font-fj-display font-bold leading-none tracking-[-0.025em]"
                  style={{ color: ORANGE, fontSize: 'clamp(1.25rem, 2.5vw, 2rem)', lineHeight: 1.2, overflowWrap: 'anywhere' }}
                >
                  {m.value}
                </p>
                <p
                  className="mt-3 font-fj-body"
                  style={{ fontSize: '0.9375rem', lineHeight: 1.55, color: 'rgba(250,250,247,0.85)' }}
                >
                  {m.label}
                </p>
                {m.note && (
                  <p
                    className="mt-2 font-fj-body text-[12px] leading-[1.5]"
                    style={{ color: 'rgba(250,250,247,0.55)' }}
                  >
                    {m.note}
                  </p>
                )}
              </CrystalCard>
            ))}
          </div>
        )}

        {body && (
          <div
            className="mt-12 max-w-[760px] font-fj-body"
            style={{ fontSize: '1.0625rem', lineHeight: 1.7, color: 'rgba(250,250,247,0.82)' }}
          >
            {body.split('\n').filter(Boolean).map((p, i) => (
              <p key={i} className={i > 0 ? 'mt-5' : ''}>
                {renderInline(p, true)}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// ───── SECTION 7 — TESTIMONIAL (light) ──────────────────────────────────────
function TestimonialSection({ t }: { t: CaseStudy['testimonial'] }) {
  if (!t) return null
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[920px] px-6 md:px-8">
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-4 -top-6 font-fj-display"
            style={{ fontSize: '7rem', color: ORANGE, lineHeight: 1, opacity: 0.18 }}
          >
            &ldquo;
          </span>
          <blockquote
            className="fj-display font-fj-display relative text-fj-ink"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 1.875rem)',
              lineHeight: 1.4,
              fontStyle: 'italic',
            }}
          >
            {t.quote}
          </blockquote>

          <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-black/[0.08] pt-7">
            {t.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={t.photoUrl}
                alt={t.author}
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-full text-white font-fj-display font-semibold text-xl"
                style={{ background: `linear-gradient(135deg, ${CHARCOAL} 0%, ${ORANGE} 100%)` }}
              >
                {t.author.charAt(0)}
              </div>
            )}
            <div className="flex-1">
              <p className="font-fj-body text-[1.0625rem] font-semibold text-fj-ink">{t.author}</p>
              <p className="mt-0.5 font-fj-body text-[0.9375rem] text-fj-neutral-600">{t.title}</p>
            </div>
            {t.companyLogoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={t.companyLogoUrl}
                alt=""
                className="h-8 w-auto opacity-70"
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ───── SECTION 8 — TALK TO FOUNDER (full banner) ────────────────────────────
function FounderBannerSection({ teaser }: { teaser?: string }) {
  return (
    <TalkToFounder
      variant="full"
      theme="light"
      eyebrow="Want results like this?"
      bio={
        teaser
          ? `${teaser} Hi, I'm Bhavesh, founder of FactoryJet. I run every discovery call myself, so by minute 10 we already know whether what you need pays for itself, and how fast.`
          : undefined
      }
    />
  )
}

// ───── SECTION 9 — RELATED CASES (light) ────────────────────────────────────
function RelatedCasesSection({ current }: { current: CaseStudy }) {
  // Prefer explicit related slugs; fall back to next 2 cases by date.
  let related: CaseStudy[] = []
  if (current.relatedSlugs?.length) {
    related = current.relatedSlugs
      .map((s) => CASE_STUDIES.find((cs) => cs.slug === s))
      .filter((cs): cs is CaseStudy => Boolean(cs))
      .slice(0, 2)
  }
  if (related.length < 2) {
    const fallback = CASE_STUDIES.filter(
      (cs) => cs.slug !== current.slug && !related.some((r) => r.slug === cs.slug)
    ).slice(0, 2 - related.length)
    related = [...related, ...fallback]
  }
  if (!related.length) return null

  return (
    <section className="cs-related bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1120px] px-6 md:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Related Cases</Eyebrow>
            <Heading as="h2" size="h3" className="mt-4 text-fj-ink">
              Related case studies.
            </Heading>
          </div>
          <Link
            href="/case-studies"
            className="font-fj-body text-[0.9375rem] font-semibold hover:underline"
            style={{ color: ORANGE_DEEP }}
          >
            All case studies →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {related.map((r) => {
            const stat = r.heroStats?.[0] ?? r.keyMetrics?.[0]
            return (
              <Link
                key={r.slug}
                href={`/case-studies/${r.slug}`}
                className="group block"
              >
                <CrystalCard className="h-full transition-transform group-hover:-translate-y-0.5">
                  <p
                    className="font-fj-mono text-[11px] font-bold uppercase"
                    style={{ letterSpacing: '0.14em', color: ORANGE_DEEP }}
                  >
                    {r.category ?? r.industry}
                  </p>
                  <p className="fj-display font-fj-display mt-3 text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.015em] text-fj-ink">
                    {r.headline}
                  </p>
                  <p className="mt-3 font-fj-body text-[15px] leading-[1.6] text-fj-neutral-600">
                    {r.summary}
                  </p>
                  {stat && (
                    <div className="mt-6 flex flex-col items-start gap-3 border-t border-black/[0.06] pt-5">
                      <p
                        className="fj-display font-fj-display font-bold leading-none tracking-[-0.025em]"
                        style={{ color: ORANGE, fontSize: '1.5rem', overflowWrap: 'anywhere', maxWidth: '100%' }}
                      >
                        {stat.value}
                      </p>
                      <p className="font-fj-body text-[13px] leading-[1.4] text-fj-neutral-600">
                        {stat.label}
                      </p>
                    </div>
                  )}
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-fj-body text-[0.875rem] font-medium text-fj-ink">
                      Read case study
                    </span>
                    <span aria-hidden="true" className="font-fj-body text-[18px] font-medium" style={{ color: ORANGE }}>
                      →
                    </span>
                  </div>
                </CrystalCard>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ───── SECTION 10 — FAQ (cream) ─────────────────────────────────────────────
function FAQSection({ faqs, client, enhanced = false }: { faqs: CaseStudy['faqs']; client: string; enhanced?: boolean }) {
  if (!faqs?.length) return null
  const content = (
    <FAQ
      eyebrow="Frequently asked"
      headline={`Questions about the ${client} project.`}
      items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
    />
  )
  return enhanced ? <div className="csv-faq">{content}</div> : content
}

// ───── PAGE ─────────────────────────────────────────────────────────────────
export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const cs = getCaseStudyBySlug(slug)
  if (!cs) notFound()
  const visualSlug = VISUAL_CASE_SLUGS.has(slug) ? slug : undefined
  const exaco = slug === EXACO_SLUG

  const articleSchema = articleJsonLd(cs, slug)
  const faqSchema = cs.faqs?.length ? faqJsonLd(cs.faqs) : null
  const clientSchema = clientOrganizationJsonLd(cs, slug)

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://factoryjet.com' },
          { name: 'Case Studies', url: 'https://factoryjet.com/case-studies' },
          { name: cs.headline, url: `https://factoryjet.com/case-studies/${slug}` },
        ]}
      />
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
      {clientSchema && (
        <script
          id="case-study-localbiz-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clientSchema) }}
        />
      )}

      <SiteHeader />
      <main className={exaco ? 'cs-exaco' : visualSlug ? 'cs-visual' : undefined} data-case-visual={visualSlug}>
      {exaco && <style>{`
        .cs-exaco .cs-hero { padding-top:32px; padding-bottom:32px; }
        .cs-exaco .cs-hero .font-fj-mono,
        .cs-exaco .cs-solution .font-fj-mono,
        .cs-exaco .cs-services .font-fj-mono,
        .cs-exaco .cs-related .font-fj-mono { color:#B23E13 !important; }
      `}</style>}
      <Breadcrumbs items={[
          { name: 'Home', url: 'https://factoryjet.com' },
          { name: 'Case Studies', url: 'https://factoryjet.com/case-studies' },
          { name: cs.headline, url: `https://factoryjet.com/case-studies/${slug}` },
        ]} />
        <HeroSection cs={cs} />
        <SnapshotSection cs={cs} />
        <AtAGlanceSection tiles={cs.glanceTiles ?? []} />
        <ChallengeSection body={cs.challenge} pullQuote={cs.challengePullQuote} />
        <ApproachSection body={cs.approach} techStack={cs.techStack} />
        <SolutionSection body={cs.solution} screenshots={cs.screenshots} visualSlug={visualSlug} />
        <ResultsSection
          body={cs.results}
          headlineMetric={cs.headlineMetric}
          resultsMetrics={cs.resultsMetrics}
          visualSlug={visualSlug}
        />
        <TestimonialSection t={cs.testimonial} />
        {exaco ? <TalkToFounder
          variant="full"
          theme="light"
          eyebrow="Discuss a similar project"
          bio="I run FactoryJet's discovery calls. Send your store and accounting requirements before the call."
          mailtoSubject="About the Exaco case study"
        /> : <FounderBannerSection teaser={cs.ctaTeaser} />}
        <ServiceLinksSection links={cs.serviceLinks} client={cs.client} />
        <RelatedCasesSection current={cs} />
        <FAQSection faqs={cs.faqs} client={cs.client} enhanced={Boolean(visualSlug)} />
      </main>
      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  )
}
