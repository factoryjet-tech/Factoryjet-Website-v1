import type { BlogPost } from '@/lib/legacy-pages/Blog/data.types';
import catalog from './catalog.json';
import { canadaVisual } from './visual';

export const canadaBlogPosts: BlogPost[] = catalog.filter(page => page.article).map(page => ({
  id: `canada-${page.id}`,
  slug: page.slug.replace('/blog/', ''),
  title: page.heading,
  excerpt: page.description,
  category: /ai|receptionist/.test(page.id) ? 'Emerging Tech' : 'E-Commerce Development',
  author: 'Bhavesh Barot',
  date: new Date(page.datePublished!).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
  readTime: `${Math.ceil(page.wordCount / 220)} min read`,
  imageUrl: canadaVisual(page).src,
  imageAlt: canadaVisual(page).alt,
  meta: { title: page.title, description: page.description },
}));
