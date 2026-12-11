import records from './pages.json';

export type CopyBlock = { kind: string; text?: string; items?: string[]; rows?: string[][] };
export type CanadaPage = {
  id: string; slug: string; title: string; description: string; heading: string;
  hero: CopyBlock[]; sections: { id: string; title: string; blocks: CopyBlock[] }[];
  faqs: { question: string; blocks: CopyBlock[]; plainAnswer: string }[];
  sectionArticle?: { headline: string; datePublished: string; sectionId: string };
  article: boolean; wordCount: number; datePublished?: string;
};
export const canadaPages = records as CanadaPage[];
export const findCanadaPage = (path: string) => canadaPages.find(page => page.slug === path);

export { canadaVisual } from './visual';
