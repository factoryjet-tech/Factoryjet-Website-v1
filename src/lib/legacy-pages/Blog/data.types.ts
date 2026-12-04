import React from 'react';
import type { ModalRegion, ModalVariant } from '@/context/ContactModalContext';

export interface FAQItem {
  q: string;
  a: string;
}

/**
 * A next step written for one post. When set, the mid-article CTA shows this copy, a button
 * that opens the lead form and a link to the closest service page, instead of the generic copy.
 */
export interface BlogPostCta {
  eyebrow?: string;
  heading: string;
  body: string;
  /** Label of the button that opens the lead form. */
  button: string;
  serviceHref: string;
  serviceLabel: string;
  /** Lead form region. Defaults to 'us'. */
  region?: ModalRegion;
  /** Lead form service list. Defaults to 'ai'; ecommerce posts use 'default' (E-Commerce first). */
  modalVariant?: ModalVariant;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string;
  /** Optional last-updated date (same format as `date`). Falls back to `date`. */
  dateModified?: string;
  readTime: string;
  imageUrl: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  isFeatured?: boolean;
  content?: React.ReactNode;
  keyTakeaways?: string[];
  /** One-sentence answer shown directly under the H1, before the lead form, so readers and AI
   *  crawlers meet the answer first. Plain text, 40 to 60 words. Leave unset to show nothing. */
  quickAnswer?: string;
  faqs?: FAQItem[];
  hideExcerptOnPage?: boolean;
  /** Keep the post live but out of the index: robots noindex,follow, dropped from the sitemap. */
  noindex?: boolean;
  /** Topic-matched mid-article CTA. Leave unset for the generic one. */
  cta?: BlogPostCta;
  meta?: {
    title: string;
    description: string;
  };
}

export type Category = 
  | 'All' 
  | 'Web Design & Strategy' 
  | 'E-Commerce Development' 
  | 'Maintenance & Security' 
  | 'Emerging Tech';