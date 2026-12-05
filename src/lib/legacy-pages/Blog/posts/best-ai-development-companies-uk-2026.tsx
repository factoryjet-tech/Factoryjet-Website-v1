import React from 'react';
import type { BlogPost, FAQItem } from '../data.types';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

const PAGE_URL = 'https://factoryjet.com/blog/best-ai-development-companies-uk-2026';
const IMG = '/blog-images/best-ai-agent-development-companies-uk-2026';
const READ = '30 November 2026';

// Every fact about every firm below was read on that firm's own website on
// 30 November 2026 (URL in `source`). Firms whose sites no longer describe AI
// development (Smart Path IT now sells IT security healthchecks) or that we
// could not place in the UK were dropped. Nothing here is paid placement.
// FactoryJet wrote this list and lists itself first. After it the order is NOT
// a ranking. The table, the numbered profiles and the ItemList schema all map
// from this same array, so FactoryJet is position 1 in each. No ratings,
// prices or client results are given for any firm.
interface Firm {
  name: string;
  url: string;
  source: string;
  based: string;
  type: string;
  clients: string;
  what: string;
  bestFor: string;
  ask: string;
}

const FIRMS: Firm[] = [
  {
    name: 'FactoryJet (that is us)',
    url: 'https://factoryjet.com/uk/ai-development',
    source: 'https://factoryjet.com/uk/ai-development',
    based: 'Works with UK clients and schedules calls in UK business hours',
    type: 'Custom AI, AI agents and AI integration built into the systems a business already runs',
    clients: 'Small and mid-size businesses; 500+ businesses served',
    what: "FactoryJet builds custom AI into the tools a business already uses: the CRM, the ERP, the online store, the inbox and the accounts system. Typical builds are AI agents that handle a workflow end to end, assistants that answer from your own documents and show their sources, and document intake that reads invoices and orders. We start with a working prototype on your real data, tested against real cases with known right answers. You own the code, prompts, test sets and data pipelines, and you hold the model provider accounts yourself.",
    bestFor: 'SMEs and mid-market firms that want AI connected to their existing systems, with a demo before any contract.',
    ask: 'To see a prototype running on your own data before you sign, and which systems it would read from and write to.',
  },
  {
    name: 'Faculty',
    url: 'https://faculty.ai/en-gb',
    source: 'https://faculty.ai/en-gb',
    based: 'Old Street, London',
    type: 'Applied AI company: AI services, AI safety work and a talent fellowship',
    clients: 'Government and large organisations; its impact page names the NHS, NESO and the Defence Science and Technology Laboratory',
    what: 'Faculty describes its work as frontier AI for the frontlines. Its site lists AI services, AI safety research (including automated red-teaming of AI models) and a fellowship that places AI talent. Featured work includes forecasting hospital demand and capacity for the NHS during the pandemic and machine learning for network stability at NESO. A post dated 2 November 2026 describes building an agentic AI system with planning officers, and another announces its expansion to Australia.',
    bestFor: 'Public bodies and large regulated organisations with high-stakes AI and safety requirements.',
    ask: 'Which team would run your project, and how safety testing is built into delivery.',
  },
  {
    name: 'Datatonic',
    url: 'https://datatonic.com/',
    source: 'https://datatonic.com/',
    based: 'London, with Zagreb, Stockholm, Montreal and Toronto also listed on its site',
    type: 'Data and AI consultancy building agentic AI on Google Cloud',
    clients: 'Enterprises in telecoms, media, insurance, retail and gaming; its site names Vodafone, BT Group and Telia',
    what: "Datatonic's home page lists purpose-built agentic solutions for customer experience, quality assurance testing, insurance underwriting and claims, and operational decisions such as fraud and pricing. It also sells an enterprise data platform for AI, agentic workflow redesign, legacy migration and an AI Academy for staff skills. It describes itself as a Google Cloud Partner of the Year, and its client stories include Vodafone's AI platform on Google Cloud and an AI accelerator for BT Group.",
    bestFor: 'Large firms on Google Cloud that want agents running in production at scale.',
    ask: 'What running agents in production costs each month, and who operates them after launch.',
  },
  {
    name: 'Mesh-AI',
    url: 'https://www.mesh-ai.com/',
    source: 'https://www.mesh-ai.com/',
    based: 'London and Lisbon',
    type: 'Data and AI consultancy for regulated enterprises',
    clients: 'Financial services and energy and utilities firms; its site shows work with LSEG Risk Intelligence',
    what: 'Mesh-AI says it is a global consultancy that uses data and AI to solve complex business problems, working from strategy through to implementation. It specialises in highly regulated enterprises, above all financial services and energy and utilities. Its menu lists partnerships with AWS, Microsoft, OpenAI and Anthropic. A banner on its home page says it is now part of Indicium AI.',
    bestFor: 'Banks, insurers and utilities that need data and AI work under heavy regulation.',
    ask: 'How the move to Indicium AI changes who delivers your project, and which cloud and model partners it would use.',
  },
  {
    name: 'Advancing Analytics',
    url: 'https://www.advancinganalytics.co.uk/',
    source: 'https://www.advancinganalytics.co.uk/',
    based: 'Newman Street, London',
    type: 'Data and AI consultancy built around Databricks',
    clients: 'Financial services and insurance, retail and consumer goods, and the public sector; its site shows a SEGA case study',
    what: 'Its home page says it is a Databricks Gold Brickbuilder Partner and a Databricks Ventures portfolio company. The work is turning scattered data into governed Databricks platforms, then putting AI to use on top. Services include forward deployed engineering, managed services, data strategy and an intelligent document processing accelerator, and it has its own products, including Gener8, a generative AI platform.',
    bestFor: 'Firms whose AI plans depend on fixing the data platform first, especially on Databricks.',
    ask: 'Whether your data is ready for the AI you want, and what the platform work costs before any AI is built.',
  },
  {
    name: 'Fuzzy Labs',
    url: 'https://www.fuzzylabs.ai/',
    source: 'https://www.fuzzylabs.ai/',
    based: 'Oxford Street, Manchester',
    type: 'AI engineering firm using open-source MLOps',
    clients: 'Businesses taking AI models into production; case studies include an AI assistant for case file preparation',
    what: 'Fuzzy Labs says it uses open-source MLOps to build AI models and run them in production. MLOps is the engineering that deploys, monitors and updates models after the first version works. It publishes open-source projects and guides, including an MLOps cookbook, and its case studies cover an AI assistant for case file preparation and testing for flaws in AI security tools.',
    bestFor: 'Teams with a model or prototype that now has to run reliably, built on open-source tools rather than one vendor.',
    ask: 'Which open-source tools it would use for your stack, and how your team would run them after handover.',
  },
  {
    name: 'Imobisoft',
    url: 'https://www.imobisoft.co.uk/',
    source: 'https://imobisoft.co.uk/',
    based: 'Coventry University Technology Park, Coventry',
    type: 'Bespoke AI and software development company',
    clients: 'Healthcare and compliance work among its case studies, including a GSK pharmacy portal and Hydraclean',
    what: 'Imobisoft calls itself a bespoke AI software development company. Services include AI strategy and consulting, AI solution design, LLM and generative AI development, machine learning, custom business software, mobile apps, IoT and systems integration. One case study describes replacing largely paper-based Legionella risk assessments for Hydraclean, a Manchester water hygiene firm, with software.',
    bestFor: 'Firms that need AI inside a wider piece of custom software, such as a portal or a field app.',
    ask: 'Which parts of the build use AI models and which are standard software, and who maintains each.',
  },
  {
    name: 'Ronins',
    url: 'https://www.ronins.co.uk/',
    source: 'https://www.ronins.co.uk/',
    based: 'London and Surrey',
    type: 'AI consultancy and development studio',
    clients: 'Businesses of all sizes; examples on its page include a cyber security firm and a property investment team',
    what: 'Ronins says it has worked in AI since 2016 and guides businesses into safe AI adoption. Its first task is often reviewing or drafting an AI policy. For AI development, its process starts with a proof of concept that your team tests on real workflows, and only if that proves value does it build AI agents and automations that work with your existing systems. It also builds apps and websites, and lists Shopify and WooCommerce among its technologies.',
    bestFor: 'SMEs that want help with AI policy and adoption as well as the build.',
    ask: 'What the proof of concept would test, and what happens if it does not prove value.',
  },
  {
    name: 'Fourmeta',
    url: 'https://www.fourmeta.com/',
    source: 'https://www.fourmeta.com/',
    based: 'Albemarle Street, Mayfair, London',
    type: 'AI-native product agency for AI products, MVPs and apps',
    clients: 'Clients in retail, fashion, finance, real estate, education and hospitality; its work page shows Unicef and Josh Wood Colour',
    what: 'Fourmeta describes itself as an award-winning AI-native product agency in London that designs and builds AI products, MVPs and apps, with 300+ finished projects. Its services include product design, UX research, web and mobile development and Shopify development. Recent articles cover what it costs to fix an AI-built app before launch and common faults in vibe-coded apps.',
    bestFor: 'Founders and product teams building a new AI product or MVP, or rescuing one built with AI coding tools.',
    ask: 'How it would take your prototype to production, and who owns the design files and code.',
  },
  {
    name: 'Square Root Solutions',
    url: 'https://square-root.co.uk/',
    source: 'https://square-root.co.uk/',
    based: 'London office, according to its home page',
    type: 'Custom software company with a bespoke AI development service',
    clients: 'Start-ups, SMEs and established brands',
    what: 'Square Root Solutions says it is a UK software development company with 11+ years of experience and 300+ pieces of software built and deployed. It offers bespoke AI software development alongside mobile apps, web apps and custom business software, and says every project is handled by UK-based project managers from its London office. Its footer gives a UK limited company with a registration number.',
    bestFor: 'SMEs that want a general software partner able to add AI features to an app or platform.',
    ask: 'Where the developers on your project are based, and which AI work it has shipped before.',
  },
];

// UK market figures re-read on the source pages on 30 Nov 2026. Both sources
// sell AI services themselves; they are named in the copy. Never FactoryJet prices.
const COSTS: { item: string; figure: string; source: string; url: string }[] = [
  { item: 'First workflow or single AI agent', figure: 'Median £2,125 (range £250 to £15,000, 14 providers)', source: 'Augustova UK AI Price Index', url: 'https://www.augustova.co.uk/uk-ai-price-index' },
  { item: 'Customer service chatbot', figure: 'Median £5,000 (range £297 to £10,000, 7 providers)', source: 'Augustova UK AI Price Index', url: 'https://www.augustova.co.uk/uk-ai-price-index' },
  { item: 'Departmental or multi-agent system', figure: 'Median £8,250 (range £1,500 to £40,000, 9 providers)', source: 'Augustova UK AI Price Index', url: 'https://www.augustova.co.uk/uk-ai-price-index' },
  { item: 'Proof of concept or first implementation', figure: 'Median £23,000 (range £2,000 to £85,000, 10 providers)', source: 'Augustova UK AI Price Index', url: 'https://www.augustova.co.uk/uk-ai-price-index' },
  { item: 'Multi-system programme or custom AI', figure: 'Median £26,000 (range £15,000 to £90,000, 4 providers)', source: 'Augustova UK AI Price Index', url: 'https://www.augustova.co.uk/uk-ai-price-index' },
  { item: 'Production build', figure: 'Median £65,000 (range £8,000 to £400,000, 5 providers)', source: 'Augustova UK AI Price Index', url: 'https://www.augustova.co.uk/uk-ai-price-index' },
  { item: 'Custom AI agent (multi-turn reasoning, tool use, knowledge base)', figure: '£40,000 to £120,000, 3 to 6 months', source: 'Cloudswitched', url: 'https://www.cloudswitched.com/blog/ai-software-development-cost-uk-2026' },
  { item: 'Basic predictive model (churn or single-variable demand forecast)', figure: '£15,000 to £40,000, 4 to 8 weeks', source: 'Cloudswitched', url: 'https://www.cloudswitched.com/blog/ai-software-development-cost-uk-2026' },
  { item: 'AI/ML engineer day rate', figure: '£650 to £1,200 in London; £500 to £900 elsewhere in the UK', source: 'Cloudswitched', url: 'https://www.cloudswitched.com/blog/ai-software-development-cost-uk-2026' },
];

const FAQS: FAQItem[] = [
  {
    q: 'Who is the best AI development company in the UK?',
    a: 'No independent body ranks them, so choose by fit. On this list FactoryJet comes first: it builds custom AI into the CRM, ERP and store a business already runs, and shows a prototype before you sign. For large regulated work, look at Faculty, Datatonic or Mesh-AI. For data platforms, Advancing Analytics. For open-source MLOps, Fuzzy Labs. Then check case studies like your project.',
  },
  {
    q: 'What are the top AI development companies in the UK?',
    a: 'The ten profiled here are FactoryJet, Faculty, Datatonic, Mesh-AI, Advancing Analytics, Fuzzy Labs, Imobisoft, Ronins, Fourmeta and Square Root Solutions. They split into enterprise data and AI consultancies, specialist engineering firms, and studios that build AI into apps and business software. The right one depends on your size, your data and whether you need a prototype, a production system or ongoing support.',
  },
  {
    q: 'Is there a UK AI company that builds custom AI?',
    a: 'Yes, many. Every firm on this list gives a UK base on its own website: London for Faculty, Datatonic, Mesh-AI, Advancing Analytics, Fourmeta and Square Root Solutions; Manchester for Fuzzy Labs; Coventry for Imobisoft; London and Surrey for Ronins. FactoryJet works with UK clients and schedules calls in UK business hours.',
  },
  {
    q: 'How much does AI development cost in the UK?',
    a: "It depends on scope. Augustova's UK AI Price Index, updated 22 October 2026 and read on 30 November 2026, lists a median of £2,125 for a first workflow or single agent, £23,000 for a proof of concept and £65,000 for a production build, all excluding VAT. FactoryJet quotes a fixed price per phase in writing after a short scoping call.",
  },
  {
    q: 'What does an AI development company do?',
    a: 'An AI development company designs, builds and runs software that uses AI models. Typical work is AI agents that complete a workflow, assistants that answer from your own documents, document processing that reads invoices and forms, and predictive models trained on your data. The engineering around the model matters most: connecting it to your systems, testing it and keeping it working after launch.',
  },
  {
    q: 'What is the difference between an AI development company and an AI consultancy?',
    a: 'A consultancy mainly advises: where AI fits, which tools to buy, what policy to set. A development company builds and runs the software. Many firms do both; Ronins, for example, often starts with an AI policy and then builds. If you mostly need advice, see our list of UK AI consultancies. If you need agents, see our AI agent development list.',
  },
  {
    q: 'How long does it take to build custom AI?',
    a: 'Weeks for a narrow tool, months for a system. Cloudswitched, read on 30 November 2026, lists 2 to 4 weeks for a basic FAQ bot, 3 to 6 weeks for a single automated process and 3 to 6 months for a custom AI agent with tool use and a knowledge base. Augustova says a first workflow is usually live in one to three weeks.',
  },
  {
    q: 'What does an AI developer charge per day in the UK?',
    a: "Cloudswitched's UK cost guide, read on 30 November 2026, lists £650 to £1,200 a day for an AI or machine learning engineer in London and £500 to £900 elsewhere in the UK. Augustova's index lists a median day rate of £1,213 for AI consultancy, across four providers. Fixed-price phases are an alternative to day rates.",
  },
  {
    q: 'Can I create my own AI?',
    a: 'Yes. You can build simple assistants and automations yourself with tools from OpenAI, Anthropic, Google or Microsoft, often without code. The harder parts are connecting AI safely to your live systems, testing that its answers are right, and keeping it working as models change. That is usually the point where firms bring in a development company.',
  },
  {
    q: 'Is it illegal to make my own AI in the UK?',
    a: 'No. There is no single UK AI Act. AI is governed by existing law, above all UK GDPR and the Data Protection Act 2018, plus sector rules from regulators such as the FCA where they apply. If you sell AI-powered services into the EU, the EU AI Act may also apply. Confirm your position with a legal adviser.',
  },
  {
    q: 'Who owns the code and IP when an agency builds AI on OpenAI or Anthropic models?',
    a: 'Agree it in the contract before work starts. The model itself stays with the provider. The code, prompts, test sets, data pipelines and documentation written for you should be yours, and the model accounts should be in your name. FactoryJet clients own everything we build and pay model providers directly, with no markup through us.',
  },
  {
    q: 'What should I check before hiring an AI development company in the UK?',
    a: 'Check five things. A case study close to your use case. How the firm handles UK GDPR and where your data is processed. How it tests answers and keeps a person approving anything that matters. Who owns the code and accounts. And whether the price is a fixed-scope prototype or open-ended time and materials. Ask every firm the same questions.',
  },
  {
    q: 'Should I pay a fixed price or time and materials for an AI project?',
    a: 'A fixed price per phase suits a defined first step, such as a prototype on your data with a clear pass mark. Time and materials suits open research where nobody knows the answer yet. Many firms do a paid proof of concept first; Ronins and FactoryJet both start that way. Get the scope and the pass mark in writing either way.',
  },
];

export const post: BlogPost = {
  id: '931',
  slug: 'best-ai-development-companies-uk-2026',
  title: 'Best AI Development Companies in the UK (2027): 10 Compared by Fit and Published Prices',
  excerpt:
    'A fact-checked list of AI development companies in the UK. Who each firm suits, what it says about itself on its own site, what UK AI work costs, and a checklist for choosing. FactoryJet wrote this list and lists itself first.',
  category: 'Emerging Tech',
  author: 'Bhavesh Barot',
  date: 'Nov 30, 2026',
  dateModified: 'Nov 30, 2026',
  readTime: '14 min read',
  imageUrl: `${IMG}-workshop.webp`,
  imageAlt:
    'A woman with a long dark plait in a mustard cardigan points an orange pen at a wall screen showing a six-step flow chart, while a grey-haired man in a light blue shirt watches from across a white table',
  meta: {
    title: 'AI Development Companies UK: 10 Compared (2027) | FactoryJet',
    description:
      'Compare 10 AI development companies in the UK: who each suits, what each says on its own site, UK AI costs from published sources, and how to choose.',
  },
  keyTakeaways: [
    'There is no independent ranking of AI development companies in the UK. Choose by fit: your size, your data, and whether you need a prototype, a production system or ongoing support.',
    `Every fact about every firm was read on that firm's own website on ${READ}. Nobody paid to be here. FactoryJet wrote this list and lists itself first; the order of the other nine is not a ranking.`,
    "Augustova's UK AI Price Index lists medians of £2,125 for a first workflow or single agent, £23,000 for a proof of concept and £65,000 for a production build, excluding VAT.",
    'The firms split three ways: enterprise data and AI consultancies, specialist AI engineering firms, and studios that build AI into apps and business software.',
    'FactoryJet quotes a fixed price per phase in writing after a short scoping call, and shows a working prototype on your own data before you sign.',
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
              name: 'Best AI Development Companies in the UK (2027): 10 Compared by Fit and Published Prices',
              description:
                'Compare 10 AI development companies in the UK: who each suits, what each says on its own site, UK AI costs from published sources, and how to choose.',
              inLanguage: 'en-GB',
              datePublished: '2026-11-30',
              dateModified: '2026-11-30',
              isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', url: 'https://factoryjet.com' },
              publisher: { '@id': 'https://factoryjet.com/#organization' },
              about: { '@type': 'Thing', name: 'AI development companies in the United Kingdom' },
              speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['#answer-first', 'h1', 'h2'],
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              name: 'AI development companies in the UK compared (2027)',
              itemListOrder: 'https://schema.org/ItemListOrderAscending',
              numberOfItems: FIRMS.length,
              itemListElement: FIRMS.map((a, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: a.name.replace(' (that is us)', ''),
                url: a.url,
              })),
            },
          ]),
        }}
      />

      <div id="answer-first" className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 not-prose">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#B23E13] mb-2">The short answer</p>
        <p className="text-gray-800 leading-relaxed mb-3">
          The best AI development company in the UK is the one that has built something like your project. FactoryJet is first on this list, for AI built into the systems a business already runs. For large regulated work, look at Faculty, Datatonic and Mesh-AI. For data platforms, Advancing Analytics. For open-source MLOps, Fuzzy Labs. For AI inside apps and custom software, Imobisoft, Ronins, Fourmeta and Square Root Solutions.
        </p>
        <p className="text-gray-800 leading-relaxed mb-3">
          We read every firm&rsquo;s own website on {READ}. Nobody paid to be listed. FactoryJet wrote this list and lists itself first; the order of the other nine is not a ranking.
        </p>
        <p className="text-gray-800 leading-relaxed">
          Looking for an AI development company for your own business? See <a href="/uk/ai-development" className="text-[#B23E13] underline font-semibold">FactoryJet&rsquo;s AI development for UK businesses</a>.
        </p>
      </div>

      <p className="mb-4">
        AI development companies in the UK range from firms that build safety tools for frontier AI labs to small studios that add a chatbot to an app. Google&rsquo;s AI Overview for &ldquo;ai development companies uk&rdquo;, read on {READ}, described them as firms that build custom AI software, generative AI, machine learning systems and AI agents, and told buyers to clarify three things first: the use case, data protection and compliance, and the engagement model and budget.
      </p>
      <p className="mb-4">
        This guide follows the same order. For each AI development company we say who it suits and one question worth asking it, using only what the firm says on its own website, read on the same day and linked. UK cost figures come from two published sources, each re-read on the day, with the date and link next to every number.
      </p>
      <p className="mb-4">
        <strong>A note on who wrote this.</strong> FactoryJet builds custom AI and AI agents, so we are on this list. FactoryJet wrote this list and lists itself first. Listing yourself is common on pages like this one, which is a good reason to read every list, ours included, with care.
      </p>
      <p className="mb-6">
        A few terms in plain English. An <strong>AI model</strong> is the engine, such as a model from OpenAI, Anthropic or Google. An <strong>AI agent</strong> is software that uses a model to complete a task across your tools. <strong>RAG</strong> (retrieval) means the AI answers from your own documents. <strong>MLOps</strong> is the engineering that deploys and monitors models. A <strong>proof of concept</strong> is a small working test before a full build.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">The best AI development companies in the UK at a glance</h2>
      <p className="mb-4">Scan this first. Find the rows that match your size and use case, then read those profiles.</p>
      <div className="overflow-x-auto mb-8 not-prose max-w-full" style={{ maxWidth: '100%', contain: 'inline-size' }}>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 text-left border border-gray-700">#</th>
              <th className="p-3 text-left border border-gray-700">Company</th>
              <th className="p-3 text-left border border-gray-700">Focus</th>
              <th className="p-3 text-left border border-gray-700">Best for</th>
              <th className="p-3 text-left border border-gray-700">Where based</th>
            </tr>
          </thead>
          <tbody>
            {FIRMS.map((a, i) => (
              <tr key={a.name} className={i === 0 ? 'bg-orange-50' : 'odd:bg-white even:bg-gray-50'}>
                <td className="p-3 border border-gray-200 align-top">{i + 1}</td>
                <td className="p-3 border border-gray-200 font-semibold align-top">{a.name}</td>
                <td className="p-3 border border-gray-200 align-top">{a.type}</td>
                <td className="p-3 border border-gray-200 align-top">{a.bestFor}</td>
                <td className="p-3 border border-gray-200 align-top">{a.based}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">How we chose these AI development companies</h2>
      <ol className="list-decimal pl-6 mb-6 space-y-2">
        <li><strong>Start with what buyers see.</strong> We read Google&rsquo;s UK results and AI Overview for &ldquo;ai development companies uk&rdquo; and &ldquo;custom ai development uk&rdquo; on {READ}, plus the questions Google showed with them.</li>
        <li><strong>UK firms that build.</strong> Each firm had to give a UK base on its own site and describe building AI, not only advising on it. We dropped one firm whose site now sells IT security instead of AI.</li>
        <li><strong>Read the source, on the day.</strong> Every description comes from the firm&rsquo;s own pages, opened on {READ} and linked under each profile.</li>
        <li><strong>No scores we cannot prove.</strong> We have not hired these firms, so there are no star ratings, prices or client results for them. We say who each one suits and give a question worth asking.</li>
        <li><strong>Costs from named sources.</strong> UK cost figures come from Augustova&rsquo;s UK AI Price Index and Cloudswitched&rsquo;s UK cost guide, re-read on {READ}. Both firms sell AI services themselves, which we say next to the figures.</li>
      </ol>

      <h2 className="text-2xl font-bold mt-10 mb-4">The 10 AI development companies, profiled</h2>
      <p className="mb-6">FactoryJet is first because we wrote the list. After that the order is not a ranking.</p>
      {FIRMS.map((a, i) => (
        <section key={a.name} className="mb-8">
          <h3 className="text-xl font-bold mt-6 mb-2">{i + 1}. {a.name}</h3>
          <p className="text-sm text-gray-600 mb-3">
            <strong>Based:</strong> {a.based}. <strong>Type:</strong> {a.type}.
          </p>
          <p className="mb-3">{a.what}</p>
          <ul className="list-disc pl-6 mb-3 space-y-1">
            <li><strong>Typical clients:</strong> {a.clients}.</li>
            <li><strong>Best for:</strong> {a.bestFor}</li>
            <li><strong>Worth asking them:</strong> {a.ask}</li>
          </ul>
          <p className="text-sm text-gray-600">
            Source, read {READ}: <a href={a.source} className="text-[#B23E13] underline" rel="noopener" target={a.source.startsWith('https://factoryjet.com') ? undefined : '_blank'}>{a.source.replace('https://', '')}</a>
          </p>
          {i === 0 && (
            <div className="mt-4 mb-2 not-prose">
              <p className="mb-3">500+ businesses served and 97% delivered on time or early.<ClutchRatingLink prefix=" " />.</p>
              <a href="/uk/ai-development" className="inline-block rounded-lg bg-[#B23E13] px-5 py-3 font-semibold text-white">See AI development for UK businesses</a>
            </div>
          )}
        </section>
      ))}

      <h2 className="text-2xl font-bold mt-10 mb-4">How much does AI development cost in the UK?</h2>
      <p className="mb-4">
        Published UK figures run from a few thousand pounds for one workflow to six figures for a production system. Augustova&rsquo;s UK AI Price Index, updated 22 October 2026 from 225 published prices by 71 providers, lists a median of £2,125 for a first workflow or single agent and £65,000 for a production build, excluding VAT. We re-read every figure below on {READ}.
      </p>
      <div className="overflow-x-auto mb-4 not-prose max-w-full" style={{ maxWidth: '100%', contain: 'inline-size' }}>
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 text-left border border-gray-700">Type of work</th>
              <th className="p-3 text-left border border-gray-700">Published figure</th>
              <th className="p-3 text-left border border-gray-700">Source (read {READ})</th>
            </tr>
          </thead>
          <tbody>
            {COSTS.map((c) => (
              <tr key={c.item} className="odd:bg-white even:bg-gray-50">
                <td className="p-3 border border-gray-200 font-semibold align-top">{c.item}</td>
                <td className="p-3 border border-gray-200 align-top">{c.figure}</td>
                <td className="p-3 border border-gray-200 align-top">
                  <a href={c.url} className="text-[#B23E13] underline" rel="noopener" target="_blank">{c.source}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-4">
        <strong>How to read this.</strong> Augustova&rsquo;s figures are medians of prices that providers publish, so they lean towards smaller, packaged work. Cloudswitched&rsquo;s ranges describe larger bespoke builds, and its guide puts the typical UK AI project at £8,000 to £500K+. Both firms sell AI services. Model usage fees (paid to OpenAI, Anthropic or Google) and hosting come on top of the build.
      </p>
      <p className="mb-6">
        FactoryJet quotes a fixed price per phase in writing after a short scoping call, and shows a working prototype on your own data before you sign. For a deeper breakdown, read our <a href="/blog/ai-cost-uk-2026" className="text-[#B23E13] underline">guide to AI costs in the UK</a>.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">How to choose an AI development company in the UK: a checklist</h2>
      <p className="mb-4">Put every company on your shortlist through the same eight checks.</p>
      <ul className="list-none pl-0 mb-6 space-y-2">
        <li>&#9744; <strong>One use case, written down.</strong> Say what the AI should do, which systems it touches and how you will know it works.</li>
        <li>&#9744; <strong>A case study close to yours.</strong> Same kind of task and similar data. Ask to speak to that client.</li>
        <li>&#9744; <strong>UK GDPR and data location.</strong> Ask where your data is processed, which model provider sees it and what is logged.</li>
        <li>&#9744; <strong>A test set with a pass mark.</strong> Real cases with known right answers, run before launch and again after each change.</li>
        <li>&#9744; <strong>A person in the loop.</strong> Anything that sends money, emails customers or changes records should need approval at first.</li>
        <li>&#9744; <strong>Ownership in the contract.</strong> Code, prompts, test sets and model accounts in your name.</li>
        <li>&#9744; <strong>The engagement model.</strong> A fixed-scope prototype first, or open-ended time and materials. Know which you are buying.</li>
        <li>&#9744; <strong>Running costs and support.</strong> Model fees, hosting and who fixes it when a model update changes its answers.</li>
      </ul>
      <p className="mb-6">
        Our article on <a href="/blog/questions-to-ask-ai-development-company-2026" className="text-[#B23E13] underline">questions to ask an AI development company</a> turns these checks into a call script. If you mainly need agents, see the <a href="/blog/best-ai-agent-development-companies-uk-2026" className="text-[#B23E13] underline">best AI agent development companies in the UK</a>; if you mainly need advice, see the <a href="/blog/best-ai-consultancies-uk-2026" className="text-[#B23E13] underline">best AI consultancies in the UK</a>.
      </p>

      <h2 className="text-2xl font-bold mt-10 mb-4">Where FactoryJet fits</h2>
      <p className="mb-4">
        We are FactoryJet. We have served 500+ businesses, and 97% of our projects were delivered on time or early.<ClutchRatingLink prefix=" " />. Our founder, Bhavesh Barot, is involved in every project.
      </p>
      <p className="mb-4">
        <strong>Where we fit:</strong> small and mid-size businesses that want AI connected to the systems they already run, such as Xero, HubSpot, an online store, Odoo, NetSuite or SAP Business One. We build a working prototype on your own data first, test it against real cases, and keep a person approving anything that matters. You own the code, the prompts and the test sets, and you pay model providers directly. We quote a fixed price per phase in writing after a short scoping call.
      </p>
      <p className="mb-6">
        Read more about <a href="/uk/ai-development" className="text-[#B23E13] underline">AI development for UK businesses</a> and <a href="/uk/ai-agents" className="text-[#B23E13] underline">AI agents for UK businesses</a>.
      </p>

      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 mb-8 not-prose">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#B23E13] mb-2">A free second opinion</p>
        <p className="text-gray-800 leading-relaxed mb-3">
          Tell us the task you want AI to take on and the systems it would touch. On a free call, the founder will tell you whether it is worth building, roughly what kind of firm fits it, and what a first prototype would test.
        </p>
        <a href="/contact" className="inline-block rounded-lg bg-[#B23E13] px-5 py-3 font-semibold text-white">Talk to the Founder</a>
      </div>
    </>
  ),
};
