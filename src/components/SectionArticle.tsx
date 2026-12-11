import { FOUNDER_ID, ORG_ID, ORG_NAME, SITE_URL } from '@/data/organization';

export const factoryJetAuthor = { '@type': 'Organization', '@id': ORG_ID, name: ORG_NAME, url: SITE_URL };
export const founderAuthor = {
  '@type': 'Person', '@id': FOUNDER_ID, name: 'Bhavesh Barot', url: `${SITE_URL}/author/bhavesh-barot`,
};

type SectionArticleData = {
  pageId: string;
  url: string;
  headline: string;
  author: typeof factoryJetAuthor;
  datePublished: string;
  dateModified?: string;
};

export function sectionArticle({ pageId, url, headline, author, datePublished, dateModified = datePublished }: SectionArticleData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': url,
    url,
    headline,
    isPartOf: { '@id': pageId },
    author,
    publisher: factoryJetAuthor,
    datePublished,
    dateModified,
  };
}

function dateLabel(date: string) {
  return new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

export function SectionByline({ article }: { article: ReturnType<typeof sectionArticle> }) {
  return <p className="mt-3 text-sm">
    By <a href={article.author.url}>{article.author.name}</a> · Published <time dateTime={article.datePublished}>{dateLabel(article.datePublished)}</time>
    {article.dateModified !== article.datePublished && <> · Updated <time dateTime={article.dateModified}>{dateLabel(article.dateModified)}</time></>}
  </p>;
}
