import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import FAQ from '@/components/v2/FAQ';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MidPageCTA from '@/components/v2/MidPageCTA';
import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';
import '@/components/v2/PlatformPage.css';

/**
 * ORIGINAL RESEARCH ASSET (2026-12-06).
 *
 * Every number on this page comes from saved AI answers in
 *   pipeline/research/data/ai-buyer-sweep-2026-*  (gitignored raw captures)
 * via research/earned-media-2026-12-06/study/analyze_supplier_answers.py and
 * press_wire_count.py (outside this repo). The public CSV is written by
 * export_summary_csv.py in the same folder.
 *
 * Founder decisions (6 Dec 2026): summary tables only, no firm or domain names,
 * keep the disclosure that FactoryJet publishes list pages too, and never show
 * FactoryJet's own counts. DO NOT edit a figure without re-deriving it.
 */

const DATE_PUBLISHED = '2026-12-06';
const PAGE_MODIFIED = '2026-12-06';
const PAGE_URL = 'https://factoryjet.com/ai-recommendation-study';
const DATASET_URL = 'https://factoryjet.com/data/ai-recommendation-study-2026-11.csv';
const CITATION = 'FactoryJet (2026). What AI assistants rely on when they recommend an agency: 2,353 answers across 8 engines. https://factoryjet.com/ai-recommendation-study';
const LINK = { color: 'var(--pp-orange-dark)', textDecoration: 'underline' } as const;

export const metadata: Metadata = {
  title: 'AI Agency Recommendation Study: 2,353 Answers | FactoryJet',
  description:
    'We asked 8 AI assistants 34 hiring questions five times. 54.7% of sourced answers cited a "best agencies" list, and shortlists changed between runs.',
  openGraph: {
    type: 'article', siteName: 'FactoryJet',
    title: 'Ask an AI to recommend an agency and it reads other agencies’ "best of" lists',
    description: '2,353 AI answers, 8 engines, 5 dates. Half of sourced answers leaned on agency-written top-10 lists, and the shortlists kept changing.',
    url: PAGE_URL,
    images: [{ url: 'https://factoryjet.com/og-default.png', width: 1200, height: 630, alt: 'FactoryJet AI recommendation study' }],
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: 'Ask an AI to recommend an agency and it reads other agencies’ lists', description: '2,353 AI answers, 8 engines: 54.7% of sourced answers cited a "best agencies" list page.', images: ['https://factoryjet.com/og-default.png'] },
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

const FAQ_CATEGORIES = [
  { key: 'findings', label: 'The findings' },
  { key: 'method', label: 'Method' },
  { key: 'limits', label: 'Limitations' },
  { key: 'apply', label: 'Applying it' },
];

const FAQ_ITEMS = [
  { category: 'findings', question: 'What sources do AI assistants use when they recommend an agency?', answer: 'Mostly ordinary company and agency websites. Across 2,179 answers that cited a source, 96.7% cited at least one company or agency site. More than half, 1,193 answers or 54.7%, cited at least one "best X agencies" list page. Directories and review sites appeared in 11.0% of answers, YouTube in 5.4% and Reddit in 4.3%.' },
  { category: 'findings', question: 'How often do AI answers cite "best agencies" list pages?', answer: 'In 1,193 of 2,179 sourced answers (54.7%). In 584 answers (26.8%), list pages were most of the sources. Claude cited a list page in 66.1% of its sourced answers, Gemini in 64.5%, Google AI Overviews in 62.6% and Perplexity in 62.1%. The ChatGPT API was lowest at 29.6%.' },
  { category: 'findings', question: 'Who writes the lists that AI assistants cite?', answer: 'Often an agency that sells the same service. Of 3,980 list pages cited from ordinary company sites, 933 (23.4%) were published by a firm that the same answer then named as a supplier. 569 of the 1,193 list-citing answers (47.7%) contained at least one such page. A hand check of 40 random matches found 37 were real.' },
  { category: 'findings', question: 'Do AI assistants give the same agency shortlist every time?', answer: 'No. We asked each chat engine the same question twice, minutes apart. On the ChatGPT app the median share of first-run firms that came back in the second run was 40%. Perplexity was the most stable at 100%. Between 9 October and 29 November, overlap fell to between 0.13 and 0.25 on a scale where 1 means identical lists.' },
  { category: 'findings', question: 'Do ChatGPT, Claude, Gemini and Perplexity recommend the same firms?', answer: 'Mostly not. In 141 question-and-date cells where at least four engines named three or more firms, a median 69.2% of the firms came from one engine only. A median 9.5% were named by half or more of the engines. The median overlap between any two engines was 0.12.' },
  { category: 'findings', question: 'Do AI assistants cite Clutch and other agency directories?', answer: 'Less than many people expect for these questions. Directories and review sites together appeared in 240 of 2,179 sourced answers (11.0%). Clutch on its own appeared in 30 answers (1.4%). Perplexity and the ChatGPT app cited directories more often than the other engines.' },
  { category: 'findings', question: 'Do press releases help a firm appear in AI recommendations?', answer: 'Rarely, on this evidence. Wire services appeared in 14 of 2,179 sourced answers in the study panel. Across all 9,432 answers we have saved from 24 runs, 44 answers (0.47%) cited a wire. By exact domain: prnewswire.com 31 citations, businesswire.com 21, openpr.com 10, globenewswire.com 4. Three release URLs supplied 64% of wire citations.' },
  { category: 'findings', question: 'Is Google AI Overviews different from the chat assistants?', answer: 'Yes, on sources. Google AI Overviews cited YouTube in 49 of 147 sourced answers (33%), Reddit in 22 (15%) and LinkedIn in 22 (15%). The chat engines rarely cited Reddit or YouTube for these hiring questions. Perplexity was the one chat engine that cited LinkedIn often, in 38 of 340 answers (11%).' },
  { category: 'findings', question: 'How fresh are the lists AI assistants cite?', answer: 'Mostly recent. The ChatGPT app shows a date for some sources. For the 417 dated list pages it cited, the median age on the day of the run was 55 days; 34% were 30 days old or less. Lists with next year, 2027, in the title rose from 3 citations on 9 October to 26 on 29 November.' },
  { category: 'method', question: 'How was this study run?', answer: 'We asked 34 English hiring questions, the kind where a buyer asks who to hire for AI agents or ecommerce work, through 8 AI engines from a US location. We captured answers on five dates between 9 October and 29 November 2026. The six chat engines were asked each question twice per capture, minutes apart. That gave 2,353 usable answers.' },
  { category: 'method', question: 'Which AI engines were tested?', answer: 'ChatGPT through the API with web search, the ChatGPT consumer app, Claude through the API with web search, Gemini through the API, the Gemini consumer app, Perplexity sonar-pro, Google AI Overviews and Google AI Mode. Answers were collected through DataForSEO’s AI endpoints and its scraper for the consumer apps.' },
  { category: 'method', question: 'How did you decide a page was a "best of" list?', answer: 'A source counted as a list page when its title or web address contained "best", "top" or "leading" followed closely by a supplier word such as companies, agencies, firms, partners or developers, or a number followed by those words. A hand check of 40 random list pages found 38 were supplier lists.' },
  { category: 'method', question: 'How did you measure whether shortlists changed?', answer: 'With a Jaccard score. It is the number of firms named in both lists divided by the number named in either list. 1 means identical lists and 0 means no firm in common. We only compared pairs where both answers named three or more firms, so short answers did not distort the score.' },
  { category: 'method', question: 'Can I download the data?', answer: 'Yes. A summary CSV gives the totals behind every figure on this page, one row per engine plus an all-engines row, under a CC BY 4.0 licence. It holds answer counts, list-page counts, source-type counts and the stability scores. It does not list individual firms or domains.' },
  { category: 'method', question: 'Why don’t you name the firms behind the self-published lists?', answer: 'Because the finding is the pattern, not the firms. Many agencies publish "best agencies" pages, including FactoryJet, and naming a handful would single them out for a practice that is common. The method lets anyone reproduce the pattern with their own questions.' },
  { category: 'method', question: 'How should I cite this study?', answer: 'Cite it as: FactoryJet (2026). What AI assistants rely on when they recommend an agency: 2,353 answers across 8 engines. https://factoryjet.com/ai-recommendation-study. Please quote the sample with any figure you reuse, for example "54.7% of 2,179 sourced answers".' },
  { category: 'limits', question: 'What are the main limitations?', answer: 'We wrote the questions, and they cover two service lines, AI agents and ecommerce. It is one US location, one language, 34 questions and seven weeks. Answers came through an API provider and a scraper, not logged-in people with chat history. A citation shows what an answer linked to, not why it picked a firm.' },
  { category: 'limits', question: 'Does FactoryJet publish "best agencies" lists too?', answer: 'Yes. FactoryJet publishes supplier list pages of its own, and we say so because a reader would find them anyway. Every FactoryJet domain was removed from every count in this study, so our own pages do not affect any figure here.' },
  { category: 'apply', question: 'What should an agency do with these findings?', answer: 'Three things follow from the data. Being named on credible, recently updated list pages matters more than directory profiles or press releases for these questions. Engines disagree, so check each one separately. And because shortlists change between runs, measure across repeated runs before believing any single AI answer about your firm.' },
  { category: 'apply', question: 'How does this relate to your earlier AI citation study?', answer: 'Our August study measured the pages Google AI Overviews cite: word counts, lists, FAQ schema and domain authority. This study measures the answers instead: eight engines, 34 hiring questions, five dates, which kinds of page the answers lean on and how stable the named firms are. It repeats none of the August numbers.' },
];

const FAQ_SCHEMA = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ_ITEMS.map((i) => ({ '@type': 'Question', name: i.question, acceptedAnswer: { '@type': 'Answer', text: i.answer } })) };
const ARTICLE_SCHEMA = {
  '@context': 'https://schema.org', '@type': ['Article', 'ScholarlyArticle'],
  image: 'https://factoryjet.com/og-default.png',
  headline: 'Ask an AI to recommend an agency and it reads other agencies’ "best of" lists',
  description: 'Original analysis of 2,353 AI answers to 34 agency hiring questions across 8 engines and 5 capture dates, October to November 2026.',
  datePublished: DATE_PUBLISHED, dateModified: PAGE_MODIFIED,
  author: { '@type': 'Person', name: 'Bhavesh Barot', url: 'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/', jobTitle: 'Founder, FactoryJet' },
  publisher: { '@id': 'https://factoryjet.com/#organization' },
  mainEntityOfPage: PAGE_URL,
  about: [{ '@type': 'Thing', name: 'Generative engine optimization' }, { '@type': 'Thing', name: 'AI assistant recommendations' }],
};
const DATASET_SCHEMA = {
  '@context': 'https://schema.org', '@type': 'Dataset',
  name: 'What AI assistants rely on when they recommend an agency: summary by engine',
  description: 'Per-engine totals from 2,353 AI answers to 34 US agency hiring questions captured on 9 Oct, 22 Oct, 7 Nov and 29 Nov 2026: answers, sourced answers, list-page citations, self-published list matches, source-type counts and shortlist stability scores.',
  creator: { '@id': 'https://factoryjet.com/#organization' },
  dateModified: DATE_PUBLISHED, license: 'https://creativecommons.org/licenses/by/4.0/',
  isAccessibleForFree: true,
  url: PAGE_URL,
  temporalCoverage: '2026-10-09/2026-11-29',
  distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: DATASET_URL, name: 'Summary by engine, 8 engines plus all-engines row' }],
  variableMeasured: ['answers citing a list page', 'answers citing a self-published list', 'answers citing each source type', 'same-day shortlist overlap (Jaccard)', 'October to November shortlist overlap (Jaccard)'],
};
const ORG_SCHEMA = { '@context': 'https://schema.org', '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' };
const BREADCRUMB_SCHEMA = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://factoryjet.com' },
  { '@type': 'ListItem', position: 2, name: 'AI Recommendation Study', item: PAGE_URL },
] };

const HEADLINE = [
  { b: '2,353', s: 'AI answers to 34 hiring questions' },
  { b: '54.7%', s: 'of sourced answers cited a "best agencies" list' },
  { b: '47.7%', s: 'of those included a list by a firm the answer then named' },
  { b: '69.2%', s: 'median share of firms named by one engine only' },
];

// Share of sourced answers citing at least one list page, by engine (CSV column pct_citing_list_page).
const LIST_SHARE = [
  { e: 'Claude', n: 185, of: 280, p: 66.1 },
  { e: 'Gemini API', n: 187, of: 290, p: 64.5 },
  { e: 'Gemini app', n: 182, of: 289, p: 63.0 },
  { e: 'Google AIO', n: 92, of: 147, p: 62.6 },
  { e: 'Perplexity', n: 211, of: 340, p: 62.1 },
  { e: 'AI Mode', n: 86, of: 159, p: 54.1 },
  { e: 'ChatGPT app', n: 151, of: 340, p: 44.4 },
  { e: 'ChatGPT API', n: 99, of: 334, p: 29.6 },
];

const SOURCE_TYPES = [
  { t: 'Ordinary company and agency sites', n: '2,108', p: '96.7%' },
  { t: 'Platform vendors’ own sites (Shopify, Odoo, NetSuite and others)', n: '691', p: '31.7%' },
  { t: 'Directories and review sites (Upwork, Clutch, G2, Gartner and others)', n: '240', p: '11.0%' },
  { t: 'YouTube', n: '118', p: '5.4%' },
  { t: 'Reddit', n: '93', p: '4.3%' },
  { t: 'LinkedIn', n: '87', p: '4.0%' },
  { t: 'News and trade media', n: '80', p: '3.7%' },
  { t: 'Press-release wires', n: '14', p: '0.6%' },
];

const STABILITY = [
  { e: 'Perplexity', same: '0.83', rep: '100%', drift: '0.25' },
  { e: 'Claude', same: '0.57', rep: '72%', drift: '0.21' },
  { e: 'Gemini (API)', same: '0.38', rep: '56%', drift: '0.25' },
  { e: 'Gemini app', same: '0.35', rep: '54%', drift: '0.15' },
  { e: 'ChatGPT (API)', same: '0.30', rep: '50%', drift: '0.13' },
  { e: 'ChatGPT app', same: '0.27', rep: '40%', drift: '0.14' },
];

const FINDINGS = [
  { t: 'Lists lead the sources', d: '1,193 of 2,179 sourced answers (54.7%) cited at least one "best X agencies" page. In 584 answers, list pages were most of the sources.' },
  { t: 'Many lists are self-published', d: '933 of 3,980 list pages on company sites (23.4%) came from a firm the same answer then recommended. Hand check: 37 of 40 matches were real.' },
  { t: 'Directories are a small slice', d: 'Directories and review sites appeared in 11.0% of sourced answers. Clutch alone appeared in 30 answers (1.4%).' },
  { t: 'Google reads video and forums', d: 'Google AI Overviews cited YouTube in 33% of its sourced answers and Reddit in 15%. The chat engines rarely did for these questions.' },
  { t: 'Shortlists move between runs', d: 'Same question, minutes apart: the ChatGPT app kept a median 40% of its first-run firms. Perplexity kept 100%.' },
  { t: 'Engines disagree', d: 'A median 69.2% of the firms named for a question came from one engine only. Only 9.5% were named by half or more.' },
];

const STEPS = [
  { n: '01', t: 'Ask', d: '34 English hiring questions about AI agent and ecommerce work, searched from a US location.' },
  { n: '02', t: 'Repeat', d: 'Five captures from 9 Oct to 29 Nov 2026. Each chat engine was asked every question twice per capture, minutes apart.' },
  { n: '03', t: 'Collect', d: '2,380 attempts, 2,353 usable answers, 2,179 with at least one cited source. FactoryJet domains removed.' },
  { n: '04', t: 'Classify', d: 'Exact hostnames sorted into source types from a fixed domain list. List pages detected from titles and web addresses.' },
  { n: '05', t: 'Check', d: 'Hand checks: 38 of 40 list pages, 59 of 60 extracted firm names and 37 of 40 self-published matches were correct.' },
];

const LIMITS = [
  'We wrote the 34 questions. They cover our two service lines, AI agents and ecommerce, and are not a random sample of what buyers type.',
  'One location (US), one language and seven weeks. The Gemini API was called without a location because it rejects that setting.',
  'Nobody outside the AI companies knows how often real people ask these questions. Prompt volumes are not published.',
  'Answers came through an API provider and a scraper, not logged-in people with chat history, memory or personalisation.',
  'A citation shows what an answer linked to, not why it picked a firm. We cannot see inside the models.',
  'Claude and Perplexity have no consumer-app capture here, and Google was asked once per capture, so it has no same-day figure.',
  'The list-page and self-published tests rely on titles, web addresses and domain names, so they miss lists with plain titles and firms whose brand differs from their domain.',
];

export default function AIRecommendationStudyPage() {
  return (
    <>
      <script id="ars-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script id="ars-article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script id="ars-dataset-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DATASET_SCHEMA) }} />
      <script id="ars-org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />
      <script id="ars-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <SiteHeader cta={{ label: 'Talk to the Founder', modal: true, region: 'us' }} />

      <main className="platpage">

        <section className="pp-dotgrid" style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="pp-wrap" style={{ paddingTop: 'clamp(44px,6vh,84px)', paddingBottom: 'clamp(36px,5vh,64px)' }}>
            <p className="pp-eyebrow">Original research &middot; Data from 9 Oct to 29 Nov 2026 &middot; Published <time dateTime={DATE_PUBLISHED}>6 Dec 2026</time></p>
            <h1 style={{ margin: '14px 0 16px', maxWidth: '24ch' }}>
              Ask an AI to recommend an agency and it reads other agencies&rsquo; &ldquo;best of&rdquo; lists
            </h1>
            <p className="pp-lead" style={{ maxWidth: '70ch' }}>
              We asked 8 AI assistants the same 34 hiring questions on five dates and saved 2,353 answers.
              More than half of the answers that cited a source leaned on a &ldquo;best X agencies&rdquo; page,
              and nearly half of those included a list written by a firm the answer then recommended. Ask
              the same assistant twice and the shortlist often changes. Ask a different assistant and it
              mostly names different firms.
            </p>
            <p className="pp-lead" style={{ maxWidth: '70ch', marginTop: '14px' }}>
              Disclosure: FactoryJet publishes supplier list pages too. Every FactoryJet domain was removed
              from every count below.
            </p>
          </div>
        </section>

        <section className="pp-sec tint" style={{ paddingTop: 'clamp(32px,4vh,52px)', paddingBottom: 'clamp(32px,4vh,52px)' }}>
          <div className="pp-wrap">
            <div className="pp-stats">
              {HEADLINE.map((s) => (<div className="pp-stat" key={s.b}><b>{s.b}</b><span>{s.s}</span></div>))}
            </div>
          </div>
        </section>

        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// the short answer'}</p>
            <h2 style={{ marginTop: '10px' }}>What AI assistants rely on when they recommend an agency</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '70ch' }}>
              For hiring questions about AI and ecommerce agencies, AI assistants mostly cite company
              websites, and 54.7% of sourced answers cite at least one &ldquo;best agencies&rdquo; list page.
              Directories appear in 11.0% of answers and press releases in under 1%. The firms they name
              change between runs and differ between assistants, so no single answer is a stable ranking.
            </p>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '70ch' }}>
              Before the numbers, the limits: we wrote the questions, they cover two service lines, and every
              search ran from one US location. The full list of limits is further down.
            </p>
          </div>
        </section>

        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// finding 1'}</p>
            <h2 style={{ marginTop: '10px' }}>Most engines cite a &ldquo;best agencies&rdquo; list in most answers</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>
              Share of each engine&rsquo;s sourced answers that cited at least one list page, such as
              &ldquo;Top 10 AI agent development companies&rdquo; or &ldquo;Best Shopify Plus agencies&rdquo;.
            </p>
            {/* HTML bars, not SVG, so labels stay readable at phone width */}
            <figure style={{ margin: '32px 0 0', maxWidth: '760px' }}>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '14px' }}>
                {LIST_SHARE.map((d, i) => (
                  <li key={d.e}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontFamily: 'var(--pp-mono)', fontSize: '13px', color: '#5C534D' }}>
                      <span>{d.e}</span><span>{d.p}% ({d.n} of {d.of})</span>
                    </div>
                    <div aria-hidden="true" style={{ marginTop: '6px', height: '12px', borderRadius: '3px', background: '#F1E9E3' }}>
                      <div style={{ width: `${d.p}%`, height: '100%', borderRadius: '3px', background: i === 0 ? '#B23E13' : '#D9C3B5' }} />
                    </div>
                  </li>
                ))}
              </ul>
              <figcaption style={{ marginTop: '14px', fontFamily: 'var(--pp-mono)', fontSize: '12px', color: '#6B625C' }}>
                Share of sourced answers citing at least one list page. 5 captures, 9 Oct to 29 Nov 2026 (n=2,179).
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// finding 2'}</p>
            <h2 style={{ marginTop: '10px' }}>Many of those lists come from a firm the answer then recommends</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '70ch' }}>
              Of 3,980 list pages cited from ordinary company sites (not directories, media or social sites),
              933 (23.4%) were published by a firm that the same answer went on to name as a supplier. 569 of
              the 1,193 list-citing answers (47.7%) contained at least one such page. We matched on the firm&rsquo;s
              domain name, so firms whose brand differs from their domain are missed, and the real share is
              probably a little higher. This does not tell us where each publisher ranked itself on its own list.
            </p>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '70ch' }}>
              We are not naming those firms. Publishing &ldquo;best agencies&rdquo; pages is common, FactoryJet
              does it too, and the pattern is the finding.
            </p>
          </div>
        </section>

        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// finding 3'}</p>
            <h2 style={{ marginTop: '10px' }}>Directories, Reddit, YouTube and press releases are a small slice</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>
              Share of the 2,179 sourced answers that cited each type of source at least once.
            </p>
            <div style={{ marginTop: '28px', overflowX: 'auto' }}>
              <table className="pp-table">
                <thead><tr><th>Source type</th><th>Answers</th><th>Share</th></tr></thead>
                <tbody>
                  {SOURCE_TYPES.map((r) => (
                    <tr key={r.t}><td className="name">{r.t}</td><td>{r.n}</td><td>{r.p}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pp-lead" style={{ marginTop: '20px', maxWidth: '70ch' }}>
              Google is the exception. Google AI Overviews cited YouTube in 49 of 147 sourced answers (33%),
              Reddit in 22 (15%) and LinkedIn in 22 (15%). Perplexity cited LinkedIn in 38 of 340 answers (11%).
              Across all 9,432 answers we have saved from 24 runs, only 44 (0.47%) cited a press-release wire.
            </p>
          </div>
        </section>

        <MidPageCTA
          headline={'Want to know what AI says about your firm?'}
          sub={'We will run your brand through the same kind of hiring questions and send you the raw answers, cited sources included.'}
          label={'Test your own brand'}
        />

        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// finding 4'}</p>
            <h2 style={{ marginTop: '10px' }}>Ask the same engine twice and the shortlist changes</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '68ch' }}>
              Overlap is a Jaccard score: firms named in both lists divided by firms named in either. 1 means
              identical lists. Medians across question pairs where both answers named three or more firms.
            </p>
            <div style={{ marginTop: '28px', overflowX: 'auto' }}>
              <table className="pp-table">
                <thead><tr><th>Engine</th><th>Same-day overlap</th><th>First-run firms repeated</th><th>9 Oct vs 29 Nov overlap</th></tr></thead>
                <tbody>
                  {STABILITY.map((r) => (
                    <tr key={r.e}><td className="name">{r.e}</td><td>{r.same}</td><td>{r.rep}</td><td>{r.drift}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pp-lead" style={{ marginTop: '20px', maxWidth: '70ch' }}>
              Across the five captures, the median share of firms that appeared in only one run ranged from
              45% on Perplexity to 69% on the ChatGPT app. Google AI Overviews and AI Mode were asked once per
              capture, so they have no same-day figure.
            </p>
          </div>
        </section>

        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// finding 5'}</p>
            <h2 style={{ marginTop: '10px' }}>The engines mostly disagree with each other</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '70ch' }}>
              In 141 question-and-date cells where at least four engines named three or more firms, a median
              69.2% of the firms named came from one engine only. A median 9.5% were named by half or more of
              the engines. The median overlap between any two engines was 0.12, and the closest pair was the
              ChatGPT API and the ChatGPT app at 0.21.
            </p>
          </div>
        </section>

        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// at a glance'}</p>
            <h2 style={{ marginTop: '10px' }}>Six things the answers show</h2>
            <ul className="pp-bento" style={{ marginTop: '32px' }}>
              {FINDINGS.map((f) => (
                <li className="pp-card" key={f.t}>
                  <h3 style={{ color: 'var(--pp-orange-dark)' }}>{f.t}</h3><p>{f.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// method'}</p>
            <h2 style={{ marginTop: '10px' }}>How we ran it</h2>
            <ol className="pp-bento n5" style={{ marginTop: '32px' }}>
              {STEPS.map((s) => (
                <li className="pp-card" key={s.n}>
                  <p className="pp-mlabel" style={{ marginBottom: '8px' }}>{s.n}</p>
                  <h3 style={{ color: 'var(--pp-orange-dark)' }}>{s.t}</h3><p>{s.d}</p>
                </li>
              ))}
            </ol>
            <p className="pp-lead" style={{ marginTop: '24px', maxWidth: '72ch' }}>
              The engines: ChatGPT through the API with web search, the ChatGPT consumer app, Claude through the
              API with web search, Gemini through the API, the Gemini consumer app, Perplexity sonar-pro, Google
              AI Overviews and Google AI Mode, collected through DataForSEO. A source is a web address the answer
              cites; search results an engine retrieved but did not cite are kept separate. Each address counts
              once per answer. 91 Google references that arrived as redirects with no recoverable domain were dropped.
            </p>
          </div>
        </section>

        <section className="pp-sec">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// limitations'}</p>
            <h2 style={{ marginTop: '10px' }}>What this study cannot tell you</h2>
            <ul style={{ marginTop: '24px', display: 'grid', gap: '12px', maxWidth: '76ch', listStyle: 'none', padding: 0 }}>
              {LIMITS.map((l) => (
                <li key={l} style={{ display: 'flex', gap: '12px', fontSize: '15.5px', lineHeight: 1.6, color: 'var(--pp-body)' }}>
                  <span aria-hidden="true" style={{ color: 'var(--pp-orange-dark)', fontFamily: 'var(--pp-mono)' }}>&rarr;</span>
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pp-sec tint">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// other research'}</p>
            <h2 style={{ marginTop: '10px' }}>Where this sits next to other published work</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '72ch' }}>
              Others have measured parts of this.{' '}
              <a href="https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/566242/" target="_blank" rel="noopener noreferrer" style={LINK}>SparkToro found AI recommendation lists rarely repeat</a>{' '}
              (January 2026),{' '}
              <a href="https://ahrefs.com/blog/best-lists-research/" target="_blank" rel="noopener noreferrer" style={LINK}>Ahrefs studied &ldquo;best&rdquo; lists among ChatGPT sources</a>, and{' '}
              <a href="https://lilyraynyc.substack.com/p/why-calling-yourself-the-best-could" target="_blank" rel="noopener noreferrer" style={LINK}>Lily Ray looked at Google citing self-promotional lists</a>.
              What this data adds: hiring questions about service firms rather than products, eight engines side
              by side, same-day reruns as well as dated reruns, and press-wire counts by exact domain. Methods
              differ, so our figures neither confirm nor overturn theirs.
            </p>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '72ch' }}>
              Our August study measured the other half of the picture, the pages themselves:{' '}
              <Link href="/ai-citation-study" style={LINK}>what 58 pages cited by Google AI Overviews have in common</Link>.
            </p>
          </div>
        </section>

        <FAQ
          eyebrow="STUDY FAQ"
          headline="Questions about the method and the findings"
          items={FAQ_ITEMS}
          categories={FAQ_CATEGORIES}
        />

        <section className="pp-sec" id="cite">
          <div className="pp-wrap">
            <p className="pp-mlabel">{'// cite this study'}</p>
            <h2 style={{ marginTop: '10px' }}>Download the summary data and cite it</h2>
            <p className="pp-lead" style={{ marginTop: '12px', maxWidth: '72ch' }}>
              The totals behind every figure above are published as a CSV under{' '}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" style={LINK}>CC BY 4.0</a>.
              One row per engine plus an all-engines row: answers, sourced answers, list-page citations,
              self-published list matches, source-type counts and the stability scores. It lists no firms or domains.
            </p>
            <p style={{ marginTop: '22px' }}>
              <a
                href={DATASET_URL}
                download
                style={{
                  display: 'inline-block', padding: '13px 22px',
                  border: '1.5px solid var(--pp-ink)', borderRadius: '2px',
                  color: 'var(--pp-ink)', textDecoration: 'none', fontWeight: 600,
                }}
              >
                Download the summary (CSV, 9 rows)
              </a>
            </p>
            <div style={{ marginTop: '30px', maxWidth: '72ch' }}>
              <p className="pp-mlabel" style={{ marginBottom: '10px' }}>{'// attribution'}</p>
              <p
                style={{
                  fontFamily: 'var(--font-geist-mono), ui-monospace, monospace',
                  fontSize: '0.86rem', lineHeight: 1.7, padding: '16px 18px',
                  border: '1px solid rgba(0,0,0,0.14)', borderRadius: '2px',
                  margin: 0, wordBreak: 'break-word',
                }}
              >
                {CITATION}
              </p>
            </div>
          </div>
        </section>

        <section className="pp-sec tint" id="final-cta">
          <div className="pp-wrap">
            <h2 style={{ marginTop: 0 }}>Use the data, challenge the data</h2>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '66ch' }}>
              If you run the same kind of questions and get a different answer, we would like to know. If you
              want help showing up where AI assistants look, we do{' '}
              <Link href="/services/ai-seo" style={LINK}>AI SEO</Link> and build{' '}
              <Link href="/ai-agent-development" style={LINK}>custom AI agents</Link> and{' '}
              <Link href="/ecommerce-development" style={LINK}>ecommerce stores</Link>.
            </p>
            <p className="pp-lead" style={{ marginTop: '14px', maxWidth: '66ch' }}>
              Related:{' '}
              <Link href="/ai-citation-study" style={LINK}>AI citation study</Link>,{' '}
              <Link href="/ai-visibility-checker" style={LINK}>free AI visibility checker</Link>,{' '}
              <Link href="/glossary#generative-engine-optimization" style={LINK}>what GEO means</Link> and the{' '}
              <Link href="/faq" style={LINK}>FAQ</Link>.
            </p>
            <div style={{ marginTop: '22px' }}>
              <ModalCTAButton label="Talk to the Founder" region="us" btnVariant="secondary-light" />
            </div>
          </div>
        </section>

      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
