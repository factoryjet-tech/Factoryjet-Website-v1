import { dynamicCities, getCityBySlug } from '@/data/uk'
import { notFound } from 'next/navigation'
import CityHubPage from '@/lib/uk-pages/city-hub'
import { getCityDepth } from '@/data/countries/gb/cityDepth'

export async function generateStaticParams() {
  return dynamicCities.map(city => ({ city: city.slug }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ city: string }>
}) {
  const { city: citySlug } = await params
  const city = getCityBySlug(citySlug)

  if (!city) return {}

  const url = `https://factoryjet.com/uk/${city.slug}`
  // Per-city overrides live in cityDepth.ts. Since Wave 4 (30 Nov 2026) all 15
  // template cities set copy.metaTitle; the fallback below only covers a city
  // added later without its own copy block.
  const copy = getCityDepth(city.slug)?.copy
  const title =
    copy?.metaTitle ?? `Web Design & Digital Agency in ${city.name} | FactoryJet`
  const description =
    copy?.metaDescription ??
    `FactoryJet serves ${city.name} businesses with web design, AI websites, ecommerce, SEO, and AI agents. Fixed written scope, and you own the code. Free consultation.`

  return {
    title,
    description,
    // Own Open Graph block: without it, every city inherited the /uk homepage's
    // og:url, title and description from src/app/uk/metadata.ts (Ahrefs, 2026-11-25).
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      siteName: 'FactoryJet',
      locale: 'en_GB',
      images: [
        {
          url: '/images/uk/hero-uk.webp',
          width: 1200,
          height: 630,
          alt: `FactoryJet, web design and digital agency serving ${city.name}`,
        },
      ],
    },
    alternates: {
      canonical: url,
      // These 15 city pages are UK-only: there is no India or US twin to point
      // at, so en-GB and x-default both resolve to the page itself. Do NOT
      // import hreflangMap here, which describes the multi-market service hubs.
      // Before this, all 15 shipped zero hreflang tags at all.
      languages: {
        'en-GB': url,
        'x-default': url,
      },
    },
  }
}

export default async function Page({
  params
}: {
  params: Promise<{ city: string }>
}) {
  const { city: citySlug } = await params
  const city = getCityBySlug(citySlug)

  if (!city) notFound()

  return <CityHubPage city={city} />
}
