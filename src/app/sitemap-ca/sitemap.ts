import type { MetadataRoute } from 'next'
import { getFileLastMod } from '@/lib/sitemap-helpers'

export const dynamic = 'force-static'

const SITE_URL = 'https://factoryjet.com'

/**
 * Canada sitemap. Added 2026-12-06 with the first Canada pages.
 *
 * Research: pipeline/research/CA-MARKET-RESEARCH-2026-12-06.md (179 Canadian SERPs,
 * 45 locations, 88 AI assistant answers). Wave 1 builds AI and ecommerce pages first,
 * because those Canadian SERPs mostly have no map pack and weak incumbents.
 *
 * Add a slug here only in the same commit that ships its page: a sitemap or nav link
 * to a page that does not exist yet gets a 404 cached by Google (stale-404 trap).
 */
const SERVICE_PAGES = ['ai-consulting', 'ai-automation', 'shopify-development', 'ai-receptionist', 'ecommerce-development', 'ai-development', 'wordpress-development', 'toronto'] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/ca`,
      lastModified: getFileLastMod('src/app/ca/page.tsx'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...SERVICE_PAGES.map((slug) => ({
      url: `${SITE_URL}/ca/${slug}`,
      lastModified: getFileLastMod(`src/app/ca/${slug}/page.tsx`),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),
  ]
}
