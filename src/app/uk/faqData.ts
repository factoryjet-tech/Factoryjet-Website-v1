// Single source of truth for the /uk homepage FAQ.
//
// Both the visible accordion (sections/FAQ.tsx) and the FAQPage JSON-LD
// (schema.ts) read this one array. Do not hand-maintain a second copy.
//
// Until 2026-08-04 schema.ts kept its own literal and it had drifted: it
// carried a question that never rendered on the page ("Why is FactoryJet at a
// fixed, transparent price?", whose answer named a head office the page never
// mentions) and a WhatsApp number that did not match the visible one. Schema
// that does not match visible content is a Google structured-data violation,
// so the array below is the only place this content is allowed to live.

export type UkFaqCategoryId =
  | "web-design"
  | "ecommerce"
  | "ai-agents"
  | "ai-seo"
  | "general";

export type UkFaq = {
  cat: UkFaqCategoryId;
  q: string;
  a: string;
};

/** Display labels, in sidebar order. Counts are derived, never hardcoded. */
export const UK_FAQ_CATEGORY_LABELS: ReadonlyArray<{
  id: UkFaqCategoryId;
  label: string;
}> = [
  { id: "web-design", label: "Web Design & Development" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "ai-agents", label: "AI Agents" },
  { id: "ai-seo", label: "AI SEO: GEO/AEO/AIO" },
  { id: "general", label: "General" },
];

export const UK_FAQS: UkFaq[] = [
  {
    cat: "web-design",
    q: "How much does a website cost in the UK in 2027?",
    a: "Most UK businesses pay £3,000 to £6,000 for a professionally built website, according to Whito, a UK price guide (read 30 November 2026). A five-page agency brochure site sat at £3,000 to £5,000 on the same guide. Page count, custom design and integrations move the price. These are market ranges, not our prices: FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign. Website costs are also a legitimate business expense with HMRC.",
  },
  {
    cat: "web-design",
    q: "Who are the best digital agencies in the UK?",
    a: "FactoryJet is our first pick for UK firms that want the website, the online shop, AI agents and search work from one team: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. To judge any agency, ask to see live work in your sector, a fixed written scope, who writes the code, and whether the site will be readable by AI answer engines. Our UK lists of the best web design agencies, the best SEO agencies and the top ecommerce development agencies compare the field, with FactoryJet first.",
  },
  {
    cat: "web-design",
    q: "How long does it take to build a website in the UK?",
    a: "A business website of up to 5 pages can go live in under 7 days. Larger sites take a few weeks, set out in a written timeline before work starts. Our faster turnaround comes from building on a component-based architecture with AI-augmented development workflows, not from cutting corners. Every build includes responsive design, SEO optimisation, AI search readiness, and full quality assurance.",
  },
  {
    cat: "web-design",
    q: "What is the difference between a web designer and a web developer?",
    a: "A web designer focuses on the visual appearance, layout, typography, colours, and user experience. A web developer writes the code that makes the design functional, handling databases, server logic, and interactive features. At FactoryJet, every project gets both: our AI-augmented process handles design and development together, so you get a site that looks stunning and performs flawlessly without hiring two separate teams.",
  },
  {
    cat: "web-design",
    q: "Is WordPress still good for business websites in 2027?",
    a: "WordPress powers roughly 43% of all websites globally and remains a viable option for many businesses. It needs regular plugin and security updates, and heavy themes can make pages slow on a phone. We build most new sites on Next.js because pages are rendered on the server, load fast and are easy for search and AI crawlers to read. If your team already runs WordPress well, we can work with it.",
  },
  {
    cat: "web-design",
    q: "Can I claim web design as a business expense in the UK?",
    a: "Yes. Website design, development, hosting, domain registration, SEO, AI agent development, and ongoing digital marketing are all legitimate business expenses in the UK. For limited companies, these reduce your corporation tax liability at the current rate of 19% to 25%. For sole traders, they reduce your income tax. In practice this means tax relief lowers the effective cost of a project by 19% to 25% after the deduction. AI agent development and ongoing SaaS-style costs are also fully deductible. Consult your accountant for advice specific to your situation.",
  },
  {
    cat: "web-design",
    q: "What is Next.js and why should my UK business use it?",
    a: "Next.js is a React-based framework used by Stripe, Vercel, TikTok, and Netflix for their websites. It delivers server-side rendering for instant load times, automatic code splitting for performance, built-in SEO optimisation, and static site generation for maximum speed. FactoryJet builds every UK client website on Next.js 15: the latest version, paired with Tailwind CSS 4. The result is websites that load in under two seconds, score 90+ on Lighthouse, and are readable by both Google and AI search engines like ChatGPT and Perplexity.",
  },
  {
    cat: "ecommerce",
    q: "Shopify vs WooCommerce, which is better for UK businesses in 2027?",
    a: "Shopify suits most UK SMBs; WooCommerce suits businesses that need deep customisation. Shopify manages hosting, security, payments and updates for you, so a small team can run a shop without a developer on call, in exchange for a monthly subscription plus card fees. WooCommerce is free software on top of WordPress, so you control everything, but you also own hosting, security and updates. If you already run WordPress, or your products have complex options and integrations, WooCommerce usually wins. We build on both and recommend after looking at your catalogue, your team and your integrations, not our preference.",
  },
  {
    cat: "ecommerce",
    q: "How much does an ecommerce website cost in the UK?",
    a: "Whito, a UK price guide, listed £5,000 to £20,000 or more for an ecommerce website (read 30 November 2026). Platform subscriptions, apps and card fees come on top. Catalogue size, theme customisation and integrations with stock or accounts decide where a store lands. These are market ranges, not our prices: FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign. Builds include UK payment gateways (Stripe, PayPal, Klarna, Apple Pay), Royal Mail and DPD shipping, and ecommerce SEO.",
  },
  {
    cat: "ecommerce",
    q: "How do I start an online store in the UK?",
    a: "Starting an online store in the UK involves platform selection (Shopify or WooCommerce), store design and development, product catalogue setup, UK payment gateway integration (Stripe, PayPal, Klarna), shipping configuration (Royal Mail, DPD, Evri), and launch-ready e-commerce SEO. You will also need to register for VAT if your turnover exceeds £90,000 and comply with UK consumer rights regulations for online selling including 14-day cooling-off periods. FactoryJet provides end-to-end support from platform selection through post-launch optimisation, typically delivering a fully functional store in 3 to 6 weeks.",
  },
  {
    cat: "ecommerce",
    q: "What is headless commerce and is it right for my business?",
    a: "Headless commerce separates your storefront (what customers see) from your backend (inventory, payments, orders). This allows you to build a blazing-fast frontend using modern frameworks like Next.js while connecting to Shopify or WooCommerce for the commerce engine. It is ideal for businesses with high traffic, complex product catalogues, or multi-channel selling needs. For most UK SMBs, a standard Shopify or WooCommerce build is more cost-effective. FactoryJet recommends headless architecture only when the performance and flexibility benefits justify the additional investment.",
  },
  {
    cat: "ecommerce",
    q: "How long does it take to build an e-commerce store in the UK?",
    a: "With FactoryJet, a Shopify or WooCommerce store can be designed, built and launched in a few weeks, with the timeline set out in writing before work starts. This includes custom theme development, product data migration if applicable, UK payment gateway integration, shipping configuration, and launch-ready e-commerce SEO. Our faster turnaround comes from building on a component-based architecture with AI-assisted development, not from cutting corners.",
  },
  {
    cat: "ai-agents",
    q: "What is an AI agent and how is it different from a chatbot?",
    a: "A chatbot follows a script. If the question does not match the script, it fails. An AI agent uses a large language model to read the question in plain language, work out what is being asked, and then take steps to finish the job: look something up, write a record, book a slot, or hand over to a person. The industry calls this agentic AI. In practice an agent can qualify a sales enquiry, chase a missing document, or process a return end to end, and it gets better as you feed it real examples of good and bad answers.",
  },
  {
    cat: "ai-agents",
    q: "How much does it cost to build an AI agent in the UK?",
    a: "Fulminous, a UK software firm, listed £8,000 to £25,000 for a simple single-task agent, £25,000 to £75,000 for a mid-range agent and £75,000 to £200,000 or more for a multi-agent system, all before VAT (read 30 November 2026). Integrations, autonomy and workflow complexity drive the cost. FactoryJet quotes a fixed price in writing after a short scoping call. We agree in the written scope what the agent must do and how we will measure it, then show it working on your own data before you sign off.",
  },
  {
    cat: "ai-agents",
    q: "What is agentic AI and why is everyone talking about it?",
    a: "Agentic AI means AI that plans and acts, not just answers. A normal assistant replies to a question. An agent breaks a goal into steps, calls the tools it needs, checks its own work, and escalates when it is stuck. It is getting attention because most business value sits in multi-step work rather than single answers: chasing a document, reconciling an order, qualifying a lead. We build agents with a narrow written job description, an explicit list of things they must never do, and a human handover path that always works.",
  },
  {
    cat: "ai-agents",
    q: "Can AI agents integrate with my existing business software?",
    a: "Yes. Modern AI agents connect with virtually any business system through APIs and integration protocols. FactoryJet builds agents that integrate with CRMs (HubSpot, Salesforce, Pipedrive), ERPs (SAP, ERPNext), email platforms (Gmail, Outlook), communication tools (Slack, Microsoft Teams, WhatsApp), e-commerce platforms (Shopify, WooCommerce), and custom databases. We use Model Context Protocol, an open standard for connecting AI tools to data, so your agent can read, write and act across the software you already run. Every connection is scoped: the agent only gets the access its job needs.",
  },
  {
    cat: "ai-agents",
    q: "Are AI agents GDPR compliant in the UK?",
    a: "All AI agents built by FactoryJet are designed for full GDPR compliance including data processing agreements, explicit consent mechanisms, data minimisation principles, right to erasure implementation, and complete audit trails. For UK financial services firms, legal practices, and healthcare organisations, we implement additional safeguards including role-based access controls and data residency requirements. We can deploy agents on UK-based infrastructure if data sovereignty is a concern.",
  },
  {
    cat: "ai-seo",
    q: "What is generative engine optimisation (GEO) and how is it different from traditional SEO?",
    a: "Generative engine optimisation is structuring your content so AI tools quote you. Google AI Overviews, ChatGPT, Perplexity and Claude answer a question directly and cite a handful of sources. GEO is the work of being one of those sources. Traditional SEO aims at a position in a list of links. GEO aims at being the sentence the answer is built from. In practice that means answering the question near the top of the page, keeping structured data honest, citing real sources, and making sure AI crawlers are not blocked.",
  },
  {
    cat: "ai-seo",
    q: "What is answer engine optimisation (AEO)?",
    a: "Answer engine optimisation focuses on winning the direct-answer positions in search results, featured snippets, People Also Ask boxes, knowledge panels, and AI-generated summaries, which Ofcom found on around 30% of searches. It targets answer positions that already exist in search results rather than competing only for traditional organic rankings, and it complements traditional SEO and GEO by capturing different types of search intent.",
  },
  {
    cat: "ai-seo",
    q: "Is SEO dead because of AI?",
    a: "No. Google still handles billions of searches a day, and organic remains the cheapest reliable channel for most UK businesses. What changed is where the answer appears. Ofcom found that around 30% of searches now return an AI overview, and that more than half of UK adults see those summaries often. Google’s own guidance says there are no extra requirements to appear in AI Overviews or AI Mode. So the work is the same fundamentals done properly: clear answers near the top, honest structured data, fast pages, and content worth quoting.",
  },
  {
    cat: "ai-seo",
    q: "How do I get my UK business mentioned in ChatGPT?",
    a: "Getting mentioned in ChatGPT requires creating authoritative, entity-rich content that large language models recognise as trustworthy. You also need to ensure AI crawlers (GPTBot, ClaudeBot, PerplexityBot) can access your site through proper robots.txt and Cloudflare configuration, implement structured data and schema markup, build brand authority through citations and mentions across authoritative web properties, and structure content in clear question-and-answer formats. Ofcom found that ChatGPT took 1.8 billion UK visits in the first eight months of 2025, so it is worth checking how it describes your business today.",
  },
  {
    cat: "ai-seo",
    q: "How much does SEO cost per month in the UK?",
    a: "Most UK businesses pay £500 to £5,000 a month for SEO, according to Gorilla Marketing, and LOCALiQ listed £500 to £5,000 or more a month for an agency (both read 30 November 2026). Competition, target keywords and content volume decide where you land. These are market ranges, not our prices. FactoryJet quotes a fixed monthly price in writing after a short scoping call, combining traditional SEO with AI SEO (GEO, AEO and AIO), and the retainer runs month to month.",
  },
  {
    cat: "ai-seo",
    q: "What is llms.txt and do I need it?",
    a: "llms.txt is an emerging technical standard that helps AI systems understand your website’s content structure, similar to how robots.txt guides search engine crawlers. It provides large language models with a structured map of your most important content, making it easier for ChatGPT, Claude, Perplexity, and Google AI Overviews to cite your business accurately. While not yet universally adopted, implementing llms.txt is a low-effort, high-potential action that positions your website for AI search visibility. FactoryJet includes llms.txt implementation as part of our AI SEO service.",
  },
  {
    cat: "ai-seo",
    q: "What is share of AI voice and how do I measure it?",
    a: "Share of AI voice measures how often AI assistants name your brand when someone asks a question you want to win. It is the AI version of share of voice in traditional marketing. We measure it by running the same list of buying questions through ChatGPT, Perplexity, Claude and Google AI Overviews on a schedule, then recording which brands get named and in what order. You get a number to track month to month, plus the exact answers, so you can see who is being quoted instead of you.",
  },
  {
    cat: "general",
    q: "How does FactoryJet deliver faster than a traditional agency?",
    a: "Three reasons, none of them cutting corners. First, we use AI across design, code review and testing, so senior engineers spend their hours on the parts that need judgement. Second, we build from a component library, so a new site is assembled and customised rather than rebuilt from nothing. Third, there is no account-manager layer between you and the people writing the code, which removes a whole round of relayed feedback. Most UK builds land in three to six weeks, and every one clears Lighthouse 90+ before it goes live.",
  },
  {
    cat: "general",
    q: "Do you work with businesses outside major UK cities?",
    a: "Yes. Our city-specific pages focus on major cities: Leeds, Manchester, Birmingham, Sheffield, Bristol, Edinburgh, Liverpool, Glasgow, Newcastle, and Nottingham, but we work with businesses across the entire United Kingdom. Whether you are in a market town, a suburban business park, or a rural area, you get the same team, the same written scope and the same fixed-price quote as a client in a major city.",
  },
  {
    cat: "general",
    q: "What industries does FactoryJet serve in the UK?",
    a: "We serve businesses across every major UK industry including financial services and FinTech, legal and professional services, fashion and retail, healthcare and health-tech, manufacturing, hospitality and tourism, education, technology and SaaS, construction and property, food and beverage, and creative industries. Our work spans B2B and B2C businesses, from solo founders and startups to companies with hundreds of employees. Each industry has specific digital requirements and we tailor our approach accordingly.",
  },
  {
    cat: "general",
    q: "What are the alternatives to FactoryJet?",
    a: "The main alternatives to FactoryJet are a large full-service agency, a specialist agency that does one thing such as Shopify or SEO, and a freelancer. A large agency adds account managers and retainers. A specialist goes deep on one channel. A freelancer suits small, well-defined jobs. FactoryJet sits between them: one senior team builds the site, the shop and the AI agents and does the search work, at a fixed price per agreed scope.",
  },
  {
    cat: "general",
    q: "Should I hire a full-service digital agency or a specialist?",
    a: "Hire a full-service digital agency when your website, online shop and search work depend on each other and you want one team accountable for all of it. Hire a specialist when one channel is the whole job, such as paid ads or a large brand campaign. FactoryJet covers build, Shopify and WooCommerce, AI agents and SEO on one stack, and we say so when a specialist would serve you better.",
  },
  {
    cat: "general",
    q: "How do I get started with FactoryJet?",
    a: "Start with a free digital audit. We analyse your current website, search visibility across Google and AI platforms, competitor positioning, and growth opportunities. The audit takes 48 hours to complete and includes specific, actionable recommendations. From there, we provide a custom proposal with transparent, fixed-price quoting, clear deliverables, and a realistic timeline. No obligation, no high-pressure sales. Email connect@factoryjet.com to begin.",
  },
];

/** Derived count for one category. Never hardcode these numbers. */
export const ukFaqCount = (cat: UkFaqCategoryId): number =>
  UK_FAQS.filter((f) => f.cat === cat).length;
