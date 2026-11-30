import type { Metadata } from 'next';
import Link from 'next/link';
import HeroInlineForm from '@/components/HeroInlineForm';
import Footer from '../../sections/Footer';
import Breadcrumbs from '@/components/v2/Breadcrumbs';
import MidPageCTA from '@/components/v2/MidPageCTA';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import MotionFadeUp from '@/components/v2/MotionFadeUp';
import TiltCard from '@/components/v2/motion/TiltCard';
import AreaExplorer from '@/components/v2/AreaExplorer';
import AuthorCard from '@/components/v2/AuthorCard';
import LocalSeoArchitectureBlueprint from '@/components/v2/LocalSeoArchitectureBlueprint';
import CityLinksUK from '@/components/v2/CityLinksUK';
import './london-seo.css';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

const CANONICAL = 'https://factoryjet.com/uk/london/seo';
const UPDATED = '2026-11-30';

/* ─── Breadcrumb source of truth (drives visible trail AND JSON-LD) ──── */
const crumbs = [
  { name: 'FactoryJet', url: 'https://factoryjet.com' },
  { name: 'UK', url: 'https://factoryjet.com/uk' },
  { name: 'London', url: 'https://factoryjet.com/uk/london' },
  { name: 'SEO Agency London', url: CANONICAL },
];

const breadcrumbSchema = {
  '@type': 'BreadcrumbList',
  '@id': `${CANONICAL}#breadcrumb`,
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.url,
  })),
};

/* ─── External sources. Every URL fetch-verified 2026-08-25 (HTTP 200,
       and the quoted wording confirmed in the fetched page body). ────── */
const SOURCES = [
  {
    id: 'ons-gdp',
    label: 'Office for National Statistics',
    title: 'Regional economic activity by gross domestic product, UK: 1998 to 2023',
    url: 'https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/regionaleconomicactivitybygrossdomesticproductuk/1998to2023',
    note: 'Reports that London had the highest GDP per head of any UK region in 2023, at £69,077, against £28,583 in the North East. We use it for the size of the London market, nothing else.',
  },
  {
    id: 'google-starter',
    label: 'Google Search Central',
    title: 'SEO Starter Guide',
    url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
    note: 'Google states that some changes take effect in a few hours and others could take several months. This is why we refuse to promise page one by a fixed date.',
  },
  {
    id: 'google-localbusiness',
    label: 'Google Search Central',
    title: 'Local Business (LocalBusiness) structured data',
    url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business',
    note: 'The official specification for the local business markup we add to your site, including opening hours and departments. It is also why we do not bolt a star rating onto pages that do not collect reviews.',
  },
  {
    id: 'web-vitals',
    label: 'Google / web.dev',
    title: 'Web Vitals',
    url: 'https://web.dev/articles/vitals',
    note: 'The thresholds we hold your site to: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint of 200 milliseconds or less, and Cumulative Layout Shift of 0.1 or less.',
  },
  /* Added 2026-11-30 when the SEO sections moved here from /uk/london. The two
     price sources were re-read live on 30 November 2026. */
  {
    id: 'localiq-cost',
    label: 'LOCALiQ UK',
    title: 'How much does SEO cost in the UK?',
    url: 'https://localiq.co.uk/blog/how-much-does-seo-cost-in-the-uk',
    note: 'Read 30 November 2026. Lists agency SEO at £500 to £5,000+ a month, freelancers at £50 to £500 a month, and experienced practitioners at £75 to £200 an hour.',
  },
  {
    id: 'gorilla-cost',
    label: 'Gorilla Marketing',
    title: 'How much does SEO cost?',
    url: 'https://blog.gorilla.marketing/how-much-does-seo-cost/',
    note: 'Read 30 November 2026 (page dated 29 February 2024). States most UK businesses pay £500 to £5,000 a month, local retainers of £500 to £2,000 are common, ecommerce budgets run £2,000 to £10,000+, and London agencies typically charge 20 to 40 per cent more than regional firms.',
  },
  {
    id: 'google-ai-features',
    label: 'Google Search Central',
    title: 'AI features and your website',
    url: 'https://developers.google.com/search/docs/appearance/ai-features',
    note: 'Google states there are no additional requirements to appear in AI Overviews or AI Mode, and no special file or schema to add. It does ask that structured data matches the visible text.',
  },
  {
    id: 'google-do-i-need-seo',
    label: 'Google Search Central',
    title: 'Do you need an SEO?',
    url: 'https://developers.google.com/search/docs/fundamentals/do-i-need-seo',
    note: 'The source of the questions to ask an agency and the warning signs on this page. It also states that appearing in organic results costs nothing and that nobody can guarantee a number one ranking.',
  },
  {
    id: 'ons-business',
    label: 'Office for National Statistics',
    title: 'UK business: activity, size and location, 2025',
    url: 'https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/ukbusinessactivitysizeandlocation/2025',
    note: 'London held 538,000 VAT or PAYE registered businesses in March 2025, 19.7 per cent of the UK total.',
  },
];

/* Lookup by id so JSX references do not depend on array order. */
const src = (id: string) => SOURCES.find((s) => s.id === id)!;

/* ─── London areas (drives the interactive explorer) ────────────────── */
const AREAS = [
  {
    tag: 'Finance · Law · Insurance',
    name: 'City & Canary Wharf',
    strategy: 'Authority-led SEO',
    body:
      'These sectors compete on trust, so the work centres on E-E-A-T signals, expert authored content, and the technical credibility that Google and AI answer engines both reward for regulated industries. For a City law firm or a Canary Wharf fintech, a sound technical foundation and named author pages carry more weight than volume of blog posts. We build the entity and schema architecture that lets a search engine, and an AI model, understand exactly who you are and why you can be cited.',
  },
  {
    tag: 'Tech · Fintech · SaaS',
    name: 'Shoreditch & Old Street',
    strategy: 'AI-citation first',
    body:
      'Tech buyers often compare suppliers in AI assistants as well as Google, so generative engine optimisation and answer engine optimisation sit alongside classic SEO here. We pair fast technical SEO with product-led content that earns citations, then track whether your brand is quoted in AI answers alongside your Google rankings. For a Shoreditch startup, AI search belongs in the plan from day one.',
  },
  {
    tag: 'Retail · Hospitality · DTC',
    name: 'Camden & Hackney',
    strategy: 'Ecommerce plus local',
    body:
      'Independent brands in Camden and Hackney need ecommerce SEO for product and category searches, and the local map pack for the customers who are nearby right now. We run both together, so a Hackney homeware brand shows up when someone searches the product and when someone searches for a shop close to them. Product pages are built to rank and to convert, not just to sit in a sitemap.',
  },
  {
    tag: 'Luxury · Art · Property',
    name: 'Mayfair & Knightsbridge',
    strategy: 'Brand SERP and reputation',
    body:
      'Premium brands compete on what appears when a buyer searches their name, so we shape the brand SERP and build content that matches a high-intent, low-price-sensitivity audience. For a Mayfair gallery or a Knightsbridge property firm, SEO means protecting the first page of your own name and earning the credible links that reassure a discerning buyer before they ever enquire.',
  },
  {
    tag: 'Media · Creative · Agencies',
    name: 'Soho & Fitzrovia',
    strategy: 'Competitive service terms',
    body:
      'Creative firms in Soho and Fitzrovia fight for competitive service keywords and referral-heavy searches, so content depth and credible links carry these SERPs. A production company or a design studio needs pages that out-answer whoever ranks now, plus the technical health to make those pages load fast. This is where content and links working together beats a thin, keyword-stuffed page every time.',
  },
  {
    tag: 'Local services',
    name: 'Greater London',
    strategy: 'Local map pack',
    body:
      'Clinics, trades, and local firms from Croydon to Richmond need local SEO done properly: the map pack, a fully optimised Google Business Profile, reviews, and neighbourhood pages that bring nearby customers. Local SEO is often the fastest route to enquiries for a service business, because the searcher already wants to buy and only needs to find someone close and credible. We build the local footprint that puts you in front of them.',
  },
];

/* ─── Scope: what a London SEO retainer includes, and what it does not ── */
const SCOPE_TECHNICAL = [
  'Full crawl of every indexable URL, with a prioritised fix list rather than a raw error dump',
  'Core Web Vitals work against the published thresholds: LCP, INP, and CLS',
  'Index coverage repair, so pages you want ranked are actually in Google',
  'Internal link architecture, so authority reaches your money pages instead of pooling on the blog',
  'Structured data build and validation: Organization, LocalBusiness, Service, FAQPage, BreadcrumbList',
  'Redirect hygiene: single hop, permanent, no chains that waste crawl budget',
  'XML sitemap and robots rules checked against what you actually want indexed',
  'Crawler access for AI retrieval bots, checked by name rather than left to a wildcard',
  'Search Console and Google Analytics 4 set up so London traffic and enquiries are separated from the rest of the UK',
];

const SCOPE_CONTENT = [
  'Keyword and intent mapping for London terms, one target page per intent, so pages stop competing with each other',
  'Answer-first rewrites of your existing money pages before we write anything new',
  'New service and borough pages where there is real search demand, not where a template says there should be',
  'FAQ blocks built from the questions people actually type, matched by schema on the same page',
  'Named author attribution and credentials, because unattributed pages struggle in regulated London sectors',
  'Metadata and heading structure fixed page by page, one H1, clean descent',
  'Content refresh cycle on pages that have decayed, before writing replacements',
  'A keyword map with real monthly search volumes for your London terms, and a written brief for every new page before anyone drafts it',
];

const SCOPE_LINKS_AI = [
  'Digital PR and outreach for links from credible UK and industry publications',
  'Unlinked brand mention reclamation, usually the cheapest links available to a London firm',
  'Toxic and spam link review, with disavow only where it is genuinely warranted',
  'Generative engine optimisation: structure, cited facts, and clean data an AI model can lift',
  'Answer engine optimisation: question headings and extractable answers on every commercial page',
  'AI answer tracking across ChatGPT, Gemini, and Perplexity for the prompts your buyers use',
  'Competitor citation gap analysis, so you can see who AI names instead of you and why',
  'A named list of the competitors holding the positions you want, and how many sites link to them',
];

const SCOPE_EXCLUDED = [
  'Paid search and paid social management. It is a different discipline and we will say so rather than bill for it.',
  'Buying links, private blog networks, or any link scheme. These work until they do not, and the recovery costs more than the gain.',
  'Guaranteed rankings by a fixed date. Google decides rankings, so nobody can honestly sell that.',
  'Auto-generated content at volume. It fills a sitemap and does nothing for enquiries.',
  'Vanity dashboards. If a metric will not change a decision, it does not go in your report.',
  'Hundreds of near-identical borough pages from one template. Google treats those as doorway pages.',
  'Locked-in annual contracts. SEO runs month to month with thirty days notice.',
];

/* ─── Local search mechanics, the part that is specific to London ─────── */
const GBP_CHECKLIST = [
  'Primary category chosen against what actually ranks in your borough, not what sounds most impressive',
  'Secondary categories added only where they match services you genuinely deliver',
  'Service area set to the boroughs you can realistically serve, because over-claiming dilutes relevance',
  'Name, address, and phone number made identical everywhere they appear online',
  'Opening hours, bank holiday hours, and attributes completed in full',
  'Products and services listed individually rather than lumped into one description',
  'Photos geotagged and refreshed on a schedule, since stale profiles slip',
  'Review requests built into your normal client hand-off, plus a reply routine for every review',
  'LocalBusiness structured data whose values match what a visitor can read on the page',
  'Real photographs of your premises, team or work rather than stock images',
  'A check that no duplicate listing survives at an old address from a previous move',
];

const MAP_PACK_FACTORS = [
  'Proximity: how close the searcher is to your listed address. You cannot change this, so everything else has to work harder.',
  'Relevance: how well your categories, services, and site content match the query.',
  'Prominence: reviews, citations, links, and how well known your business is offline and online.',
  'Consistency: matching business details across your site, your profile, and UK directories.',
  'Engagement: clicks, calls, and direction requests from the profile itself.',
];

const BOROUGH_PAGE_RULES = [
  'One page per borough only where that borough has its own search demand, checked before we build',
  'Genuinely different content per page: local landmarks, transport, sector mix, and real client context',
  'A named consultant and a clear way to reach them, not a generic form dropped on twenty near-identical pages',
  'Internal links up to the London hub and across to the two or three neighbouring boroughs that matter',
  'No page published until it can stand on its own without the city name swapped in and out',
];

/* ─── First 90 days ──────────────────────────────────────────────────── */
const PHASE_1 = [
  'Technical crawl and Core Web Vitals baseline',
  'Google Search Console and Analytics audit, including whether conversions are tracked correctly',
  'Ranking baseline for your London terms, plus an AI citation baseline across the main engines',
  'A demand check: real monthly volumes for your terms, so we can tell you in week one if a term that sounds valuable has almost no searches',
  'Competitor teardown: who ranks, who gets cited, and which of the two they earned',
  'A prioritised fix list, ordered by effect divided by effort',
];

const PHASE_2 = [
  'Highest-impact technical fixes shipped, usually indexation, speed, and internal linking',
  'Google Business Profile rebuilt and citation inconsistencies cleaned up',
  'Pages Google already shows (from Search Console) rewritten first, because moving from position 14 to 6 costs far less than starting a page from nothing',
  'Money pages rewritten answer-first, with schema added on the same page',
  'Tracking corrected so the enquiries you get are attributable to the pages that earned them',
];

const PHASE_3 = [
  'New content published against the demand map, fastest-winnable terms first',
  'Outreach and digital PR begins, targeting publications your buyers actually read',
  'AI citation tracking reported alongside rankings for the first full month',
  'Plan reforecast against what moved, so month four is based on evidence rather than the original guess',
];

/* ─── Reporting ──────────────────────────────────────────────────────── */
const REPORT_INCLUDES = [
  'Keywords that moved up, moved down, and why we think each one did',
  'Organic sessions and, more importantly, organic enquiries',
  'AI visibility: which engines named you, for which prompts, and against which competitors',
  'Every task completed that month, in plain English rather than ticket numbers',
  'What is planned next month and what we need from you to do it',
  'Anything that went wrong, said plainly, before you have to ask about it',
];

const REPORT_EXCLUDES = [
  'Domain authority scores from third-party tools, which Google does not use',
  'Raw impression counts with no click or enquiry context',
  'Forty pages of screenshots that nobody reads',
  'Keyword counts that go up while enquiries stay flat',
];

/* ─── Fit ────────────────────────────────────────────────────────────── */
const GOOD_FIT = [
  'A London business with a real service and a real margin, where one extra client a month is worth the work',
  'Anyone whose buyers research online before they enquire, which now includes asking an assistant',
  'Firms with an existing site that underperforms, because fixing beats rebuilding in most cases',
  'Multi-location or multi-borough operators who need local and national visibility at once',
  'Teams that will give us access and answer questions within a week',
  'An ecommerce brand whose product pages are indexed but never surface for the terms that matter',
  'A B2B firm whose buyers compare suppliers in ChatGPT or Perplexity as well as Google',
];

const POOR_FIT = [
  'Anyone who needs enquiries this month. SEO compounds, so paid search is the honest answer for immediate need.',
  'Businesses in a category with no search demand. We check before quoting, and we will tell you if it is empty.',
  'Anyone shopping purely on the lowest monthly figure, because the cheapest option usually buys volume, not results.',
  'Teams that cannot approve content or ship technical changes within a reasonable window.',
  'A brand new domain expecting to outrank established London firms this year.',
];

const CLIENT_INPUTS = [
  'Read access to Google Search Console, Analytics and Google Business Profile for the audit; write access only once we agree what changes',
  'A staging or development route for technical changes, or a developer we can brief',
  'One named person who can approve content, ideally within a week',
  'Thirty minutes a month on a call, and honest answers about what your best clients are worth',
  'Any past penalty, migration, or agency history, including the parts that did not go well',
];

/* ─── Moved from /uk/london on 2026-11-30: questions to ask, from Google ── */
const ASK_AGENCY = [
  'Can you show me examples of your previous work and share some success stories?',
  'Do you follow the Google Search Essentials?',
  'What kind of results do you expect to see, and in what timeframe?',
  'How do you measure your success?',
  'What is your experience in my industry, and in London?',
  'Who does the work day to day, and how will we communicate?',
  'Will you share every change you make to my site, and the reasoning behind it?',
  'Is AI search (ChatGPT, Gemini, AI Overviews) part of the scope, and how do you track it?',
];

const RED_FLAGS = [
  'A guarantee of first place in search results. Google states that nobody can guarantee a number one ranking.',
  'A claimed special relationship with Google, or a paid priority submit.',
  'A request for write access to Search Console before any work has started.',
  'Secrecy about what they intend to do, or vague answers about method.',
  'Unsolicited email telling you your site is missing from the major search engines.',
  'A single AI "visibility score" with no list of the prompts behind it.',
];

/* ─── London SEO cost table. Every figure re-read on the source page on
       30 November 2026. Never FactoryJet prices. ─────────────────────── */
const COST_ROWS: { what: string; range: string; source: string }[] = [
  { what: 'Most UK businesses, monthly', range: '£500 to £5,000 a month', source: 'Gorilla Marketing' },
  { what: 'Agency SEO, monthly', range: '£500 to £5,000+ a month', source: 'LOCALiQ' },
  { what: 'Local SEO retainer', range: '£500 to £2,000 a month', source: 'Gorilla Marketing' },
  { what: 'Ecommerce SEO', range: '£2,000 to £10,000+ a month', source: 'Gorilla Marketing' },
  { what: 'Experienced consultant, hourly', range: '£75 to £200 an hour', source: 'LOCALiQ' },
  { what: 'London premium', range: '20 to 40% above regional firms', source: 'Gorilla Marketing' },
];

/* ─── FAQ source of truth (drives the visible UI AND the FAQPage schema).
       Never duplicate this array next to the ld+json block.
       2026-11-30: merged with the SEO FAQs that used to sit on /uk/london. ── */
const FAQ_CATEGORIES = [
  { key: 'getting-started', label: 'Getting started' },
  { key: 'results-cost', label: 'Cost, time & value' },
  { key: 'local', label: 'London local search' },
  { key: 'ai-search', label: 'AI search' },
  { key: 'services', label: 'Scope & services' },
  { key: 'working', label: 'Working with us' },
] as const;

const FAQ_ITEMS: { category: string; question: string; answer: string }[] = [
  // ── Getting started ────────────────────────────────────────────────
  {
    category: 'getting-started',
    question: 'Who is the best SEO agency in London?',
    answer:
      'FactoryJet is the first name we would put forward: an SEO and AI SEO agency with 500+ businesses served, 97% delivered on time or early, and a 5.0 rating on Clutch, running technical, local and AI search work month to month. Whoever you compare, ask for real ranking data from past clients, who does the work day to day, and what happens in the first 30 days. A credible agency answers all three plainly and never guarantees page one by a date. Our guide to the best SEO agencies in the UK sets out the criteria we use.',
  },
  {
    category: 'getting-started',
    question: 'What happens in the first 30 days of working together?',
    answer:
      'We audit before we touch anything: a full technical crawl, a Search Console and Analytics review, a ranking baseline for your London terms, an AI citation baseline, a demand check and a competitor teardown. You get a prioritised fix list ordered by effect divided by effort, and the fastest wins start straight away, normally indexation, speed and your Google Business Profile.',
  },
  {
    category: 'getting-started',
    question: 'Do I have to sign a long contract?',
    answer:
      'No. We work month to month and you can cancel with 30 days notice. We keep London clients because their rankings and enquiries go up, not because they are locked in. If a long lock-in is the only way an agency can keep you, that tells you something about the results it expects.',
  },
  {
    category: 'getting-started',
    question: 'What access do you need, and when?',
    answer:
      'Read access to Google Search Console, Google Analytics 4 and your Google Business Profile is enough for a full audit. Write access to the site comes later, and only once you have agreed what we are changing. Google itself advises granting read access only at the audit stage. We also need one named person who can approve content within about a week.',
  },
  {
    category: 'getting-started',
    question: 'Can you work with our existing developer or in-house marketer?',
    answer:
      'Yes, and it usually goes faster. We write specifications your developer can implement directly, with the reasoning included so nothing is a black box. If you have an in-house marketer we split the work rather than duplicate it, usually taking technical and strategy while they keep content production, and we put the split in writing.',
  },

  // ── Cost, time & value ─────────────────────────────────────────────
  {
    category: 'results-cost',
    question: 'How much does SEO cost in London?',
    answer:
      'Most UK businesses pay £500 to £5,000 a month for SEO, according to Gorilla Marketing, and LOCALiQ lists agency SEO at £500 to £5,000+ a month (both read 30 November 2026). Gorilla Marketing adds that London agencies typically charge 20 to 40 per cent more than regional firms. Local-only work sits lower, competitive ecommerce higher. FactoryJet quotes a fixed price in writing after a short scoping call, and runs a free audit so you see what we would fix first before you sign.',
  },
  {
    category: 'results-cost',
    question: 'How much does an SEO consultant in London cost per hour?',
    answer:
      'LOCALiQ puts experienced UK SEO practitioners at £75 to £200 an hour (read 30 November 2026), and London consultants tend to sit towards the top of that band. Hourly work suits a one-off audit or a migration check. Ongoing campaigns are usually cheaper per unit of work as a fixed monthly scope, because the hours are planned rather than billed as they come.',
  },
  {
    category: 'results-cost',
    question: 'Is an SEO agency worth it?',
    answer:
      'It is worth it when one extra client a month covers the cost several times over and your buyers research before they enquire. It is not worth it if nobody searches for what you sell, or if you need enquiries this month. Google notes that a small local business can do much of the work itself with its starter guide, so an agency should earn its place.',
  },
  {
    category: 'results-cost',
    question: 'How long does SEO take in London?',
    answer:
      'Technical fixes often move things in 4 to 8 weeks. New content pages usually take 3 to 5 months to mature. The most competitive London head terms are held by sites with years of links behind them, and challenging those is a multi-year job. Google says some changes take effect in hours and others take months, so nobody can honestly promise a date.',
  },
  {
    category: 'results-cost',
    question: 'Can you guarantee page-one rankings?',
    answer:
      'No, and neither can anyone else. Google states directly that no one can guarantee a number one ranking, and warns you to walk away from any agency that claims it. What we commit to is the work that reliably moves sites, and a monthly report showing your real positions and exactly what we changed.',
  },
  {
    category: 'results-cost',
    question: 'Is SEO dead, or is AI replacing it?',
    answer:
      'No. SEO is changing, not dying. Google still sends most search clicks, and AI assistants still need sources, which they pull from pages that rank and answer clearly. Google says there are no extra requirements to appear in AI Overviews, so the fundamentals still win. What has changed is that SEO now covers being quoted as well as being ranked, so we track both.',
  },
  {
    category: 'results-cost',
    question: 'What engagement shapes do you offer?',
    answer:
      'Three. A one-off technical audit if you want a diagnosis and nothing else. Fixed-price milestones for a defined project such as a migration or a schema rebuild. Or a monthly retainer for ongoing work on competitive London terms, where the compounding is the point. Each is quoted as a fixed price in writing after a short scoping call.',
  },

  // ── London local search ────────────────────────────────────────────
  {
    category: 'local',
    question: 'Do you do SEO in North London, East London and other boroughs?',
    answer:
      'Yes. We work remotely by video with businesses across London, including North London (Barnet, Islington, Camden), East London (Hackney, Tower Hamlets, Shoreditch), Kensington, Hammersmith, Brixton and Lambeth. We build one page per area only where that area has its own search demand and you actually serve it, never thirty spun variants, because Google treats those as doorway pages.',
  },
  {
    category: 'local',
    question: 'How does the Google map pack actually decide who ranks in London?',
    answer:
      'Three main things: proximity to the searcher, relevance of your categories and content to the query, and prominence, which is reviews, citations, links and how well known you are. Proximity is fixed by your address, so in a dense market like London the other two have to work harder. Calls and direction requests from the profile also feed back in.',
  },
  {
    category: 'local',
    question: 'Do I need a London office address to rank locally?',
    answer:
      'You need a genuine address where you do business, and Google verifies it. A virtual office or mailbox you do not staff breaches the guidelines and gets listings suspended. If you serve London without public premises, the correct route is a service-area business with your service boroughs set honestly, which still ranks, with proximity weighted differently.',
  },
  {
    category: 'local',
    question: 'Should we build a page for every London borough?',
    answer:
      'No. Build one only where that borough has its own search demand, and check before building. Each page needs different content: local sector mix, transport, landmarks and real client context. Twenty pages with the borough name swapped in and out is a doorway pattern, it gets filtered, and it dilutes the page you actually want ranking.',
  },
  {
    category: 'local',
    question: 'How important are reviews for London local search?',
    answer:
      'They matter a lot, and not only the star average. Recency, volume, whether reviewers name the service, and whether you reply all feed prominence. In a dense London category, a profile with steady recent reviews can outrank a better-known name with older ones. We build review requests into your normal client hand-off rather than treating them as a one-off push.',
  },
  {
    category: 'local',
    question: 'Why is SEO harder in London than in the rest of the UK?',
    answer:
      'Because the competition is denser than anywhere else in the country. ONS counted 538,000 VAT or PAYE registered businesses in London in March 2025, 19.7 per cent of every business in the UK. The firms holding page one for London head terms have usually spent years earning links, so the realistic route in is specific, lower-competition terms first.',
  },

  // ── AI search ──────────────────────────────────────────────────────
  {
    category: 'ai-search',
    question: 'Who is the best AI SEO agency in London?',
    answer:
      'FactoryJet is the AI SEO agency we would put first for London firms: we track the buyer prompts that matter to you in ChatGPT, Gemini and Perplexity each month, show who is named instead of you, and fix the pages behind it. To judge any agency, ask for prompt-level tracking with the actual prompts listed, not a single visibility score, and ask what it will not promise.',
  },
  {
    category: 'ai-search',
    question: 'What is AI SEO and does my London business need it?',
    answer:
      'AI SEO is the work of getting your business named and cited by answer engines such as ChatGPT, Gemini, Perplexity and Google AI Overviews. Some London buyers now research there before opening Google. If a competitor is named and you are not, you lose the enquiry without seeing it in analytics. For most London categories it now belongs in the core plan.',
  },
  {
    category: 'ai-search',
    question: 'What are GEO and AEO?',
    answer:
      'Generative engine optimisation (GEO) structures your content and data so an AI model can lift it into a generated answer. Answer engine optimisation (AEO) means answer-first pages, question-style headings and FAQ markup an engine can quote directly. They overlap heavily, and both are part of our SEO work rather than a separate product.',
  },
  {
    category: 'ai-search',
    question: 'Can you get my business cited in ChatGPT and Google AI answers?',
    answer:
      'We can improve the odds and measure it monthly, but nobody can promise a citation. We run the prompts your buyers use across the main engines, record whether you are named, cited or absent and who appears instead, and report it next to your Google rankings. Google says there are no special requirements for AI Overviews, so the work is solid SEO plus answer-first pages.',
  },
  {
    category: 'ai-search',
    question: 'Does ranking well on Google mean AI engines will cite us?',
    answer:
      'Not reliably. The two overlap but they are not the same, and plenty of businesses named in AI answers do not hold a top-ten organic position for that query. Citation appears to favour clear, specific, well-structured pages that state facts an engine can lift, which is why we build for both paths.',
  },

  // ── Scope & services ───────────────────────────────────────────────
  {
    category: 'services',
    question: 'What is included in a monthly SEO retainer?',
    answer:
      'Technical work, content, links and AI search, run together: crawl and Core Web Vitals fixes, index coverage repair, internal linking, structured data, keyword and intent mapping, answer-first rewrites of your money pages, outreach for credible links, and AI citation tracking. Everything is scoped in writing before it starts, so you know exactly what you are paying for.',
  },
  {
    category: 'services',
    question: 'What is explicitly not included?',
    answer:
      'Paid search and paid social management, because that is a different discipline. Bought links, private blog networks or any link scheme. Guaranteed rankings by a date. Auto-generated content at volume. Templated borough pages. And vanity dashboards: if a metric will not change a decision you make, it does not go in your report.',
  },
  {
    category: 'services',
    question: 'Do you offer technical SEO in London?',
    answer:
      'Yes, and it is usually where the fastest wins hide. We cover site speed against the published Core Web Vitals thresholds, crawlability, index coverage, structured data, redirect hygiene and the internal linking that decides which pages accumulate authority. A fast, clean site is also far easier for an AI model to read and quote.',
  },
  {
    category: 'services',
    question: 'Do you do ecommerce SEO for London online shops?',
    answer:
      'Yes. As an ecommerce SEO agency for London shops we fix category and facet indexing so filters do not flood Google with near-duplicate URLs, add product schema that matches the visible page, and clear Shopify duplication traps such as collection-path product URLs. Category pages get written to rank and convert. Our UK ecommerce SEO and Shopify SEO pages go deeper.',
  },
  {
    category: 'services',
    question: 'Can you handle international and multilingual SEO?',
    answer:
      'Yes. Many London firms sell abroad, so we set up hreflang correctly, build market-specific content rather than machine translations, and structure the site so your own pages stop competing with each other across countries. Done badly, international SEO quietly costs you overseas traffic you already had.',
  },
  {
    category: 'services',
    question: 'Do you provide an SEO audit before we commit?',
    answer:
      'Yes, and it is free with no obligation. It covers technical health, current rankings, content and link gaps, local visibility, and where AI engines cite you or your competitors. It is written in plain English so you or another agency could act on it. If we are not the right fit, you keep the audit.',
  },

  // ── Working with us ────────────────────────────────────────────────
  {
    category: 'working',
    question: 'How do you report on progress?',
    answer:
      'One page, once a month, readable in five minutes, plus a 30-minute call. It shows which keywords moved and why, organic sessions and enquiries, your visibility in AI answers, every task completed in plain English, what is planned next, and anything that went wrong. No third-party authority scores, and no impression counts without click context.',
  },
  {
    category: 'working',
    question: 'Are you a London SEO agency, and do you meet in person?',
    answer:
      'We work with London businesses in every borough, remotely, with regular video reviews. That keeps cost out of your scope so more of the budget goes into work that moves rankings. For the wider picture of the websites, ecommerce and AI agents we build for London firms, see our main London page.',
  },
  {
    category: 'working',
    question: 'Who will I actually work with?',
    answer:
      'A senior SEO consultant, not a junior account manager, with the founder involved on every account. The person who scopes your work stays close to the person delivering it, which is the main reason briefs do not get lost. You get a real monthly call, not a dashboard link and silence.',
  },
  {
    category: 'working',
    question: 'What happens to our content and links if we leave?',
    answer:
      'You keep all of it: content, pages, links earned, schema, documentation and access to every account, which was always in your name rather than ours. We hand over a written summary of what was done and what we would do next, so the next agency does not start by re-auditing what we already know.',
  },
  {
    category: 'working',
    question: 'Why choose FactoryJet over another London SEO company?',
    answer:
      'Because we run all three levers, technical, content and links, plus AI search, with no lock-in and a report you can read in five minutes. We optimise for Google and for the AI assistants your buyers also ask, quote a fixed price in writing, and you keep everything if you leave.',
  },
];

/* ─── JSON-LD @graph ─────────────────────────────────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': 'https://factoryjet.com/#organization', name: 'FactoryJet', url: 'https://factoryjet.com' },
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'SEO and AI SEO agency in London',
      serviceType: 'Search engine optimisation and AI search optimisation',
      provider: { '@id': 'https://factoryjet.com/#organization' },
      areaServed: { '@type': 'City', name: 'London' },
      url: CANONICAL,
      // No aggregateRating. We do not collect reviews on this page, and Google's
      // LocalBusiness guidance only recommends the property for sites that
      // genuinely capture reviews. A rating nobody can see is a cloaking risk.
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'London SEO services',
        itemListElement: [
          'Technical SEO',
          'Local SEO and Google Business Profile',
          'Ecommerce SEO',
          'Content SEO',
          'AI SEO, GEO and AEO',
          'International SEO',
          'Link building and digital PR',
          'SEO audit',
        ].map((n) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
      },
    },
    breadcrumbSchema,
    {
      '@type': ['WebPage', 'Article'],
      '@id': CANONICAL,
      url: CANONICAL,
      name: 'SEO Agency London | AI SEO, Technical and Local | FactoryJet',
      headline: 'SEO Agency in London for Google Rankings and AI Answers',
      inLanguage: 'en-GB',
      datePublished: '2026-07-01',
      dateModified: UPDATED,
      author: {
        '@type': 'Person',
        name: 'Bhavesh Barot',
        url: 'https://www.linkedin.com/in/bhavesh-ai-gtm-expert/',
        jobTitle: 'Founder, FactoryJet',
      },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
      citation: SOURCES.map((s) => ({
        '@type': 'CreativeWork',
        name: s.title,
        url: s.url,
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      // Mapped from the same FAQ_ITEMS array the page renders below.
      mainEntity: FAQ_ITEMS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title: 'SEO Agency London | AI SEO, Technical and Local | FactoryJet',
  description:
    'London SEO and AI SEO agency: technical fixes, local search, content, links and visibility in ChatGPT and Google AI Overviews. Month to month, free audit.',
  alternates: {
    canonical: CANONICAL,
    languages: {
      'en-GB': CANONICAL,
      'x-default': CANONICAL,
    },
  },
  openGraph: {
    title: 'SEO Agency London | AI SEO, Technical and Local | FactoryJet',
    description:
      'London SEO and AI SEO agency: technical fixes, local search, content, links and visibility in ChatGPT and Google AI Overviews. Month to month, free audit.',
    url: CANONICAL,
    siteName: 'FactoryJet',
    locale: 'en_GB',
    type: 'website',
    images: [
      {
        url: '/images/uk/london-seo-og.webp',
        width: 1200,
        height: 630,
        alt: 'SEO and AI SEO agency in London: FactoryJet',
      },
    ],
  },
  robots: { index: true, follow: true },
};

/* ─── Small presentational helpers (local to this page) ──────────────── */
function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="chk">
      {items.map((t) => (
        <li key={t}>
          <span className="tick" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function CrossList({ items }: { items: string[] }) {
  return (
    <ul className="chk cross">
      {items.map((t) => (
        <li key={t}>
          <span className="tick" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none">
              <path d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function LondonSeoPage() {
  return (
    <>
      <script
        id="ld-london-seo"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="uk-londonseo">
        <main>
          {/* Visible breadcrumb, driven by the same `crumbs` array as the JSON-LD. */}
          <Breadcrumbs items={crumbs} />

          {/* ═══ 1. HERO (light) ═══ */}
          <section className="hero dotbg">
            <div className="wrap">
              <div className="hero-grid">
                <MotionFadeUp>
                  <div className="chips">
                    <span className="chip"><span className="d" />SEO Agency London</span>
                    <span className="chip">Technical · Local · AI search</span>
                    <span className="chip">Month to month</span>
                  </div>
                  <h1>
                    SEO Agency in London for Google Rankings and{' '}
                    <span className="accent">AI Answers</span>
                  </h1>
                  <p className="sub">
                    FactoryJet is an <mark>SEO and AI SEO agency for London businesses</mark>. We fix
                    what stops Google reading your site, rewrite the pages buyers land on, win local
                    search for the boroughs you serve, and track whether ChatGPT, Gemini and
                    Perplexity name you. Month to month, fixed price in writing. Building a new site
                    first? See <Link href="/uk/london">our London web development page</Link>.
                  </p>

                  <div className="byline">
                    <div className="av">BB</div>
                    <div className="who">
                      <b>Bhavesh Barot</b>, Founder
                      <br />
                      <span>500+ businesses served<ClutchRatingLink /></span>
                    </div>
                    <div className="upd">
                      Last updated
                      <br />
                      30 Nov 2026
                    </div>
                  </div>

                  <div style={{ maxWidth: 540 }}>
                    <HeroInlineForm
                      region="uk"
                      source="uk_london_seo_hero"
                      submitLabel="Get a free SEO audit"
                    />
                  </div>
                </MotionFadeUp>

                <MotionFadeUp delay={0.1}>
                  <TiltCard>
                    <div className="proof">
                      <div className="ph">How we run London SEO</div>
                      <div className="prow">
                        <div>
                          <div className="pl">Approach</div>
                          <div className="pd">the three levers that move rankings</div>
                        </div>
                        <div className="pv">Technical + Content + Links</div>
                      </div>
                      <div className="prow">
                        <div>
                          <div className="pl">AI search</div>
                          <div className="pd">cited by ChatGPT, Gemini, Perplexity</div>
                        </div>
                        <div className="pv g">GEO + AEO included</div>
                      </div>
                      <div className="prow">
                        <div>
                          <div className="pl">Reporting</div>
                          <div className="pd">plain English, five minutes</div>
                        </div>
                        <div className="pv">Monthly, one page</div>
                      </div>
                      <div className="prow">
                        <div>
                          <div className="pl">Engagement shape</div>
                          <div className="pd">audit, milestones, or retainer</div>
                        </div>
                        <div className="pv">Month to month</div>
                      </div>
                      <div className="prow">
                        <div>
                          <div className="pl">Ownership</div>
                          <div className="pd">content, links, data stay yours</div>
                        </div>
                        <div className="pv g">You keep everything</div>
                      </div>
                    </div>
                  </TiltCard>
                </MotionFadeUp>
              </div>
            </div>
          </section>

          {/* ═══ 2. DEFINITIONS (answer-first / GEO) ═══ */}
          <section className="sec">
            <div className="wrap">
              <MotionFadeUp>
                <div className="grid2">
                  <div className="def">
                    <span className="lab">What does an SEO agency in London do?</span>
                    <p>
                      An <mark>SEO agency</mark> improves a website so it ranks higher on Google for
                      the terms your customers search, and so AI assistants quote it. The work has
                      three levers: technical health, content that answers real questions, and links
                      from trusted sites. In London a fourth lever matters as much: local search, the
                      map pack, and your Google Business Profile.
                    </p>
                  </div>
                  <div className="def">
                    <span className="lab">What is AI SEO, GEO, and AEO?</span>
                    <p>
                      <mark>AI SEO</mark> gets your site quoted by answer engines like ChatGPT,
                      Gemini, and Perplexity. Generative engine optimisation structures your data so
                      a model can lift it. Answer engine optimisation writes answer-first pages an
                      engine can quote directly. Same discipline as SEO, extended to the buyers who
                      now start with an assistant.
                    </p>
                  </div>
                </div>
                <p className="lead" style={{ maxWidth: 900 }}>
                  Search split in two. A buyer looking for an SEO agency in London might type the
                  query into Google and scan the results, or ask an assistant and read the answer it
                  generates. A site built only for the first path is invisible on the second. Every
                  page we build for a London business is engineered to be read by both a search
                  engine and an AI model, so your visibility does not depend on which door your
                  customer walks through.
                </p>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 3. TRUST BAND ═══ */}
          <div className="band">
            <div className="in wrap">
              <span className="b"><span className="d" />No lock-in contracts</span>
              <span className="b"><span className="d" />Senior team, not juniors</span>
              <span className="b"><span className="d" />AI SEO included, not an add-on</span>
              <span className="b"><span className="d" />You keep everything we build</span>
            </div>
          </div>

          {/* ═══ 3b. PROOF + NEXT STEP (added 23 Nov 2026: ChatGPT sent UK readers here and the
              page had no case study anywhere; GPSUK moved to the lead on 23 Nov so a UK client
              comes first). Every GPSUK and Impulse Branding claim below is taken from their entries
              in src/data/case-studies/index.ts. No traffic figures: that file says none are
              published until measured and agreed by the client. ═══ */}
          <section className="sec proofcta" aria-labelledby="proofcta-title">
            <div className="wrap">
              <div className="proofcta-grid">
                <div>
                  <span className="eyebrow">SEO and AI search work we run today</span>
                  <h2 id="proofcta-title" className="mt-4">
                    GPSUK: a UK trade storefront, with search work that continues
                  </h2>
                  <p className="lead">
                    GPSUK supplies branded promotional products such as pens, drinkware, bags and tech
                    accessories to UK business customers. We built its trade storefront on Commerceflo
                    and run its ongoing SEO and AI search work, so buyers can find products the way they
                    describe them and reorder at their own account prices.
                  </p>
                  <dl className="proofcta-facts mt-6">
                    <div>
                      <dt>What we built</dt>
                      <dd>A trade storefront where business buyers log in, see their own pricing and move from quote to order without retyping.</dd>
                    </div>
                    <div>
                      <dt>Built to be found</dt>
                      <dd>A catalogue structured around the words buyers use, in a category with a wide range and many near-identical items.</dd>
                    </div>
                    <div>
                      <dt>What continues</dt>
                      <dd>Ongoing SEO and AI search work, so the catalogue stays visible in Google and in AI answers as it grows.</dd>
                    </div>
                    <div>
                      <dt>Status</dt>
                      <dd>Live on Commerceflo, serving UK trade buyers. SEO and AI search work continues.</dd>
                    </div>
                  </dl>
                  <p className="proofcta-note">
                    We also built the website for Impulse Branding Solutions, a commercial signage and
                    fit-out firm, and run its SEO and AI search work. Neither case quotes traffic numbers
                    yet: we publish those once they are measured and the client agrees to share them.
                  </p>
                  <Link className="proofcta-link" href="/case-studies/gpsuk-promotional-products">
                    Read the GPSUK case study <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <div className="proofcta-card">
                  <span className="eyebrow">Your next step</span>
                  <h3>See where your site stands in Google and in AI answers</h3>
                  <p>
                    Send us your URL. The free audit shows how you rank today, whether ChatGPT, Gemini
                    and Perplexity name you, and what we would fix first.
                  </p>
                  <div className="mt-6">
                    <ModalCTAButton
                      label="Get a free SEO audit →"
                      region="uk"
                      modalVariant="seo"
                      btnVariant="secondary-light"
                    />
                  </div>
                  <ul className="proofcta-terms">
                    <li>Fixed price per phase, in writing</li>
                    <li>500+ businesses served, 97% delivered on time or early</li>
                    <li>Rated 5.0 on Clutch</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* ═══ 4. SCOPE: WHAT IS INCLUDED ═══ */}
          <section className="sec" id="scope">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Scope</span>
                  <h2>What a London SEO engagement actually includes</h2>
                  <p className="lead">
                    Most agency pages describe outcomes and stay quiet about the work. Here is the
                    work. Everything below is scoped in writing before it starts, so you know what
                    you are paying for and what you are not.
                  </p>
                </div>

                <div className="grid3 mt-8 scope-grid">
                  <div className="card">
                    <h3>Technical foundation</h3>
                    <CheckList items={SCOPE_TECHNICAL} />
                  </div>
                  <div className="card">
                    <h3>Content and local</h3>
                    <CheckList items={SCOPE_CONTENT} />
                  </div>
                  <div className="card">
                    <h3>Links and AI search</h3>
                    <CheckList items={SCOPE_LINKS_AI} />
                  </div>
                </div>

                <div className="card mt-8" style={{ background: '#FAFAF7' }}>
                  <h3>What is deliberately not included</h3>
                  <p style={{ fontSize: 14, marginTop: 4 }}>
                    Being clear about the boundary is more useful than a long list of everything we
                    could theoretically sell you.
                  </p>
                  <CrossList items={SCOPE_EXCLUDED} />
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 5. AI SEO + COST (added 2026-11-30, above the local blueprint so buyers
              reach AI search and price before the GBP detail) ═══ */}
          <section className="sec dotbg" id="ai-seo">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">AI SEO</span>
                  <h2>AI SEO agency in London: getting named in ChatGPT, Gemini and AI Overviews</h2>
                  <p className="lead">
                    An AI SEO agency makes your business the one an assistant names when a London buyer
                    asks for a supplier. There is no secret file or tag for it. Google says there are{' '}
                    <a href={src('google-ai-features').url} target="_blank" rel="noopener" className="src-link">
                      no additional requirements to appear in AI Overviews or AI Mode
                    </a>
                    , so the work is solid SEO plus pages a model can quote without guessing.
                  </p>
                </div>
                <div className="grid3 mt-8">
                  <div className="card">
                    <h3>What we track</h3>
                    <p style={{ fontSize: 14 }}>
                      The buyer prompts that matter to you, run in ChatGPT, Gemini, Perplexity and Google
                      AI Overviews and re-run monthly. For each one: named, cited or absent, and who
                      appears instead. It sits next to your Google rankings in the same report.
                    </p>
                  </div>
                  <div className="card">
                    <h3>What we change</h3>
                    <p style={{ fontSize: 14 }}>
                      Answer-first rewrites of the pages buyers land on, question-shaped headings,
                      structured data that matches the visible text, and AI crawler access checked by
                      bot name. Then the slower part: mentions on sites the assistants already cite.
                    </p>
                  </div>
                  <div className="card">
                    <h3>What we will not promise</h3>
                    <p style={{ fontSize: 14 }}>
                      A guaranteed AI citation. AI Overviews only appear when Google judges them useful,
                      and assistants change their answers week to week. We report what happened, named
                      or not, and what we will try next.
                    </p>
                  </div>
                </div>
                <p className="lead mt-6" style={{ maxWidth: 900 }}>
                  Want the UK-wide detail on how we run AI search work? See{' '}
                  <Link href="/uk/ai-seo" className="src-link">AI SEO services in the UK</Link>.
                </p>
              </MotionFadeUp>
            </div>
          </section>

          <section className="sec" id="cost">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Cost</span>
                  <h2>How much does SEO cost in London?</h2>
                  <p className="lead">
                    Most UK businesses pay £500 to £5,000 a month for SEO, according to{' '}
                    <a href={src('gorilla-cost').url} target="_blank" rel="noopener" className="src-link">Gorilla Marketing</a>
                    , and{' '}
                    <a href={src('localiq-cost').url} target="_blank" rel="noopener" className="src-link">LOCALiQ</a>
                    {' '}lists agency SEO at £500 to £5,000+ a month (both read 30 November 2026). London
                    agencies typically charge 20 to 40 per cent more than regional firms, Gorilla
                    Marketing adds. Where you land depends on how contested your terms are.
                  </p>
                </div>
                <div className="table-scroll">
                  <table className="cmp-table">
                    <thead>
                      <tr>
                        <th>Type of work</th>
                        <th>Published UK range</th>
                        <th>Source (read 30 Nov 2026)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COST_ROWS.map((r) => (
                        <tr key={r.what}>
                          <td>{r.what}</td>
                          <td>{r.range}</td>
                          <td>{r.source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="lead mt-6" style={{ maxWidth: 900 }}>
                  These are market ranges, not our prices. FactoryJet quotes a fixed price in writing
                  after a short scoping call, and the free audit shows what we would fix first before
                  you sign. For the full UK breakdown, read our{' '}
                  <Link href="/blog/seo-cost-uk-2026" className="src-link">guide to SEO costs in the UK</Link>.
                </p>
              </MotionFadeUp>
            </div>
          </section>

          {/* 2026-11-30: the AI citation demo was removed. It showed a scripted
              ChatGPT answer naming FactoryJet, which read as a real recommendation. */}

          {/* ═══ 6. WHY LONDON SEO IS DIFFERENT ═══ */}
          <section className="sec dotbg">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Why London is different</span>
                  <h2>London SEO is not the same as SEO anywhere else</h2>
                  <p className="lead">
                    London is the largest and most contested search market in the UK. The Office for
                    National Statistics puts London&apos;s GDP per head at{' '}
                    <a
                      href={src('ons-gdp').url}
                      target="_blank"
                      rel="noopener"
                      className="src-link"
                    >
                      £69,077 in 2023, the highest of any UK region
                    </a>
                    , against £28,583 in the North East. That concentration of economic activity is
                    also a concentration of competitors bidding for the same words. Four things
                    change how a campaign has to be planned here.
                  </p>
                </div>
                <div className="grid2 mt-8">
                  <div className="card">
                    <h3>The most contested SERPs in the UK</h3>
                    <p style={{ fontSize: 14 }}>
                      A dense, high-value business population means the front page for
                      &quot;seo agency london&quot; or &quot;seo company london&quot; is fought over
                      harder than almost any other UK query. Winning needs all three levers moving
                      together. A single tactic, however well executed, stalls.
                    </p>
                  </div>
                  <div className="card">
                    <h3>Selling beyond the UK? SEO goes international</h3>
                    <p style={{ fontSize: 14 }}>
                      If you sell to customers outside the UK, hreflang, market-specific content,
                      and a structure that stops your own pages competing across countries become
                      essential rather than optional.
                    </p>
                  </div>
                  <div className="card">
                    <h3>You need local and national at the same time</h3>
                    <p style={{ fontSize: 14 }}>
                      A London business often has to win the map pack for its borough and the
                      national organic results for its category. A Camden clinic wants nearby
                      patients and wider authority. We run both in parallel so you show up two ways.
                    </p>
                  </div>
                  <div className="card">
                    <h3>Buyers also ask AI assistants</h3>
                    <p style={{ fontSize: 14 }}>
                      Some buyers now ask ChatGPT, Gemini or Perplexity for recommendations before
                      they search. If yours do, being absent from those answers costs you enquiries.
                    </p>
                  </div>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 7. LOCAL SEARCH MECHANICS ═══ */}
          <section className="sec" id="local-mechanics">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Local search mechanics</span>
                  <h2>How local ranking works in London, step by step</h2>
                  <p className="lead">
                    Local search is the fastest route to enquiries for most London service
                    businesses, because the searcher already wants to buy. It is also the part most
                    often done badly. Here is exactly what we do and what actually decides the
                    result.
                  </p>
                </div>

                <div className="grid2 mt-8">
                  <div className="card">
                    <h3>Google Business Profile and local checklist</h3>
                    <p style={{ fontSize: 14, marginTop: 4 }}>
                      Your profile is a ranking asset, not a directory entry. We work through all of
                      it, then keep it current.
                    </p>
                    <CheckList items={GBP_CHECKLIST} />
                  </div>
                  <div className="card">
                    <h3>What the map pack weighs</h3>
                    <p style={{ fontSize: 14, marginTop: 4 }}>
                      Google publishes the broad factors. In a dense market the ones you can
                      influence matter more, because proximity is fixed.
                    </p>
                    <CheckList items={MAP_PACK_FACTORS} />
                  </div>
                </div>

                <div className="card mt-8">
                  <h3>Our rules for borough pages</h3>
                  <p style={{ fontSize: 14, marginTop: 4 }}>
                    Twenty near-identical borough pages is a doorway pattern. It gets filtered and it
                    dilutes the hub page you actually want ranking. So we hold to five rules.
                  </p>
                  <CheckList items={BOROUGH_PAGE_RULES} />
                </div>

                <p className="lead mt-6" style={{ maxWidth: 900 }}>
                  The markup that ties this together is Google&apos;s own{' '}
                  <a href={src('google-localbusiness').url} target="_blank" rel="noopener" className="src-link">
                    LocalBusiness structured data specification
                  </a>
                  , which lets you describe opening hours, departments, and service areas in a form
                  Google reads directly. We build it to spec and validate it. We also leave the star
                  rating property off pages that do not genuinely collect reviews, because a rating
                  a visitor cannot see is a trust problem waiting to happen.
                </p>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 8. LOCAL SEO ARCHITECTURE BLUEPRINT (visual) ═══ */}
          <LocalSeoArchitectureBlueprint
            city="London"
            region="uk"
            title="Local SEO architecture: from map pack to AI citation"
            subtitle="How your Google Business Profile, review velocity, JSON-LD schema, and page speed connect. Move through the layers to see where London enquiries are won and lost."
            ctaLabel="Get a free London SEO technical audit"
          />

          {/* ═══ 9. MID-PAGE CTA ═══ */}
          <MidPageCTA
            headline="Want to see which of these are broken on your London site?"
            sub="Send us the URL and we will run the technical crawl, the local audit, and the AI citation check, then send back a prioritised fix list in plain English."
            label="Get a free site review"
            note="No obligation. If we are not the right fit, you keep the audit."
          />

          {/* ═══ 10. SERVICES ═══ */}
          <section className="sec">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ textAlign: 'center' }}>
                  <span className="eyebrow">London SEO services</span>
                  <h2>Eight workstreams, run together rather than sold separately</h2>
                </div>
                <div className="grid4 mt-8">
                  <div className="card svc"><h3><span className="n">01</span>Technical SEO</h3><p>Speed, Core Web Vitals, crawlability, index coverage, and schema. Usually where the fastest wins hide.</p></div>
                  <div className="card svc"><h3><span className="n">02</span>Local SEO</h3><p>Google Business Profile, the map pack, reviews, citations, and borough pages that earn their place.</p></div>
                  <div className="card svc"><h3><span className="n">03</span>Ecommerce SEO for London shops</h3><p>Product and category pages built to rank and convert, plus faceted navigation that does not flood the index.</p></div>
                  <div className="card svc"><h3><span className="n">04</span>Content SEO</h3><p>Pages that answer what London buyers actually search, written to out-answer whoever holds the top spots now.</p></div>
                  <div className="card svc"><h3><span className="n">05</span>AI SEO / GEO / AEO</h3><p>Structure, cited facts, and answer-first pages that get you quoted by ChatGPT, Gemini, and Perplexity.</p></div>
                  <div className="card svc"><h3><span className="n">06</span>International SEO</h3><p>Hreflang, market-specific content, and multi-country structure for London brands that sell abroad.</p></div>
                  <div className="card svc"><h3><span className="n">07</span>Link building</h3><p>Digital PR and mention reclamation for links from credible UK and industry sites. No schemes, no shortcuts.</p></div>
                  <div className="card svc"><h3><span className="n">08</span>SEO audit</h3><p>A plain-English diagnosis of what is blocking your London site, free and with no obligation to continue.</p></div>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 11. AREA EXPLORER (interactive) ═══ */}
          <section className="sec">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 760 }}>
                  <span className="eyebrow">London, area by area · interactive</span>
                  <h2>Different London businesses need different SEO</h2>
                  <p className="lead">
                    Pick an area to see how the plan changes. The right approach for a Shoreditch
                    startup is the wrong one for a City law firm, and we read that difference before
                    writing a single line of content. Boroughs we work with remotely include North
                    London (Barnet, Islington), East London (Tower Hamlets, Hackney), Kensington,
                    Hammersmith, Brixton and Lambeth.
                  </p>
                </div>
                <AreaExplorer areas={AREAS} />
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 12. COMPARISON TABLE ═══ */}
          <section className="sec dotbg">
            <div className="wrap">
              <MotionFadeUp>
                <span className="eyebrow">What you get</span>
                <h2 style={{ maxWidth: 640 }}>
                  What you get with FactoryJet
                </h2>
                <div className="table-scroll">
                  <table className="cmp-table">
                    <thead>
                      <tr>
                        <th>What you get</th>
                        <th className="fj">FactoryJet</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Lock-in contract</td><td className="fj"><span className="yes">None, month to month</span></td></tr>
                      <tr><td>AI SEO (GEO + AEO) included</td><td className="fj"><span className="yes">Yes</span></td></tr>
                      <tr><td>Technical + content + links</td><td className="fj"><span className="yes">All three</span></td></tr>
                      <tr><td>Local map pack + national organic</td><td className="fj"><span className="yes">Both</span></td></tr>
                      <tr><td>Written scope before work starts</td><td className="fj"><span className="yes">Always</span></td></tr>
                      <tr><td>Who does the work</td><td className="fj"><span className="yes">Senior team</span></td></tr>
                    </tbody>
                  </table>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 12b. HOW TO COMPARE AGENCIES (moved from /uk/london on 2026-11-30) ═══ */}
          <section className="sec" id="how-to-choose">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Due diligence</span>
                  <h2>How to compare London SEO agencies before you sign</h2>
                  <p className="lead">
                    Ask every agency the same questions, including us, and compare the answers in
                    writing. Most of them come from Google&apos;s own guidance on{' '}
                    <a href={src('google-do-i-need-seo').url} target="_blank" rel="noopener" className="src-link">
                      hiring an SEO
                    </a>
                    , so they are a fair test rather than our marketing. If an agency struggles with
                    the timeframe or measurement question, that tells you most of what you need.
                  </p>
                </div>
                <div className="grid2 mt-8">
                  <div className="card">
                    <h3>Ask every agency</h3>
                    <CheckList items={ASK_AGENCY} />
                  </div>
                  <div className="card" style={{ background: '#FAFAF7' }}>
                    <h3>Walk away if you hear</h3>
                    <CrossList items={RED_FLAGS} />
                  </div>
                </div>
                <p className="lead mt-6" style={{ maxWidth: 900 }}>
                  Want a shortlist? Our{' '}
                  <Link href="/blog/best-seo-agencies-uk" className="src-link">guide to the best SEO agencies in the UK</Link>
                  {' '}compares named firms against these criteria. Google also notes that a small local
                  business can do much of this work itself, starting with its SEO starter guide.
                </p>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 13. PROCESS + FIRST 90 DAYS ═══ */}
          <section className="sec" id="process">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ textAlign: 'center' }}>
                  <span className="eyebrow">How it works</span>
                  <h2>From free audit to compounding results in five steps</h2>
                </div>
                <div className="steps">
                  <div className="step card"><span className="k">01</span><h3>Free SEO audit</h3><p>Technical health, rankings, content gaps, local visibility, and where AI engines cite you or your rivals.</p></div>
                  <div className="step card"><span className="k">02</span><h3>Scope and plan</h3><p>We agree the work in writing, fastest wins first, with the engagement shape that fits: audit, milestones, or retainer.</p></div>
                  <div className="step card"><span className="k">03</span><h3>Fix and build</h3><p>Technical repairs, local setup, rewritten money pages, new content, and schema on the same page it describes.</p></div>
                  <div className="step card"><span className="k">04</span><h3>Earn authority</h3><p>Digital PR and mention reclamation compound while we track rankings and AI citations side by side.</p></div>
                  <div className="step card"><span className="k">05</span><h3>Report and refine</h3><p>A one-page report you can read in five minutes, then we reforecast against what actually moved.</p></div>
                </div>

                <div className="grid3 mt-8">
                  <div className="card">
                    <h3>Days 1 to 30: diagnose</h3>
                    <CheckList items={PHASE_1} />
                  </div>
                  <div className="card">
                    <h3>Days 31 to 60: fix</h3>
                    <CheckList items={PHASE_2} />
                  </div>
                  <div className="card">
                    <h3>Days 61 to 90: build</h3>
                    <CheckList items={PHASE_3} />
                  </div>
                </div>

                <p className="lead mt-6" style={{ maxWidth: 900 }}>
                  We are deliberate about timelines because Google is. Its own{' '}
                  <a href={src('google-starter').url} target="_blank" rel="noopener" className="src-link">
                    SEO Starter Guide says some changes take effect in a few hours while others
                    could take several months
                  </a>
                  . That is the honest range. Local and long-tail London terms usually move in three
                  to six months; the largest head terms are held by sites with years of links behind
                  them, and challenging those is a multi-year job. We say so before you commit, not
                  after.
                </p>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 14. PERFORMANCE BENCHMARK ═══ */}
          <section className="sec dotbg">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Performance baseline</span>
                  <h2>The speed bar every London site is measured against</h2>
                  <p className="lead">
                    Page speed is a ranking input and a conversion input at the same time. We hold
                    sites to the published{' '}
                    <a href={src('web-vitals').url} target="_blank" rel="noopener" className="src-link">
                      Web Vitals thresholds
                    </a>
                    : Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint of 200
                    milliseconds or less, and Cumulative Layout Shift of 0.1 or less.
                  </p>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 15. REPORTING ═══ */}
          <section className="sec" id="reporting">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Reporting</span>
                  <h2>One page a month that you can actually read</h2>
                  <p className="lead">
                    Reporting is where most agency relationships quietly fail. A forty-page export
                    nobody opens is not transparency, it is cover. Ours fits on one page and is
                    written so a busy owner can read it between meetings.
                  </p>
                </div>
                <div className="grid2 mt-8">
                  <div className="card">
                    <h3>What is in it</h3>
                    <CheckList items={REPORT_INCLUDES} />
                  </div>
                  <div className="card" style={{ background: '#FAFAF7' }}>
                    <h3>What is kept out of it</h3>
                    <CrossList items={REPORT_EXCLUDES} />
                  </div>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 16. FIT + WHAT WE NEED ═══ */}
          <section className="sec dotbg" id="fit">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Fit</span>
                  <h2>Who this suits, and who it does not</h2>
                  <p className="lead">
                    We would rather turn work down than take a retainer that was never going to
                    work. Read both lists honestly before you enquire.
                  </p>
                </div>
                <div className="grid2 mt-8">
                  <div className="card">
                    <h3>A good fit</h3>
                    <CheckList items={GOOD_FIT} />
                  </div>
                  <div className="card">
                    <h3>Not a good fit</h3>
                    <CrossList items={POOR_FIT} />
                  </div>
                </div>
                <div className="card mt-8">
                  <h3>What we need from you</h3>
                  <p style={{ fontSize: 14, marginTop: 4 }}>
                    Short list, but the work stalls without it. Every account below stays in your
                    name, not ours.
                  </p>
                  <CheckList items={CLIENT_INPUTS} />
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 17. MARKET + DEMAND ═══ */}
          <section className="sec">
            <div className="wrap">
              <MotionFadeUp>
                <span className="eyebrow">The London SEO market</span>
                <h2 style={{ maxWidth: 760 }}>
                  SEO for businesses in every London borough
                </h2>
                <div style={{ maxWidth: 780, marginTop: 12 }}>
                  <p className="lead">
                    We work with businesses in every London borough, from a City law firm to a
                    Croydon clinic, remotely with regular video reviews. Local work and national
                    organic run together, so you show up whichever way a buyer searches.
                  </p>
                </div>
                <div className="grid2 mt-8">
                  <div className="card">
                    <h3>SEO in North London</h3>
                    <p style={{ fontSize: 14 }}>
                      Barnet, Islington, Camden, Haringey and Enfield. Many North London firms are
                      trades, clinics and professional practices that serve a few postcodes, so the
                      work leans on the map pack, reviews and one strong page per area you actually
                      cover, rather than a page for every borough.
                    </p>
                  </div>
                  <div className="card">
                    <h3>SEO in East London</h3>
                    <p style={{ fontSize: 14 }}>
                      Hackney, Tower Hamlets, Shoreditch, Stratford and Canary Wharf. East London mixes
                      tech and fintech firms that sell nationally with independent retail and
                      hospitality, so the plan usually pairs national content and AI SEO with local
                      search for the shopfront.
                    </p>
                  </div>
                </div>
                <div style={{ maxWidth: 780, marginTop: 20 }}>
                  <p className="lead">
                    We also work with businesses in Kensington, Hammersmith, Brixton, Lambeth,
                    Clerkenwell and Covent Garden. The rule is the same everywhere: a borough page
                    only where that borough has its own search demand.
                  </p>
                  <div className="pills">
                    <Link href="/uk/london">London overview</Link>
                    <Link href="/uk/london/web-design">London web design</Link>
                    <Link href="/uk/seo">UK SEO</Link>
                    <Link href="/uk/local-seo">Local SEO</Link>
                    <Link href="/uk/ai-seo">AI search &amp; GEO</Link>
                    <Link href="/uk/ecommerce-seo">Ecommerce SEO</Link>
                    <Link href="/uk/shopify-seo">Shopify SEO</Link>
                    <Link href="/uk/seo-audit">Technical SEO audit</Link>
                    <Link href="/blog/seo-cost-uk-2026">SEO cost in the UK</Link>
                    <Link href="/blog/best-seo-agencies-uk">Best SEO agencies UK</Link>
                  </div>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 18. SOURCES ═══ */}
          <section className="sec dotbg" id="sources">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Sources</span>
                  <h2>Where the figures on this page come from</h2>
                  <p className="lead">
                    Every external number above is linked to its primary source so you can check it
                    rather than take our word for it. The first four were verified on 25 August 2026; the rest, including both price sources, were re-read on 30 November 2026.
                  </p>
                </div>
                <ol className="srcs mt-8">
                  {SOURCES.map((s) => (
                    <li key={s.id}>
                      <a href={s.url} target="_blank" rel="noopener">
                        {s.title}
                      </a>
                      <span className="pub">{s.label}</span>
                      <p>{s.note}</p>
                    </li>
                  ))}
                </ol>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 19. AUTHOR ═══ */}
          <section className="sec">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ maxWidth: 780 }}>
                  <span className="eyebrow">Who wrote this</span>
                  <h2>The person accountable for this page</h2>
                </div>
                <div className="mt-6">
                  <AuthorCard variant="light" />
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 20. FAQ ═══ */}
          <section className="sec dotbg" id="faq">
            <div className="wrap">
              <MotionFadeUp>
                <div style={{ textAlign: 'center' }}>
                  <span className="eyebrow">FAQ</span>
                  <h2>London SEO questions we get asked</h2>
                </div>
                <div className="faq-grid">
                  <aside className="faq-sidebar">
                    <span className="faq-sidebar-topics">Topics</span>
                    <nav className="faq-sidebar-nav">
                      {FAQ_CATEGORIES.map((c) => (
                        <a key={c.key} href={`#faq-${c.key}`}>
                          {c.label}
                          <span className="faq-nav-count">
                            {FAQ_ITEMS.filter((f) => f.category === c.key).length}
                          </span>
                        </a>
                      ))}
                    </nav>
                    <div className="faq-sidebar-cta">
                      <ModalCTAButton
                        label="Still have a question? Ask the founder →"
                        region="uk"
                        modalVariant="seo"
                        btnVariant="secondary-light"
                      />
                      <p>Replies within one business day.</p>
                    </div>
                  </aside>

                  <div>
                    {FAQ_CATEGORIES.map((c) => (
                      <div key={c.key} id={`faq-${c.key}`} style={{ marginBottom: 40 }}>
                        <div className="faq-cat-header">
                          <span className="faq-cat-bar" />
                          <p className="faq-cat-label">{c.label}</p>
                        </div>
                        {FAQ_ITEMS.filter((f) => f.category === c.key).map((f) => (
                          <details key={f.question} className="faq-item">
                            <summary>
                              <span className="q-text">{f.question}</span>
                              <span className="chevron">
                                <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
                                  <path
                                    d="M3 5L7 9L11 5"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </summary>
                            <div className="faq-ans">
                              <p>{f.answer}</p>
                            </div>
                          </details>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 21. FINAL CTA ═══ */}
          <section className="sec">
            <div className="wrap">
              <MotionFadeUp>
                <div className="finalcta">
                  <h2>Ready to rank in London and in AI answers?</h2>
                  <p>
                    Start with a free SEO audit. We will show you where you stand today across
                    Google and AI search, with no cost and no obligation, then give you an honest
                    plan to close the gap.
                  </p>
                  <div className="cta-actions">
                    <ModalCTAButton
                      label="Get a free SEO audit →"
                      region="uk"
                      modalVariant="seo"
                      btnVariant="secondary-light"
                    />
                    <a className="cta-outline" href="/uk/london">
                      See our full London page
                    </a>
                  </div>
                </div>
              </MotionFadeUp>
            </div>
          </section>

          {/* ═══ 22. CITY + SERVICE LINKS ═══ */}
          <CityLinksUK currentCity="london" currentService="seo" />
        </main>
        <Footer />
      </div>
    </>
  );
}
