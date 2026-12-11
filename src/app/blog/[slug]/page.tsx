import type { Metadata } from 'next'
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import { notFound } from 'next/navigation'
import SiteHeader from '@/components/v2/SiteHeader'
import SiteFooter from '@/components/v2/SiteFooter'
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import { AU_FOOTER_COLUMNS } from '@/data/auFooterColumns';
import { UK_FOOTER_COLUMNS } from '@/data/ukFooterColumns';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema'
import { BlogPostPage } from '@/pages/Blog/components/BlogPostPage'
import { POSTS } from '@/pages/Blog/posts'
import { blogDateISO } from '@/pages/Blog/dates'
import { getRelatedPosts, getRelatedServices } from '@/pages/Blog/relatedLinks'
import { getAuthorByName } from '@/data/authors'

// Australian guides (slug names Australia) get the AU header, footer and en_AU locale,
// so a reader arriving from an AU search stays inside the Australian site.
const isAuGuide = (slug: string) => slug.includes('australia');

// UK guides (slug carries "uk" as its own word, e.g. ai-cost-uk-2026) get the UK header and
// en_GB locale, so a reader arriving from a UK search sees UK services and the UK enquiry form.
// The footer stays the shared one: the UK footer lives in src/app/uk/sections and has not been
// checked outside the /uk pages.
const isUkGuide = (slug: string) => /(^|-)uk(-|$)/.test(slug);

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return POSTS.filter(post => !post.id.startsWith('canada-')).map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params
  const post = POSTS.find((p) => p.slug === resolvedParams.slug)

  if (!post) {
    return {
      title: 'Blog Post Not Found | FactoryJet',
    }
  }

  return {
    title: post.meta?.title || `${post.title} | FactoryJet Blog`,
    description: post.meta?.description || post.excerpt,
    authors: [{ name: post.author }],
    robots: {
      index: !post.noindex,
      follow: true,
      googleBot: {
        index: !post.noindex,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'article',
      publishedTime: blogDateISO(post.date),
      modifiedTime: blogDateISO(post.dateModified ?? post.date),
      siteName: 'FactoryJet',
      title: post.meta?.title || post.title,
      description: post.meta?.description || post.excerpt,
      url: `https://factoryjet.com/blog/${resolvedParams.slug}`,
      images: [
        {
          url: post.imageUrl?.startsWith('http') ? post.imageUrl : `https://factoryjet.com${post.imageUrl || '/og-default.png'}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: isAuGuide(resolvedParams.slug) ? 'en_AU' : isUkGuide(resolvedParams.slug) ? 'en_GB' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.meta?.title || post.title,
      description: post.meta?.description || post.excerpt,
      images: [post.imageUrl?.startsWith('http') ? post.imageUrl : `https://factoryjet.com${post.imageUrl || '/og-default.png'}`],
    },
    alternates: {
      canonical: `https://factoryjet.com/blog/${resolvedParams.slug}`,
    },
  }
}

// Generate Article JSON-LD structured data for SEO
function generateArticleJsonLd(post: typeof POSTS[0], slug: string) {
  const authorProfile = getAuthorByName(post.author)

  const authorSchema = authorProfile
    ? {
        '@type': 'Person' as const,
        name: authorProfile.name,
        url: `https://factoryjet.com/author/${authorProfile.slug}`,
        jobTitle: authorProfile.jobTitle,
        description: authorProfile.shortBio,
        sameAs: [authorProfile.linkedin, authorProfile.twitter].filter(Boolean),
        knowsAbout: authorProfile.knowsAbout,
        worksFor: {
          '@type': 'Organization' as const, '@id': 'https://factoryjet.com/#organization',
          name: 'FactoryJet',
          url: 'https://factoryjet.com',
        },
      }
    : {
        '@type': 'Person' as const,
        name: post.author,
      }

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.imageUrl?.startsWith('http') ? post.imageUrl : `https://factoryjet.com${post.imageUrl || '/og-default.png'}`,
    datePublished: blogDateISO(post.date),
    dateModified: blogDateISO(post.dateModified ?? post.date),
    author: authorSchema,
    publisher: { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://factoryjet.com/blog/${slug}`,
    },
  }
}

// Generate FAQ JSON-LD structured data for SEO (AEO optimization)
function generateFaqJsonLd(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  }
}

export default async function Page({ params }: Props) {
  const resolvedParams = await params
  const post = POSTS.find((p) => p.slug === resolvedParams.slug)

  if (!post) {
    notFound()
  }

  const articleJsonLd = generateArticleJsonLd(post, resolvedParams.slug)
  const faqJsonLd = post.faqs ? generateFaqJsonLd(post.faqs) : null

  return (
    <>
      {/* Breadcrumb Structured Data */}
      <BreadcrumbSchema items={[
        { name: 'Home', url: 'https://factoryjet.com' },
        { name: 'Blog', url: 'https://factoryjet.com/blog' },
        { name: post.title, url: `https://factoryjet.com/blog/${resolvedParams.slug}` },
      ]} />

      {/* Article Structured Data */}
      <script
        id="article-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* FAQ Structured Data (if FAQs exist) */}
      {faqJsonLd && (
        <script
          id="faq-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {isAuGuide(resolvedParams.slug)
        ? <SiteHeader locale="au" logoHref="/au" />
        : isUkGuide(resolvedParams.slug)
          ? <SiteHeader locale="gb" logoHref="/uk" />
          : <SiteHeader locale="us" />}
      <main>
      <Breadcrumbs items={[
        { name: 'Home', url: 'https://factoryjet.com' },
        { name: 'Blog', url: 'https://factoryjet.com/blog' },
        { name: post.title, url: `https://factoryjet.com/blog/${resolvedParams.slug}` },
      ]} />
        <BlogPostPage
          post={post}
          relatedPosts={getRelatedPosts(post, POSTS)}
          relatedServices={getRelatedServices(post)}
        />
      </main>
      {isAuGuide(resolvedParams.slug)
        ? <SiteFooter locale="au" linkColumns={AU_FOOTER_COLUMNS} />
        : isUkGuide(resolvedParams.slug)
          ? <SiteFooter locale="gb" linkColumns={UK_FOOTER_COLUMNS} />
          : <SiteFooter linkColumns={US_FOOTER_COLUMNS} />}
    </>
  )
}
