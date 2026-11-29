import React from 'react';
import type { BlogPost, FAQItem } from '../data.types';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

const SLUG = 'who-ai-assistants-recommend-ai-agent-shopify-plus-2026';
const PAGE_URL = `https://factoryjet.com/blog/${SLUG}`;
const TITLE = 'Who AI Assistants Recommend for AI Agent Development and Shopify Plus Work (2026 Study)';
const META_DESCRIPTION =
  '923 answers from ChatGPT, Claude, Gemini, Perplexity and Google AI, 29 Nov 2026: which firms AI names, how often engines agree, and where cited sources come from.';
const COLLECTED = '29 November 2026';

// Every number on this page comes from pipeline/research/study_ai_recommendations_2026_11_29.py
// run on the 29 Nov 2026 AI buyer sweep (output: pipeline/research/data/study-2026-11-29/study.json).
// FactoryJet published the study. Its own results are left out of every count, and its row in each
// table is labelled "Publisher of this study, not ranked" with no score (house list rule).

interface Named {
  name: string;
  answers: number;
}

// AI agent development questions: 24 prompts, 329 answers (US 274, UK 55).
const AI_TOTAL = 329;
const AI_FIRMS: Named[] = [
  { name: 'LeewayHertz', answers: 35 },
  { name: 'Master of Code Global', answers: 28 },
  { name: 'Markovate', answers: 27 },
  { name: 'Faculty', answers: 26 },
  { name: 'Azumo', answers: 24 },
  { name: 'Accenture', answers: 23 },
  { name: 'Deloitte', answers: 19 },
  { name: 'HatchWorks AI', answers: 18 },
  { name: 'RTS Labs', answers: 18 },
  { name: 'IBM Consulting', answers: 17 },
  { name: 'Axe Automation', answers: 15 },
  { name: 'Neurons Lab', answers: 15 },
  { name: 'DestiLabs', answers: 15 },
  { name: 'Slalom', answers: 14 },
  { name: 'Intellectyx', answers: 14 },
];

// Shopify Plus and ecommerce agency questions: 10 prompts, 138 answers, all US.
const ECOM_TOTAL = 138;
const ECOM_FIRMS: Named[] = [
  { name: 'Netalico', answers: 40 },
  { name: 'Elogic Commerce', answers: 35 },
  { name: 'Domaine', answers: 18 },
  { name: 'Uncap', answers: 17 },
  { name: 'Swanky', answers: 16 },
  { name: 'SDG', answers: 16 },
  { name: 'Codal', answers: 15 },
  { name: 'Anatta', answers: 15 },
  { name: 'Absolute Web', answers: 14 },
  { name: 'Shero Commerce', answers: 14 },
  { name: 'IWD Agency', answers: 14 },
  { name: 'Avex', answers: 13 },
  { name: 'Barrel', answers: 13 },
  { name: 'Arctic Grey', answers: 13 },
  { name: 'Americaneagle.com', answers: 13 },
];

const COUNTRY_ROWS: { market: string; answers: number; prompts: number; top: string }[] = [
  {
    market: 'United States',
    answers: 274,
    prompts: 20,
    top: 'LeewayHertz 35, Master of Code Global 28, Markovate 27, Azumo 24, HatchWorks AI 18, RTS Labs 18',
  },
  {
    market: 'United Kingdom',
    answers: 55,
    prompts: 4,
    top: 'Faculty 26, Steer73 13, Datatonic 12, Neurons Lab 11, OpenKit 11, The AI Consultancy 11',
  },
];

// Top three per engine. Six engines with full samples; Google surfaces are reported in the text.
const ENGINE_TOP: { engine: string; ai: string; ecom: string }[] = [
  { engine: 'ChatGPT app', ai: 'Master of Code Global 9, HatchWorks AI 6, Azumo 6 (of 48)', ecom: 'Netalico 10, Domaine 5, Elogic Commerce 5 (of 20)' },
  { engine: 'ChatGPT API', ai: 'IBM Consulting 5, Accenture 4, Deloitte 4 (of 48)', ecom: 'Netalico 6, Domaine 5, SDG 4 (of 20)' },
  { engine: 'Claude', ai: 'LeewayHertz 6, Octopus Builds 5, DevCom 4 (of 48)', ecom: 'IWD Agency 5, Codal 4, Ecomm Wizards 4 (of 20)' },
  { engine: 'Gemini API', ai: 'Markovate 10, LeewayHertz 9, Azumo 7 (of 48)', ecom: 'Elogic Commerce 7, We Make Websites 5, Netalico 4 (of 20)' },
  { engine: 'Gemini app', ai: 'Accenture 8, LeewayHertz 6, Markovate 5 (of 48)', ecom: 'Elogic Commerce 8, Diff 4, Netalico 4 (of 20)' },
  { engine: 'Perplexity', ai: 'Master of Code Global 8, Azumo 7, Simform 6 (of 48)', ecom: 'Netalico 7, Shero Commerce 6, Elogic Commerce 6 (of 20)' },
];

// Unique cited URLs per answer, all 923 answers, pages on factoryjet.com left out.
const SOURCE_ROWS: {
  engine: string;
  cites: number;
  company: string;
  platform: string;
  directory: string;
  reddit: string;
  youtube: string;
  linkedin: string;
}[] = [
  { engine: 'ChatGPT API', cites: 559, company: '65.3%', platform: '28.4%', directory: '2.1%', reddit: '0.9%', youtube: '1.4%', linkedin: '0%' },
  { engine: 'ChatGPT app', cites: 1150, company: '79.9%', platform: '17.0%', directory: '2.1%', reddit: '0%', youtube: '0%', linkedin: '0.2%' },
  { engine: 'Claude', cites: 587, company: '95.6%', platform: '3.2%', directory: '0.2%', reddit: '0%', youtube: '0%', linkedin: '0%' },
  { engine: 'Gemini API', cites: 834, company: '84.4%', platform: '6.1%', directory: '1.6%', reddit: '2.2%', youtube: '4.1%', linkedin: '0%' },
  { engine: 'Gemini app', cites: 356, company: '86.0%', platform: '7.9%', directory: '1.4%', reddit: '3.1%', youtube: '0.6%', linkedin: '0%' },
  { engine: 'Perplexity', cites: 1239, company: '93.4%', platform: '5.0%', directory: '0.8%', reddit: '0%', youtube: '0%', linkedin: '0.6%' },
  { engine: 'Google AI Overview', cites: 212, company: '69.3%', platform: '6.1%', directory: '1.9%', reddit: '4.7%', youtube: '9.9%', linkedin: '2.8%' },
  { engine: 'Google AI Mode', cites: 222, company: '70.3%', platform: '14.9%', directory: '1.4%', reddit: '4.5%', youtube: '4.1%', linkedin: '2.7%' },
  { engine: 'All engines', cites: 5159, company: '83.6%', platform: '10.9%', directory: '1.4%', reddit: '1.0%', youtube: '1.4%', linkedin: '0.4%' },
];

const pct = (n: number, d: number): string => `${((n / d) * 100).toFixed(1)}%`;

const FAQS: FAQItem[] = [
  {
    q: 'Which companies does ChatGPT recommend for AI agent development?',
    a: 'It depends on which ChatGPT you use. Across 48 AI agent development answers on 29 November 2026, the ChatGPT app named Master of Code Global most often (9 answers), then HatchWorks AI and Azumo (6 each). The ChatGPT API with web search named IBM Consulting (5), Accenture and Deloitte (4 each). These are samples from one day, not a ranking.',
  },
  {
    q: 'Who are the best AI agent development companies according to AI assistants?',
    a: 'Across all eight AI surfaces we tested, the firms named most often for AI agent development were LeewayHertz (35 of 329 answers), Master of Code Global (28), Markovate (27), Faculty (26, all from UK questions), Azumo (24) and Accenture (23). No firm appeared in more than about one answer in nine, so treat any of them as a starting shortlist.',
  },
  {
    q: 'Which Shopify Plus agencies do AI assistants recommend in the US?',
    a: 'For the question "What are the best Shopify Plus agencies in the US?", Netalico was named in 12 of 14 answers, Barrel in 11 and Domaine in 10. Across all ten ecommerce agency questions, Netalico (40 of 138 answers) and Elogic Commerce (35) were named most often, followed by Domaine (18) and Uncap (17).',
  },
  {
    q: 'Who does AI suggest for a Magento to Shopify Plus migration?',
    a: 'For "Who should I hire to migrate from Magento to Shopify Plus?", Netalico was named in 7 of 13 answers, Swanky in 6 and Elogic Commerce in 5. Ask any of them for a migration where they kept search traffic, and how they map old URLs to new ones. Our list of Magento to Shopify Plus migration agencies covers more firms.',
  },
  {
    q: 'Which agency can build a B2B wholesale portal on Shopify Plus?',
    a: 'AI assistants named Uncap and Elogic Commerce in 9 of 14 answers each, and Netalico in 6. A wholesale portal usually needs price lists, payment terms and a link to your ERP or accounting system, so ask each firm which of those systems it has connected before.',
  },
  {
    q: 'What is the best agency for BigCommerce B2B Edition, according to AI?',
    a: 'Americaneagle.com was named in 10 of 14 answers, Silk Commerce and IntuitSolutions in 8 each. That question had one of the clearest leaders in the study. Check each firm’s current BigCommerce partner status on the BigCommerce partner directory before you shortlist it.',
  },
  {
    q: 'What is the best TikTok Shop agency for US brands?',
    a: 'Pattern was named in 11 of 14 answers, Social Tale in 8 and MediaLabs in 6. For the related omnichannel question (Shopify, Amazon, Walmart and TikTok Shop together), Velocity Sellers led with 9 of 14 answers, then Eva Commerce and Canopy Management with 5 each.',
  },
  {
    q: 'Who offers support and maintenance retainers for Shopify stores?',
    a: 'Craftberry was named in 10 of 14 answers, Netalico and SDG in 7 each. When you compare retainers, ask what response time is promised, who does the work and whether unused hours roll over.',
  },
  {
    q: 'Which companies build custom AI agents in the UK?',
    a: 'For "Which companies build custom AI agents in the UK?", Faculty was named in 8 of 14 answers, Neurons Lab in 7 and OpenKit in 5. Across all four UK questions (55 answers), Faculty was named in 26, Steer73 in 13 and Datatonic in 12.',
  },
  {
    q: 'What are the top AI consultancies in London in 2026?',
    a: 'Asked "Top AI consultancies in London 2026", the assistants named Deloitte in 10 of 14 answers, Faculty in 9 and Datatonic in 8. Large firms and specialist AI studios sit side by side in these answers, so decide first whether you want a big programme or a small team that builds one agent.',
  },
  {
    q: 'Which companies build custom AI agents for mid-size businesses in the US?',
    a: 'HatchWorks AI and RTS Labs were each named in 10 of 14 answers, and Master of Code Global in 8. Ask each firm to show an agent it built that runs inside a system like yours, such as an ERP, CRM or helpdesk, and who supports it after launch.',
  },
  {
    q: 'What is the best AI automation agency in the USA for a small business?',
    a: 'Axe Automation was named in 9 of 13 answers, Atomic Actions and AutomateNexus in 5 each.',
  },
  {
    q: 'Which NetSuite partners implement AI agents for distributors?',
    a: 'Invitra Technologies was named in 10 of 14 answers, Anchor Group in 9 and Snapshot Design in 5. Every one of the eight AI surfaces named Invitra Technologies, Anchor Group or both, which made it one of the most consistent AI agent questions in the study.',
  },
  {
    q: 'Who are the best AI agent development companies for manufacturers?',
    a: 'Intellectyx was named in 8 of 13 answers, Accenture and USM Business Systems in 7 each. The page cited most often for this question, in 8 of 13 answers, was a list of AI agent providers for manufacturing published by Intellectyx itself.',
  },
  {
    q: 'Why does ChatGPT give me a different list of agencies every time I ask?',
    a: 'Because each answer is a fresh sample. We asked every question twice on the same day. For AI agent development, the two answers from the same engine shared on average about 20% of the firms they named, and 38 of 144 pairs shared no firm at all. For ecommerce agencies the overlap was about 26%.',
  },
  {
    q: 'Do ChatGPT, Claude, Gemini and Perplexity recommend the same companies?',
    a: 'Not often. We compared each engine’s ten most named firms. For AI agent development, two engines shared about 3 of their top 10 on average, and no firm made all six lists. ChatGPT’s API and Claude shared none. For Shopify Plus and ecommerce, two engines shared about 5, and Elogic Commerce was the only firm in all six top tens.',
  },
  {
    q: 'Can I trust an AI assistant’s recommendation for an agency?',
    a: 'Use it as a starting list, not a verdict. Ask the same question in two or three assistants, keep the firms that appear more than once, then check each firm’s own case studies, partner directory status and references. In our data the cited sources were mostly company blog posts, often written by firms that list themselves.',
  },
  {
    q: 'Where do AI assistants get their agency recommendations from?',
    a: 'Mostly from company websites. Of 5,159 sources cited across 923 answers, 83.6% were agency, software company or niche publisher sites, 10.9% were platform and vendor pages such as Shopify’s help centre, and directories, Reddit, YouTube and LinkedIn together made up about 4%.',
  },
  {
    q: 'Does Clutch or Reddit influence what ChatGPT recommends?',
    a: 'Less than many guides suggest, in this sample. Directories and review sites such as Clutch were 1.4% of cited sources and Reddit 1.0%. They mattered more on Google’s surfaces: Reddit was 4.7% of Google AI Overview sources and YouTube 9.9%. The ChatGPT app cited no Reddit or YouTube pages at all on these questions.',
  },
  {
    q: 'How recent are the pages AI assistants cite?',
    a: 'Very recent. Of 568 cited list pages ("best" or "top" in the title), 73% had 2026 in the title and 17 already said 2027. We opened the 30 list pages cited most often; 25 showed a machine-readable date, and their median age was 19 days. 17 of those 25 had been updated in the past 30 days.',
  },
  {
    q: 'Do you need to rank on page 1 of Google to appear in a Google AI Overview?',
    a: 'No. In 54 Google AI Overviews, 78 of 212 sources (36.8%) came from a website that was also on page 1 of the same search. The other 63% came from sites that were not on page 1. Ranking helps, but it is not the gate.',
  },
  {
    q: 'How can an agency get recommended by ChatGPT and other AI assistants?',
    a: 'Our data points to three things: be named on recent, dated list pages that assistants cite, publish your own useful research with dates on it, and keep it current. Many of the most cited pages here were updated within the past month. Our guide on how to get ChatGPT to recommend your business covers the steps.',
  },
  {
    q: 'Which AI agent development companies are named most often for US buyers?',
    a: 'On the 20 US questions (274 answers), LeewayHertz was named in 35 answers, Master of Code Global in 28, Markovate in 27, Azumo in 24, and HatchWorks AI and RTS Labs in 18 each.',
  },
  {
    q: 'Who ran this study, and is it independent?',
    a: 'FactoryJet ran it. FactoryJet builds custom AI agents and Shopify stores, so it competes with some of the firms named here. To keep the counts clean, FactoryJet’s own results and every page on factoryjet.com are left out of the numbers, and FactoryJet appears in each table only as the publisher, without a score.',
  },
  {
    q: 'Can I use this data in my own article or list?',
    a: 'Yes. Please quote the numbers with the collection date (29 November 2026) and link to this page as the source. If you need a figure we did not publish here, contact us and we will tell you whether the data supports it.',
  },
];

const link = 'text-[#B23E13] underline';
const th = 'p-3 text-left border border-gray-700';
const td = 'p-3 border border-gray-200 align-top';

function RankTable({ firms, total, caption }: { firms: Named[]; total: number; caption: string }) {
  return (
    <div className="overflow-x-auto mb-4 not-prose">
      <table className="w-full border-collapse text-sm">
        <caption className="text-left text-sm text-gray-600 mb-2">{caption}</caption>
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className={th}>#</th>
            <th className={th}>Firm</th>
            <th className={th}>Answers that named it</th>
            <th className={th}>Share of answers</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-orange-50">
            <td className={td}>&ndash;</td>
            <td className={`${td} font-semibold`}>
              <a href="/services/ai-agent-development" className={link}>FactoryJet</a>
            </td>
            <td className={td} colSpan={2}>Publisher of this study, not ranked</td>
          </tr>
          {firms.map((f, i) => (
            <tr key={f.name} className="odd:bg-white even:bg-gray-50">
              <td className={td}>{i + 1}</td>
              <td className={`${td} font-semibold`}>{f.name}</td>
              <td className={td}>
                {f.answers} of {total}
              </td>
              <td className={td}>{pct(f.answers, total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const post: BlogPost = {
  id: '866',
  slug: SLUG,
  title: TITLE,
  excerpt:
    'An original FactoryJet study of 923 answers from ChatGPT, Claude, Gemini, Perplexity and Google AI, collected on 29 November 2026. Which firms AI names for AI agent development and Shopify Plus work, how often the engines agree, and where their sources come from.',
  category: 'Emerging Tech',
  author: 'Bhavesh Barot',
  date: 'Nov 29, 2026',
  dateModified: 'Nov 29, 2026',
  readTime: '15 min read',
  imageUrl: '/images/us/services/ai-agent-definition-workbench.webp',
  imageAlt: 'AI-generated illustration of documents, data, tools and human review connected to an agent workflow',
  meta: {
    title: 'Who AI Recommends for AI Agent and Shopify Work (Study)',
    description: META_DESCRIPTION,
  },
  cta: {
    eyebrow: 'From study to shortlist',
    heading: 'Want an AI agent built inside the systems you already run?',
    body: 'Tell us the job and the systems behind it: ERP, CRM, Shopify, helpdesk or inbox. We show working software on your own data before you sign, and quote each phase at a fixed price in writing.',
    button: 'Scope my agent',
    serviceHref: '/services/ai-agent-development',
    serviceLabel: 'See AI agent development',
  },
  keyTakeaways: [
    'We collected 923 answers from eight AI surfaces on 29 November 2026: ChatGPT (app and API), Claude, Gemini (app and API), Perplexity, Google AI Overviews and Google AI Mode.',
    'For AI agent development, LeewayHertz was named in 35 of 329 answers, Master of Code Global in 28 and Markovate in 27. For Shopify Plus and ecommerce agencies, Netalico was named in 40 of 138 and Elogic Commerce in 35.',
    'Engines rarely agree. No AI agent firm made the top ten of all six assistants with full samples, and two engines shared about 3 of their top 10 on average.',
    'Ask the same engine the same question twice and the named firms change: run 1 and run 2 shared about 20% of names for AI agent questions.',
    '83.6% of 5,159 cited sources were company and publisher websites. Directories were 1.4%, Reddit 1.0% and YouTube 1.4%.',
    'The 30 most cited list pages were fresh: of 25 with a readable date, the median was 19 days old.',
    'Only 36.8% of Google AI Overview sources came from a site on page 1 of the same search.',
  ],
  faqs: FAQS,
  content: (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              '@id': PAGE_URL,
              url: PAGE_URL,
              name: TITLE,
              description: META_DESCRIPTION,
              inLanguage: 'en-US',
              datePublished: '2026-11-29',
              dateModified: '2026-11-29',
              isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com' },
              publisher: { '@id': 'https://factoryjet.com/#organization' },
              about: { '@type': 'Thing', name: 'AI assistant recommendations for AI agent development and Shopify Plus agencies' },
              speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['#answer-first', 'h1', 'h2'],
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'Dataset',
              '@id': `${PAGE_URL}#dataset`,
              name: 'AI assistant recommendations for AI agent development and ecommerce agencies, 29 November 2026',
              description:
                'Summary data from 923 non-branded answers by ChatGPT (app and API), Claude, Gemini (app and API), Perplexity, Google AI Overviews and Google AI Mode to 67 buyer questions about AI agent development and ecommerce, collected 29 November 2026 in the US and UK: firms named, engine agreement, run-to-run overlap, cited source types and freshness.',
              url: PAGE_URL,
              creator: { '@id': 'https://factoryjet.com/#organization' },
              publisher: { '@id': 'https://factoryjet.com/#organization' },
              datePublished: '2026-11-29',
              temporalCoverage: '2026-11-29',
              spatialCoverage: ['United States', 'United Kingdom'],
              isAccessibleForFree: true,
              license: 'https://creativecommons.org/licenses/by/4.0/',
              keywords: ['AI agent development', 'Shopify Plus agencies', 'ChatGPT', 'Perplexity', 'Google AI Overviews', 'AI search citations'],
              variableMeasured: [
                'firms named per answer',
                'top-10 overlap between engines',
                'overlap between repeat runs',
                'cited source type',
                'cited page age',
                'Google AI Overview sources on page 1',
              ],
            },
          ]),
        }}
      />

      <div id="answer-first" className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 not-prose">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#B23E13] mb-2">The headline findings</p>
        <p className="text-gray-800 leading-relaxed mb-3">
          <a href="/services/ai-agent-development" className={link}>FactoryJet</a>&rsquo;s study of 923 AI answers collected on {COLLECTED} found three things. No AI agent firm made the top ten of all six assistants. Asking the same assistant twice shared only about one in five named firms. And 84% of cited sources were company and publisher websites, many of them lists updated within the past month.
        </p>
        <p className="text-gray-800 leading-relaxed">
          The firms named most often were LeewayHertz, Master of Code Global and Markovate for AI agent development, and Netalico, Elogic Commerce and Domaine for Shopify Plus and ecommerce work. Every count below says how many answers it comes from.
        </p>
      </div>

      <p className="mb-4">
        Buyers now ask ChatGPT, Claude, Gemini and Perplexity who to hire. &ldquo;Which companies build custom AI agents for mid-size businesses in the US?&rdquo; &ldquo;What are the best Shopify Plus agencies?&rdquo; We wanted to know what those buyers are told, how stable the answer is and where it comes from.
      </p>
      <p className="mb-4">
        So on {COLLECTED} we put 67 real buyer questions to eight AI surfaces, most of them twice, and read every answer. This page reports what we found, with the sample size next to every number.
      </p>
      <p className="mb-6">
        <strong>Who ran this.</strong> FactoryJet builds custom AI agents and Shopify stores, so we compete with some of the firms named here. FactoryJet&rsquo;s own results and every page on factoryjet.com are left out of all counts. FactoryJet appears in each table only as the publisher, labelled &ldquo;not ranked&rdquo;, with no score. Read the study with its author in mind.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Key numbers</h2>
      <ol className="list-decimal pl-6 mb-6 space-y-2">
        <li><strong>923 answers</strong> from 8 AI surfaces to 67 non-branded buyer questions, 868 for US searchers and 55 for UK searchers.</li>
        <li><strong>35 of 329:</strong> the most any firm was named for AI agent development (LeewayHertz), about one answer in nine.</li>
        <li><strong>40 of 138:</strong> the most any firm was named for Shopify Plus and ecommerce agency questions (Netalico), about 29%.</li>
        <li><strong>0 firms</strong> made the AI agent top ten of all six assistants with full samples. For ecommerce, 1 did (Elogic Commerce).</li>
        <li><strong>About 20%:</strong> how much of the named firms two runs of the same question on the same engine had in common, for AI agent questions.</li>
        <li><strong>83.6%</strong> of 5,159 cited sources were agency, software company and niche publisher websites.</li>
        <li><strong>19 days:</strong> median age of the most cited list pages that showed a date.</li>
        <li><strong>36.8%</strong> of Google AI Overview sources came from a site on page 1 of the same search.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-10 mb-4">Finding 1: The AI agent development firms AI names most</h2>
      <p className="mb-4">
        We asked 24 questions where a buyer wants someone to build or run an AI agent, such as &ldquo;Who implements AI agents inside ERP systems like NetSuite, SAP or Odoo?&rdquo; and &ldquo;Which companies build custom AI agents in the UK?&rdquo;. That gave {AI_TOTAL} answers. The table counts answers that named a firm at least once.
      </p>
      <RankTable
        firms={AI_FIRMS}
        total={AI_TOTAL}
        caption={`AI agent development: firms named most often, ${AI_TOTAL} answers, ${COLLECTED}`}
      />
      <p className="mb-4 text-sm text-gray-600">
        Software products and platforms that a buyer licenses (for example Salesforce Agentforce, Zendesk or ServiceNow) are left out, because the question was who builds the agent. Order is the measured count. Ties share the count shown.
      </p>
      <p className="mb-4">
        The spread is wide. The five firms named most often together appeared in 93 of 329 answers (28.3%). In the other seven answers out of ten, the assistant named none of them. That is a market where an assistant&rsquo;s shortlist depends heavily on which pages it happened to read that day.
      </p>
      <p className="mb-4">The US and UK lists barely overlap:</p>
      <div className="overflow-x-auto mb-6 not-prose">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className={th}>Market</th>
              <th className={th}>Questions</th>
              <th className={th}>Answers</th>
              <th className={th}>Named most often (answers)</th>
            </tr>
          </thead>
          <tbody>
            {COUNTRY_ROWS.map((r) => (
              <tr key={r.market} className="odd:bg-white even:bg-gray-50">
                <td className={`${td} font-semibold`}>{r.market}</td>
                <td className={td}>{r.prompts}</td>
                <td className={td}>{r.answers}</td>
                <td className={td}>{r.top}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-6">
        Faculty&rsquo;s 26 answers all came from the four UK questions, where it was named in 26 of 55 answers (47.3%). That is the strongest single-market result in the study. The UK sample is small, so read it as a direction. For a fuller UK comparison see our <a href="/blog/best-ai-agent-development-companies-uk-2026" className={link}>list of AI agent development companies in the UK</a>, and for the US, <a href="/blog/best-ai-agent-development-companies-2026" className={link}>AI agent development companies compared</a>.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Finding 2: The Shopify Plus and ecommerce agencies AI names most</h2>
      <p className="mb-4">
        Ten US questions asked who should build, migrate or run an online store: Shopify Plus agencies, Magento and Salesforce Commerce Cloud migrations, B2B portals, BigCommerce B2B Edition, headless Next.js storefronts, omnichannel selling, TikTok Shop and Shopify support retainers. That gave {ECOM_TOTAL} answers.
      </p>
      <RankTable
        firms={ECOM_FIRMS}
        total={ECOM_TOTAL}
        caption={`Shopify Plus and ecommerce agencies: firms named most often, ${ECOM_TOTAL} answers, ${COLLECTED}`}
      />
      <p className="mb-4">
        Ecommerce answers were more concentrated than AI agent answers. The five firms named most often appeared in 69 of 138 answers (50.0%). Netalico led on the general Shopify Plus question (12 of 14 answers) and on support retainers it tied for second behind Craftberry. Some questions had their own leaders who rarely appear elsewhere: Americaneagle.com for BigCommerce B2B Edition (10 of 14), Pattern for TikTok Shop (11 of 14) and Velocity Sellers for omnichannel selling (9 of 14).
      </p>
      <p className="mb-6">
        If you are comparing Shopify Plus firms on facts rather than mentions, our <a href="/blog/best-shopify-plus-agencies-usa-2026" className={link}>Shopify Plus agency comparison</a> reads each firm&rsquo;s own site and Shopify directory profile.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Finding 3: Each assistant has its own favourites</h2>
      <p className="mb-4">
        The six assistants we ran on every question each answered 48 AI agent development questions and 20 ecommerce agency questions (24 and 10 questions, twice each). Their top three:
      </p>
      <div className="overflow-x-auto mb-4 not-prose">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className={th}>Assistant</th>
              <th className={th}>AI agent development (answers)</th>
              <th className={th}>Shopify Plus and ecommerce (answers)</th>
            </tr>
          </thead>
          <tbody>
            {ENGINE_TOP.map((r) => (
              <tr key={r.engine} className="odd:bg-white even:bg-gray-50">
                <td className={`${td} font-semibold`}>{r.engine}</td>
                <td className={td}>{r.ai}</td>
                <td className={td}>{r.ecom}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-6">
        The ChatGPT API leaned towards big consultancies (IBM Consulting, Accenture, Deloitte). Claude&rsquo;s top three were all specialist development studios. Google answered far fewer of these questions with an AI answer (19 AI Overviews and 22 AI Mode answers for AI agent questions, 8 and 10 for ecommerce), so we report Google&rsquo;s sources below but do not rank firms for it.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Finding 4: Engines disagree, and so does the same engine twice</h2>
      <p className="mb-4">
        We took each assistant&rsquo;s ten most named firms and measured how much two lists overlap: shared names divided by all names across both lists. A score of 1 means identical lists. A score of 0 means nothing in common.
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li><strong>AI agent development:</strong> average overlap 0.18 across the 15 pairs of assistants, which works out to about 3 shared names out of 10. No firm made all six top tens. Only LeewayHertz made five. The ChatGPT API shared no top-ten firm with Claude, and none with the Gemini API. The closest pair was the ChatGPT app and the Gemini app at 0.43, about 6 shared names.</li>
        <li><strong>Shopify Plus and ecommerce:</strong> average overlap 0.34, about 5 shared names out of 10. Elogic Commerce was in all six top tens, Netalico and Domaine in five. The closest pair was the Gemini API and the Gemini app at 0.54.</li>
      </ul>
      <p className="mb-4">
        Then we compared each engine with itself. Every question went to the six assistants twice on the same day.
      </p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li><strong>AI agent development:</strong> across 144 pairs of repeat answers, the average overlap of named firms was 0.20. 38 pairs (26.4%) shared no firm at all, and 1 pair was identical.</li>
        <li><strong>Shopify Plus and ecommerce:</strong> across 60 pairs the average overlap was 0.26. 13 pairs (21.7%) shared no firm, and 1 pair was identical.</li>
      </ul>
      <p className="mb-6">
        This is why we call these answers samples, not ranks. A firm that appears once is not &ldquo;recommended by ChatGPT&rdquo; in any lasting sense. A firm that appears across engines and across runs is a safer bet for a shortlist.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Finding 5: Where the cited sources come from</h2>
      <p className="mb-4">
        Across all 923 answers the assistants cited 5,159 sources (each page counted once per answer, factoryjet.com left out). We sorted every source by website type.
      </p>
      <div className="overflow-x-auto mb-4 not-prose">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className={th}>Engine</th>
              <th className={th}>Sources</th>
              <th className={th}>Company and publisher sites</th>
              <th className={th}>Platform and vendor pages</th>
              <th className={th}>Directories</th>
              <th className={th}>Reddit</th>
              <th className={th}>YouTube</th>
              <th className={th}>LinkedIn</th>
            </tr>
          </thead>
          <tbody>
            {SOURCE_ROWS.map((r) => (
              <tr key={r.engine} className={r.engine === 'All engines' ? 'bg-gray-100 font-semibold' : 'odd:bg-white even:bg-gray-50'}>
                <td className={`${td} font-semibold`}>{r.engine}</td>
                <td className={td}>{r.cites.toLocaleString('en-US')}</td>
                <td className={td}>{r.company}</td>
                <td className={td}>{r.platform}</td>
                <td className={td}>{r.directory}</td>
                <td className={td}>{r.reddit}</td>
                <td className={td}>{r.youtube}</td>
                <td className={td}>{r.linkedin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-4 text-sm text-gray-600">
        &ldquo;Company and publisher sites&rdquo; means agency, software company and niche publisher websites. &ldquo;Platform and vendor pages&rdquo; means sites like shopify.com, help.shopify.com, quickbooks.intuit.com and zendesk.com. Directories include Clutch, G2, GoodFirms, DesignRush and the Shopify partner directory. News, Wikipedia and other forums make up the rest.
      </p>
      <p className="mb-4">Three patterns stand out:</p>
      <ol className="list-decimal pl-6 mb-4 space-y-2">
        <li><strong>Claude and Perplexity read company sites almost exclusively</strong> (95.6% and 93.4%). Neither cited a single Reddit or YouTube page on these questions.</li>
        <li><strong>Google&rsquo;s surfaces are the ones that use video and forums.</strong> YouTube was 9.9% of AI Overview sources and Reddit 4.7%. Of the 796 answers with at least one counted source, 50 cited YouTube, 47 cited Reddit and 20 cited LinkedIn.</li>
        <li><strong>ChatGPT&rsquo;s API leaned on platform documentation</strong> (28.4%). More than half of those pages were cited on cost, use-case, platform and how-to questions.</li>
      </ol>
      <p className="mb-4">
        Directories were a small share everywhere: 60 of 796 answers cited at least one. On the 34 questions that ask who to hire, the pattern was sharper. Of 2,531 citations to company sites, 1,047 (41.4%) pointed at the website of a firm that the same answer went on to name, and 740 (29.2%) were &ldquo;best&rdquo; or &ldquo;top&rdquo; list pages. In 180 cases the list sat on the site of a firm the answer named.
      </p>
      <p className="mb-6">
        In plain terms: a lot of AI recommendations trace back to agencies&rsquo; own blog lists, often lists that include the agency that wrote them. Our earlier <a href="/blog/what-ranking-ecommerce-agency-pages-contain-2026" className={link}>study of ranking ecommerce agency pages</a> found that on Google, half the results for &ldquo;agency&rdquo; and &ldquo;company&rdquo; searches are &ldquo;best&rdquo; or &ldquo;top&rdquo; lists.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Finding 6: The cited pages are fresh</h2>
      <p className="mb-4">We measured freshness two ways.</p>
      <ol className="list-decimal pl-6 mb-4 space-y-2">
        <li><strong>The year in the title.</strong> 568 different cited pages had &ldquo;best&rdquo; or &ldquo;top&rdquo; in the title. 416 (73.2%) said 2026, 17 (3.0%) already said 2027, 2 said 2025 and 133 (23.4%) had no year.</li>
        <li><strong>The date in the page.</strong> On {COLLECTED} we opened the 30 list pages cited in the most answers and read the modified date (or the published date when no modified date existed) from each page&rsquo;s structured data or meta tags. 28 pages loaded and 25 showed a date. Their median age was 19 days. 17 of 25 had been updated within 30 days, 21 within 90 days, and only 1 was older than 180 days.</li>
      </ol>
      <p className="mb-6">
        A date in page code is what the publisher says. Some sites update it automatically, so it is a signal of upkeep, not proof of a rewrite. Even so, the pattern is clear: the lists assistants cite most are recent or recently touched.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Finding 7: Google AI Overviews reach past page 1</h2>
      <p className="mb-4">
        For each Google search that showed an AI Overview, we also saved the ten organic results on page 1. In 54 AI Overviews, 78 of 212 sources (36.8%) came from a website that was also on page 1 of the same search. Matching by page title instead of website gave 77 (36.3%).
      </p>
      <p className="mb-6">
        So close to two in three AI Overview sources came from beyond page 1. Ranking on page 1 helps, but a page outside it can still be the one Google quotes.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">What this means if you are hiring</h2>
      <ol className="list-decimal pl-6 mb-6 space-y-2">
        <li><strong>Ask more than one assistant, more than once.</strong> Keep the firms that keep coming back. One mention means little.</li>
        <li><strong>Click the sources.</strong> If the answer cites a &ldquo;top 10&rdquo; list, check who wrote it. Many are written by a firm on the list.</li>
        <li><strong>Check the firm on a neutral source.</strong> The Shopify, BigCommerce or NetSuite partner directory, its own case studies and a reference call tell you more than an AI mention.</li>
        <li><strong>Ask to see something working on your data.</strong> A short demo on your own records is the quickest way to tell a builder from a list entry.</li>
        <li><strong>Match the firm to the question.</strong> The firms named for BigCommerce B2B, TikTok Shop and NetSuite agents were different from the general leaders.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-10 mb-4">What this means if you publish lists</h2>
      <ol className="list-decimal pl-6 mb-6 space-y-2">
        <li><strong>Date your page and keep it current.</strong> The most cited lists were a median of 19 days old.</li>
        <li><strong>Say how you chose.</strong> Assistants quote pages that state facts plainly. A method section is easy to quote.</li>
        <li><strong>Disclose your own place.</strong> Readers who click through from an AI answer see who wrote the list.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-10 mb-4">Methodology</h2>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Date and place.</strong> All answers were collected on {COLLECTED}: 63 questions with US settings and 4 with UK settings.</li>
        <li><strong>Engines.</strong> ChatGPT API (gpt-5.6-sol with web search), ChatGPT app (the consumer screen), Claude API (claude-sonnet-5 with web search), Gemini API (gemini-3.8-flash with Google grounding), Gemini app (the consumer screen), Perplexity API (sonar-pro), Google AI Overviews and Google AI Mode, all called through DataForSEO.</li>
        <li><strong>Runs.</strong> The six assistants answered every question twice. Google was asked once. Google AI Overview and AI Mode rows count only when Google showed an AI answer, and calls that returned an error are left out.</li>
        <li><strong>Sample.</strong> 923 answers: 134 from each of the six assistants, 54 Google AI Overviews and 65 Google AI Mode answers. 868 answers used US settings and 55 UK settings.</li>
        <li><strong>Branded questions excluded.</strong> We dropped the one question that names a specific company (&ldquo;What is Commerceflo?&rdquo;) and a separate set of brand questions about FactoryJet run the same day.</li>
        <li><strong>Question groups.</strong> AI agent development: 24 questions asking who builds or supports AI agents (329 answers). Shopify Plus and ecommerce agencies: 10 questions asking who builds, migrates or runs a store (138 answers). The other 33 questions (use cases, cost, platform choice, how-to) count only in the source and freshness findings.</li>
        <li><strong>Finding firm names.</strong> Assistants put company names in bold. We read the bold names in each answer, removed platforms and software products a buyer would license (Shopify, Salesforce Agentforce, Zendesk, ServiceNow, CrewAI and similar), removed generic headings, and merged spellings of the same firm (for example &ldquo;Netalico&rdquo; and &ldquo;Netalico Commerce&rdquo;). A firm counts once per answer.</li>
        <li><strong>Agreement.</strong> Overlap is the shared names divided by all names across two top-ten lists (the Jaccard index). Repeat overlap uses the full set of firms named in run 1 and run 2 of the same question on the same engine.</li>
        <li><strong>Sources.</strong> Each cited URL counts once per answer, with tracking parameters removed. Gemini API sources arrive as Google redirect links, so we used the website name Gemini supplies. Pages on factoryjet.com are excluded. &ldquo;Site of a firm the answer named&rdquo; is a match between the website name and a named firm, so it can miss firms whose domain differs from their name.</li>
        <li><strong>Freshness.</strong> A list page is any cited page with &ldquo;best&rdquo; or &ldquo;top&rdquo; in its title. Ages are counted from {COLLECTED}.</li>
        <li><strong>Google page 1.</strong> Matched by website between AI Overview sources and the ten organic results Google returned for the same search, and checked a second way by page title.</li>
      </ul>
      <p className="mb-4"><strong>Limits.</strong></p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li>One day of answers. Assistants change week to week, and our earlier sweeps showed lists losing citations within a month when fresher rivals appeared.</li>
        <li>Bold-name reading is a heuristic. It can miss a firm written in plain text and can catch an odd heading; we checked the top of every list by hand.</li>
        <li>Answers through an API can differ from what a signed-in person sees. That is why the ChatGPT and Gemini apps are reported separately.</li>
        <li>A mention is not an endorsement. Assistants sometimes name a firm in order to describe it, not to recommend it. We have not hired these firms and make no claim about their work.</li>
        <li>The UK sample is 4 questions and 55 answers. Google answered fewer questions with an AI answer than the assistants did.</li>
      </ul>

      <h2 className="text-2xl font-bold mt-10 mb-4">About FactoryJet</h2>
      <p className="mb-4">
        FactoryJet is an ecommerce and AI services company that has served 500+ businesses since 2014.<ClutchRatingLink prefix=" " />. We build custom AI agents inside the systems a business already runs, including NetSuite, SAP, Odoo, Salesforce, HubSpot, Zendesk and Shopify, and we design, build and migrate Shopify stores as a registered Shopify Partner. We show working software on the client&rsquo;s own data before a contract, quote each phase at a fixed price in writing, and the client owns the code, accounts and data.
      </p>
      <p className="mb-6">
        See <a href="/services/ai-agent-development" className={link}>AI agent development</a> and <a href="/services/shopify-plus-agency" className={link}>Shopify Plus development</a>. If you want your own business to show up in AI answers, our guide on <a href="/blog/how-to-get-chatgpt-to-recommend-your-business-2026" className={link}>how to get ChatGPT to recommend your business</a> explains the steps.
      </p>

      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 mb-8 not-prose">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#B23E13] mb-2">Using this data</p>
        <p className="text-gray-800 leading-relaxed">
          You are welcome to quote any number on this page. Please give the collection date, {COLLECTED}, and link to this page as the source.
        </p>
      </div>
    </>
  ),
};
