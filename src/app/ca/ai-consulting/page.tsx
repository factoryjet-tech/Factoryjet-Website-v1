import type { Metadata } from 'next';
import { Fragment } from 'react';
import HeroInlineForm from '@/components/HeroInlineForm';
import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import AuFaq from '@/app/au/components/AuFaq';
import VisualSlot from '@/app/au/components/VisualSlot';
import { DecisionWorkshopVisual, BuyBuildVisual, ConsultingJob } from '@/app/au/ai-consulting/ConsultingVisuals';
import '@/components/v2/AiAgentDevelopmentSections.css';
import '@/app/au/au-page.css';
import '@/app/au/ai-consulting/page.css';
import '@/app/ca/ca-page.css';
import { aiConsultingAlternates } from '@/data/hreflangMap';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';

/*
 * /ca/ai-consulting. Built 2026-12-06, Canada wave 1.
 * Research: pipeline/research/CA-MARKET-RESEARCH-2026-12-06.md
 *   "ai consulting / ai consultant / ai consultancy" 1,000 a month in Canada (one Google bucket),
 *   "ai consulting firm / company" 170, "ai consulting services" 140, "ai implementation" 140,
 *   Toronto 170, Vancouver 90, Montreal 90 (Google Ads, inside each city). Weakest top-10 site for
 *   "ai consulting" in Canada had 16 referring domains on 6 Dec 2026.
 * Layout: the /au/ai-consulting Family A page (same section ids, so its page.css applies).
 * Rules: no street address or office claim on the site (Burlington office is off-site only,
 *   decision of 29 Nov 2026); no FactoryJet prices; market ranges only, sourced.
 * Leads: the lead backend has no Canada region, so forms send region "us" and a ca_ source.
 */

const CANONICAL = 'https://factoryjet.com/ca/ai-consulting';
const UPDATED = '2026-12-06';
const TITLE = 'AI Consulting Canada | Toronto, Vancouver, Montreal | FactoryJet';
const DESCRIPTION =
  'AI consultants for Canadian businesses: we find where AI pays off, check your data against PIPEDA and Quebec Law 25, then build what we recommend.';
const H1 = 'AI Consulting in Canada: Find Where AI Pays Off, Then Build It';

/* ONE array drives the visible trail AND the BreadcrumbList JSON-LD. */
const crumbs = [
  { name: 'FactoryJet', url: 'https://factoryjet.com' },
  { name: 'Canada', url: 'https://factoryjet.com/ca' },
  { name: 'AI Consulting', url: CANONICAL },
];

/* ─── External sources (fetch-verified 2026-12-06, see comments) ─────── */
// OPC, PIPEDA in brief (modified 2024-05-01): PIPEDA "sets the ground rules for how private-sector
// organizations collect, use, and disclose personal information"; lists the 10 fair information principles.
const SRC_PIPEDA = 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/';
// OPC, Principles for responsible, trustworthy and privacy-protective generative AI technologies (7 Dec 2023).
// Applies separately to "organizations using generative AI". Quotes used: "Unless otherwise required, prompts
// should not be retained, used for secondary purposes, or disclosed." and "Avoid prompting a generative AI
// system to re-identify any previously de-identified data."
const SRC_OPC_GENAI = 'https://www.priv.gc.ca/en/privacy-topics/technology/artificial-intelligence/gd_principles_ai/';
// OPC, provincial laws: Alberta, BC and Quebec "have general private-sector laws that have been deemed
// substantially similar to PIPEDA".
const SRC_OPC_PROVINCIAL = 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/02_05_d_15/';
// DLA Piper (20 Sep 2023, SECONDARY: legisquebec returned 403 and the CAI page 404 on 2026-12-06): changes in
// force September 22, 2023 include "Transparency requirements for automated decision-making (i.e. artificial
// intelligence)". Copy says only that, not the wording of s.12.1.
const SRC_LAW25 = 'https://www.dlapiper.com/en-es/insights/publications/2023/09/quebec-privacy-compliance';
// OPC 2024-25 annual report (5 Jun 2025): "Bill C-27, which would have modernized PIPEDA, died on the order paper
// with the prorogation of Parliament in January 2025."
const SRC_C27 = 'https://www.priv.gc.ca/en/opc-actions-and-decisions/ar_index/202425/ar_202425/';
// LEGISinfo, Bill C-36 (45-1), Protecting Privacy and Consumer Data Act: introduced 15 Jun 2026, at second
// reading (last debated 30 Nov 2026). No AI provisions confirmed, so copy claims none.
const SRC_C36 = 'https://www.parl.ca/legisinfo/en/bill/45-1/c-36';
// ISED Voluntary Code of Conduct on generative AI (Sept 2023, modified 2026-06-04): 46 signatories listed.
const SRC_ISED_CODE = 'https://ised-isde.canada.ca/site/ised/en/voluntary-code-conduct-responsible-development-and-management-advanced-generative-ai-systems';
// Statistics Canada, The Daily, 27 May 2026: 19.2% of businesses used AI to produce goods or deliver services in
// the 12 months to Q2 2026, up from 12.2% in Q2 2025 and 6.1% in Q2 2024.
const SRC_STATCAN = 'https://www150.statcan.gc.ca/n1/daily-quotidien/260527/dq260527a-eng.htm';
// Holmes Computer Consultants, Toronto, updated 2026-12-01 (vendor-published CAD ranges): readiness assessment
// $5,000 to $25,000; cloud API integration pilot $15,000 to $60,000; workflow automation $30,000 to $120,000.
const SRC_COST_HOLMES = 'https://www.holmesconsultants.com/ai-implementation-cost-canada/';
// ChatGPT.ca, Markham (vendor-published, © 2026): boutique readiness $3,500 to $25,000, implementation $15,000
// to $80,000, retainer $2,500 to $8,000 a month, hourly $150 to $300.
const SRC_COST_CHATGPTCA = 'https://chatgpt.ca/services/ai-consulting-canada';
// CIFAR: "Our three National AI Institutes: Amii in Edmonton, Mila in Montreal, and the Vector Institute in Toronto".
const SRC_CIFAR = 'https://cifar.ca/ai/';
// Cohere about page: "founded in 2019 in Toronto".
const SRC_COHERE = 'https://cohere.com/about';

/* ─── FAQ source of truth (drives UI + FAQPage schema) ─────────────── */
const FAQ_CATEGORIES = [
  { key: 'basics',     label: 'AI consulting basics' },
  { key: 'choosing',   label: 'Choosing an AI consultant' },
  { key: 'engagement', label: 'Cost & how it works' },
  { key: 'data',       label: 'Privacy, data & build' },
  { key: 'canada',     label: 'AI in Canada' },
] as const;

const FAQ_ITEMS: { category: string; question: string; answer: string; links?: { href: string; label: string }[] }[] = [
  // ── AI consulting basics ──
  { category: 'basics', question: 'What does an AI consultant actually do?',
    answer: 'An AI consultant works out where AI is worth using in your business and how to use it safely. In practice that means sitting with the people who do the work, mapping how jobs flow today, finding the two or three tasks where AI saves real time, checking your data and privacy duties, and recommending whether to buy a tool or build one. A good one then helps you put it live.' },
  { category: 'basics', question: 'What is AI consulting?',
    answer: 'AI consulting is paid, expert advice on how a business should use artificial intelligence. It covers strategy (what AI should do for you), readiness (whether your data, systems and people are ready), governance (the rules for safe use) and implementation (getting a working system live). Some AI consulting services stop at advice. Others, like FactoryJet, also build what they recommend.' },
  { category: 'basics', question: 'What does an AI consulting company do?',
    answer: 'An AI consulting company does the job of a single AI consultant with a team behind it. That usually means strategy, data and engineering skills under one roof, so the firm can assess your business, run a pilot, and sometimes build and support the system. The biggest difference between AI consulting firms in Canada is whether they stop at a report or carry on into delivery.' },
  { category: 'basics', question: 'What does an AI implementation consultant do?',
    answer: 'An AI implementation consultant turns an AI plan into a working system. They choose the tool or design the build, connect it to your systems, test it with real users, write the usage rules and train staff. Many Canadian businesses hire one after a strategy project stalls. At FactoryJet, AI implementation consulting and engineering are done by the same senior team.' },
  { category: 'basics', question: 'What is an AI strategy consultant?',
    answer: 'An AI strategy consultant helps leadership decide where AI fits, in what order and under which rules. The output is a short plan: the use cases worth doing, the benefit and risk of each, the data and systems they need, and who is accountable. Strategy alone saves no hours, so ask whether the same consultant will help put the first use case live, or who will.' },
  { category: 'basics', question: 'What is the 30% rule in AI?',
    answer: 'There is no official 30% rule. The phrase is used loosely online, most often to mean that AI should handle a share of a task while people keep the judgment calls and the final check. We treat it as a reminder rather than a number: decide which steps a person must always review, and keep a human in charge of anything that affects a customer or an employee.' },
  { category: 'basics', question: 'How can I use AI in my business?',
    answer: 'Start with a job your team repeats every week and dislikes. Good first uses are drafting replies to common enquiries, reading invoices and purchase orders into QuickBooks, Sage or Xero, summarising calls into your CRM, answering after-hours calls, and preparing weekly reports. Pick one, measure how long it takes today, try a business version of ChatGPT, Claude, Copilot or Gemini, and build something custom only when the simple option runs out.' },
  { category: 'basics', question: 'Is AI going to replace consultants?',
    answer: 'No, but it is changing what consultants are paid for. AI makes research and slide writing cheap, so advice that only repackages information is losing value. What AI cannot do is understand how your business runs, weigh trade-offs with your team and take responsibility for the result. That is why we think the useful AI consultancy is one that can also engineer what it recommends.' },

  // ── Choosing an AI consultant ──
  { category: 'choosing', question: 'What are some reputable AI consulting companies in Canada?',
    answer: 'It depends on your size and goal. For large programs, the Big Four and global consultancies all have Canadian AI practices. For small and mid-sized firms, names that come up often include Architech and Autor in Toronto, ChatGPT.ca in Markham, Fusion Computing in Toronto, The Automators in Calgary, AltaML in Edmonton, Osedea in Montreal and deltAlyz in Burnaby. We describe each one, from its own website, further down this page.' },
  { category: 'choosing', question: 'Who are the Big Four consultants in Canada?',
    answer: 'The Big Four are Deloitte, PwC, EY and KPMG. All four run AI consulting practices in Canada, alongside global strategy firms and large technology consultancies. They suit large organisations with board-level transformation programs. For a business of 20 to 200 people their model is usually heavier and slower than the problem needs, and senior partners rarely do the hands-on work.' },
  
  { category: 'choosing', question: 'Should a mid-sized Canadian business hire a Big Four firm for AI?',
    answer: 'Usually not for a first project. Deloitte, PwC, EY and KPMG all run AI practices in Canada, and they suit large organisations with board-level programs across many teams. A business of 20 to 200 people gets more from a smaller AI consulting firm where senior people do the work and the same team can build the first system. Save the big firm for when AI touches every division at once.' },
  { category: 'choosing', question: 'AI consultant, software vendor or agency: which should I pick?',
    answer: 'An independent AI consultant is quick to hire and good for training or a second opinion, but rarely builds and supports a real system. A software vendor sells one product, so its advice leans towards that product. An agency builds, but may skip whether you should build at all. A consultancy that also engineers gives tool-neutral advice and then delivers. Pick based on whether you need advice, delivery or both.' },
  { category: 'choosing', question: 'Is it worth hiring an AI consultant for a small business?',
    answer: 'Yes, if you have a clear problem and little time to research AI yourself. A focused AI consultant for a small business can save you from buying the wrong tool, pasting customer data into a public chatbot, or building something nobody uses. For a small team the right first engagement is one use case done properly, not a company-wide strategy.' },
  { category: 'choosing', question: 'Do you work with businesses in Toronto, Vancouver and Montreal?',
    answer: 'Yes. We work with businesses in Toronto and the GTA, Vancouver, Montreal, Calgary, Edmonton, Ottawa and across Canada. Engagements run over video calls, shared workshops and written reports, scheduled in your business hours from Atlantic to Pacific time. AI consulting and engineering do not need anyone in your office every day, so every province gets the same senior team.' },
  { category: 'choosing', question: 'How do I find a good AI consultant near me?',
    answer: 'Look for proof rather than a postcode. Ask for systems they have put live in a real business, a clear view on when not to use AI, and the name of the senior person who will do your work. Ask how they handle PIPEDA and, if you serve Quebec, Law 25. Then speak to that person before you sign. A good AI consultant will be glad you asked.' },
  { category: 'choosing', question: 'Are you tied to one AI vendor?',
    answer: 'No. We do not resell any AI platform, so we have no commission to protect. We recommend Microsoft Copilot, ChatGPT Enterprise, Claude, Google Gemini or a custom build depending on what your team already uses, where your data lives and what the job needs. Often the honest answer is an off-the-shelf tool set up properly, not a build.' },
  { category: 'choosing', question: 'Will you tell us not to use AI?',
    answer: 'Yes, when that is the honest answer. Plenty of problems that look like AI problems are really a broken process, messy data, or software your team never finished setting up. If our assessment finds that, we say so and tell you what to fix first. It costs us a project. It saves you from paying for a system that was never going to work.' },

  // ── Cost & how it works ──
  { category: 'engagement', question: 'How much does an AI consultant cost in Canada?',
    answer: 'Holmes Computer Consultants, a Toronto firm, published these Canadian ranges on 1 December 2026: an AI readiness assessment at C$5,000 to C$25,000, a pilot that connects to a cloud AI service at C$15,000 to C$60,000, and a workflow automation rollout at C$30,000 to C$120,000. These are one firm’s market ranges, not our prices. Scope decides where you land, and we quote a fixed price per stage after a free first call.',
    links: [{ href: SRC_COST_HOLMES, label: 'Holmes, AI implementation cost in Canada (Dec 2026)' }] },
  { category: 'engagement', question: 'What do AI consultants charge per hour in Canada?',
    answer: 'ChatGPT.ca, a Markham firm, lists boutique AI consulting in Canada at C$150 to C$300 an hour, readiness assessments at C$3,500 to C$25,000 and advisory retainers at C$2,500 to C$8,000 a month, with enterprise firms well above that. Check whether a rate includes GST or HST, and whether the consultant can build what they recommend or only hands you a report.',
    links: [{ href: SRC_COST_CHATGPTCA, label: 'ChatGPT.ca, AI consulting in Canada' }] },
  
  { category: 'engagement', question: 'How do AI consultants charge?',
    answer: 'Most AI consultants in Canada charge in one of three ways: a fixed price for a defined piece of work such as a readiness assessment, time and materials for open-ended work, or a monthly retainer for ongoing advice. We quote a fixed price per stage, so you know the cost before each step starts and can stop after any stage without a penalty.' },
  { category: 'engagement', question: 'How long does an AI readiness assessment take?',
    answer: 'For most small and mid-sized Canadian businesses it takes from a few days to a few weeks. One team with one clear problem moves fast. A business with several sites, older systems or sensitive data takes longer because there is more to map and more privacy work to do. We agree the scope and timeline on the first call, before you commit to anything.' },
  { category: 'engagement', question: 'What do we get at the end of an assessment?',
    answer: 'A short written report, not a thick deck. It names the two or three use cases worth doing first, the benefit of each, the data and systems each one needs, the privacy steps under PIPEDA or your provincial law, and a buy or build recommendation. You own the report and can take it to any provider. You are not locked in to us.' },
  { category: 'engagement', question: 'Why run a pilot instead of a full rollout?',
    answer: 'A pilot is a small, real trial of one use case with a few users and a success measure agreed upfront. It proves the idea works on your data before you spend more. Skipping it is the most common way AI projects go wrong, because problems with accuracy, data or adoption show up at full scale instead of while they are cheap to fix.' },
  { category: 'engagement', question: 'Who does the work?',
    answer: 'Senior consultants and engineers led by a named engagement lead. There is no handoff to a junior team after the contract is signed. The people who run your AI readiness assessment are the same people who design and build the system if you go ahead, so nothing gets lost between advice and delivery.' },
  { category: 'engagement', question: 'How do we get started?',
    answer: 'Send your name and work email through the form on this page. A solutions lead replies within one business day to book a short call. We talk through your business, the jobs you think AI might help with, and whether a readiness assessment, a use-case sprint or nothing at all is the right first step. That first conversation costs nothing.' },

  // ── Privacy, data & build ──
  { category: 'data', question: 'Does PIPEDA apply to our use of AI?',
    answer: 'If the AI touches personal information in the course of your business, usually yes. PIPEDA sets the ground rules for how private-sector organisations collect, use and disclose personal information, through ten fair information principles such as consent, limiting use and safeguards. Alberta, British Columbia and Quebec have their own private-sector laws for activity inside those provinces. We map what personal information each use case touches before anything is built.',
    links: [{ href: SRC_PIPEDA, label: 'OPC, PIPEDA in brief' }] },
  { category: 'data', question: 'Which privacy law applies to us: PIPEDA or a provincial law?',
    answer: 'The Office of the Privacy Commissioner says Alberta, British Columbia and Quebec have private-sector privacy laws deemed substantially similar to PIPEDA. A business operating entirely inside one of those provinces generally follows the provincial law; elsewhere, and when data crosses provincial or national borders, PIPEDA applies. Many of our clients deal with both. We note which applies to each use case and where you should confirm with your lawyer.',
    links: [{ href: SRC_OPC_PROVINCIAL, label: 'OPC, provincial privacy laws' }] },
  { category: 'data', question: 'Can staff paste customer data into ChatGPT?',
    answer: 'Not into a personal, consumer account. The Privacy Commissioner’s principles for generative AI say that, unless otherwise required, prompts should not be retained, used for secondary purposes or disclosed, and that users should avoid prompting a system to re-identify de-identified data. Business plans with the right data terms, or a system built in your own accounts, are a different conversation. A one-page AI usage policy is usually one of our first deliverables.',
    links: [{ href: SRC_OPC_GENAI, label: 'OPC, principles for generative AI' }] },
  { category: 'data', question: 'What does Quebec Law 25 mean for an AI project?',
    answer: 'Law 25 modernised Quebec’s private-sector privacy law in stages. The changes in force from 22 September 2023 include transparency requirements for automated decision-making, which covers AI. If a system we design will make or support decisions about Quebec customers or staff, we flag it at the assessment stage so your notices and processes can be updated, and we suggest you confirm the details with Quebec counsel.',
    links: [{ href: SRC_LAW25, label: 'DLA Piper, Quebec privacy compliance (Sept 2023)' }] },
  
  { category: 'data', question: 'Do we need clean data before hiring an AI consultant?',
    answer: 'No. Finding out how clean your data is, and whether it is good enough for a given use case, is part of the job. Many useful first projects run on data you already have in documents, emails, QuickBooks, Sage or your CRM. If a use case needs better data, we tell you exactly what to fix and in what order, rather than asking you to tidy everything first.' },
  { category: 'data', question: 'Do you also build what you recommend?',
    answer: 'Yes, and that is the main reason to choose us. FactoryJet is an engineering company first. If the plan points to a custom AI agent or an integration, our team designs, builds, tests and supports it, and you own the code and the repository from day one. If it points to an off-the-shelf tool, we help you set it up properly. You can also take our plan to someone else.' },
  { category: 'data', question: 'We bought an AI tool that nobody uses. Can you help?',
    answer: 'Yes, and it is a common starting point. Usually the tool is fine and the problem is setup: it is not connected to the right data, nobody agreed what it is for, or staff were never shown how it fits their day. We look at what you have, fix what is fixable, and suggest something new only if the tool cannot do the job.' },

  // ── AI in Canada ──
  { category: 'canada', question: 'Is there a Canadian AI law yet?',
    answer: 'Not a standalone one. The Artificial Intelligence and Data Act was part of Bill C-27, which died on the order paper when Parliament was prorogued in January 2025. A new privacy bill, C-36, the Protecting Privacy and Consumer Data Act, was introduced in June 2026 and was at second reading in late November 2026. Until something passes, PIPEDA, the provincial privacy laws and sector rules are what apply to AI.',
    links: [{ href: SRC_C27, label: 'OPC annual report 2024-25' }, { href: SRC_C36, label: 'LEGISinfo, Bill C-36' }] },
  { category: 'canada', question: 'What is Canada’s voluntary code of conduct for generative AI?',
    answer: 'Innovation, Science and Economic Development Canada published a Voluntary Code of Conduct on the Responsible Development and Management of Advanced Generative AI Systems in September 2023. Signatories commit to adopting its measures, and the government lists 46 organisations, including Cohere, TELUS, Mila and the Vector Institute. It is aimed mainly at developers and providers of these systems, but it is a useful checklist for anyone deploying one.',
    links: [{ href: SRC_ISED_CODE, label: 'ISED, Voluntary Code of Conduct' }] },
  { category: 'canada', question: 'How many Canadian businesses use AI?',
    answer: 'Statistics Canada reported in May 2026 that 19.2% of businesses used AI to produce goods or deliver services in the 12 months to the second quarter of 2026, up from 12.2% a year earlier and 6.1% the year before that. Use is growing fast, which is why so many owners are now looking for help choosing where to start.',
    links: [{ href: SRC_STATCAN, label: 'Statistics Canada, The Daily, 27 May 2026' }] },
  { category: 'canada', question: 'Which AI company is Canadian?',
    answer: 'The best known is Cohere, which says it was founded in 2019 in Toronto and builds large language models for businesses. Canada also has three national AI institutes under the Pan-Canadian AI Strategy: Amii in Edmonton, Mila in Montreal and the Vector Institute in Toronto. For hands-on consulting and builds, see the Canadian AI consulting firms listed on this page.',
    links: [{ href: SRC_COHERE, label: 'Cohere, about' }, { href: SRC_CIFAR, label: 'CIFAR, Pan-Canadian AI Strategy' }] },
  { category: 'canada', question: 'Is Toronto an AI hub?',
    answer: 'Yes. Toronto is home to the Vector Institute, one of Canada’s three national AI institutes, and Cohere was founded there. Montreal (Mila) and Edmonton (Amii) are the other two institute cities. For a business owner, the practical point is that there is plenty of AI talent and plenty of AI consultancies to choose from, so ask for proof of systems that are live.' },
  { category: 'canada', question: 'Can you build AI tools that work in French as well as English?',
    answer: 'Yes. Current language models read and write French well, so a chatbot, an email agent or a document reader can work in both languages. We set which language each answer should use, keep separate examples for each, and test French answers with French-speaking people on your team before launch. Quebec businesses also need French customer-facing text, which we plan for from the start.' },

];

/* ─── Named Canadian AI consultancies (open self-disclosure, ItemList). ── */
// Own websites checked 2026-12-06 (research agent). Excluded for no verifiable Canadian office or no
// reachable site: Majestic AI, Consultance AI, Vooban, Integrate AI.
const AI_CONSULTANCIES: { name: string; note: string }[] = [
  { name: 'FactoryJet', note: 'That is us. An AI consultancy that also engineers: we run the readiness assessment, pick the use cases, check data against PIPEDA and provincial law, and then design and build the system if a build is the right call. A named lead on every engagement, and you own what we build.' },
  { name: 'Architech', note: 'Toronto. Offers an AI Jumpstart workshop, foundations and transformation blueprints, and builds agents, copilots and automations for mid-size and lower-enterprise firms in Canada and the US. Says there is no fee if its transformation blueprint is not accepted.' },
  { name: 'Autor', note: 'Toronto, with a Hamilton office. Custom AI development and integration, custom MCP servers and two to four week prototyping sprints. Also runs its own AI workforce product.' },
  { name: 'ChatGPT.ca', note: 'Markham, Ontario. Readiness assessments, implementation, automation, vendor selection and training, including a PIPEDA-focused rollout, for small, mid-market and regulated businesses. Says it takes no resale or referral fees.' },
  { name: 'Fusion Computing', note: 'Toronto, with Hamilton and Metro Vancouver offices. A managed IT provider that adds AI consulting, AI assessments, Microsoft Copilot scoping and Power Automate work for firms of 10 to 150 staff.' },
  { name: 'The Automators', note: 'Calgary. Builds AI agents for voice, chat and document processing, plus consulting and training, with work in oil and gas, finance, healthcare and real estate.' },
  { name: 'AltaML', note: 'Edmonton head office, with Calgary and Toronto offices. Applied AI on its own platform for public sector, construction, energy and finance clients, and says it has delivered more than 450 AI and machine learning use cases.' },
  { name: 'Osedea', note: 'Montreal. Product design, software, AI, robotics and data work for manufacturing, health, mining, fintech and agri-food companies. Says it is SOC 2 Type 2 certified.' },
  { name: 'deltAlyz', note: 'Burnaby, British Columbia. Process and AI diagnostics, operations audits, custom AI tools and staff training for operations-heavy small and mid-sized businesses, healthcare and nonprofits, with published prices.' },
];

/* ─── Readiness checklist (interactive <details>) ─────────────────── */
const READINESS: { area: string; lead: string; checks: string[] }[] = [
  { area: 'Goals', lead: 'Do you know what a good result looks like?', checks: [
    'You can name one job that eats hours every week (quotes, inbox triage, order entry, reporting).',
    'You already track a number that would move: reply time, hours spent, errors, quotes sent.',
    'One person in leadership owns the outcome, not just the idea.',
  ] },
  { area: 'Data', lead: 'Is the information the AI needs findable and usable?', checks: [
    'You know where the data lives: QuickBooks, Sage or Xero, your CRM, shared drives, email, your ecommerce platform.',
    'It is mostly accurate and up to date, or you know which parts are not.',
    'You have checked whether using it for this purpose fits what you told customers when you collected it.',
  ] },
  { area: 'Systems', lead: 'Can your tools connect safely?', checks: [
    'Your core systems have APIs (ways for software to talk to each other) or can export data.',
    'You know who administers each system and can grant limited access.',
    'Nobody is planning to replace the core system in the next six months.',
  ] },
  { area: 'People', lead: 'Will the team actually use it?', checks: [
    'The people who do the work today are willing to test a pilot.',
    'You know which staff already use ChatGPT or Copilot, and for what.',
    'Someone has time to review AI output while trust is being built.',
  ] },
  { area: 'Governance', lead: 'Are the rules clear?', checks: [
    'You have (or will write) an AI usage policy saying which tools are allowed and what data can go in them.',
    'You know which privacy law covers you: PIPEDA, or a provincial law in Quebec, Alberta or British Columbia.',
    'A human stays in charge of any decision that materially affects a customer or employee.',
  ] },
];

/* ─── Engagement stages (interactive <details>) ───────────────────── */
const STAGES: { n: string; t: string; d: string; out: string }[] = [
  { n: '01', t: 'Discovery call', d: 'A short conversation with a senior consultant about your business, the jobs that take up your team’s week, and what you have already tried.', out: 'An honest view on whether AI consulting is worth doing at all, and the right first step.' },
  { n: '02', t: 'Readiness assessment', d: 'Interviews with the people who do the work, process mapping, a look at your data and systems, and a privacy check against PIPEDA and any provincial law that applies to you.', out: 'A short written report and a ranked list of use cases.' },
  { n: '03', t: 'Prioritisation', d: 'Every idea is scored on value and risk. You get the two or three use cases worth doing first, with a clear reason for each one we drop.', out: 'A one-page AI roadmap with owners and success measures.' },
  { n: '04', t: 'Pilot', d: 'One use case, a small group of real users, real data and a success measure agreed upfront. It proves the idea before you spend more.', out: 'Evidence: what worked, what did not, and what it would take to scale.' },
  { n: '05', t: 'Buy or build', d: 'If an off-the-shelf tool does the job, we set it up properly. If the job is specific to you, our engineers design and build a custom system or AI agent.', out: 'A working system connected to your tools, owned by you.' },
  { n: '06', t: 'Rollout and support', d: 'Usage rules, short training for each team, monitoring of what the system does, and reviews as models, tools and your business change. Support is optional and each change is quoted first.', out: 'A system that stays accurate after launch, with the same team on call.' },
];

/* ─── Engagement shapes (interactive "which fits you") ────────────── */
const SHAPES: { t: string; d: string; fits: string[] }[] = [
  { t: 'AI readiness assessment', d: 'A one-off check of goals, data, systems, people and governance, ending in a short written report and a ranked list of use cases. Some businesses stop here, and that is a fine outcome.', fits: [
    'You know AI matters but not where to start.',
    'Staff are already using AI tools and you want rules around it.',
    'You want an independent view before talking to vendors.',
  ] },
  { t: 'Use-case sprint', d: 'You already know the problem. We go deep on one use case: process design, data check, a working pilot with real users, and a buy or build recommendation.', fits: [
    'One job clearly eats hours every week.',
    'You want proof on your own data before a bigger commitment.',
    'You need a decision within weeks, not months.',
  ] },
  { t: 'Advisory retainer', d: 'Ongoing senior AI advice for leadership: reviewing vendor pitches, keeping your AI roadmap and policy current, and training teams as tools change.', fits: [
    'You are being pitched AI products every week.',
    'Your board or owners want a steady view on AI risk.',
    'You have an internal team that needs a senior sounding board.',
  ] },
  { t: 'Consult and build', d: 'The full path from assessment to a live system you own, with our engineers building and supporting it. This is where FactoryJet differs most from a pure AI consulting company.', fits: [
    'You want one team accountable from advice to a working system.',
    'The job needs AI connected to several of your systems.',
    'You care about owning the code and documentation.',
  ] },
];

/* ─── Where the plan leads (North American service pages that exist today) ── */
const NEXT_STEPS: { href: string; t: string; d: string }[] = [
  { href: '/services/ai-agent-development', t: 'AI agent development', d: 'When the plan calls for AI that acts across your systems: chasing invoices, updating orders, routing requests.' },
  { href: '/services/ai-automation', t: 'AI automation', d: 'When the job is a repeated workflow between tools your team already uses.' },
  { href: '/services/ai-development', t: 'Custom AI development', d: 'When you need AI built into your CRM, ERP, ecommerce platform or internal tools.' },
  { href: '/services/ai-receptionist', t: 'AI receptionist', d: 'When the biggest time sink is the phone: after-hours calls, bookings and common questions.' },
  { href: '/services/ai-chatbot-development', t: 'AI chatbot development', d: 'When customers ask the same questions on your website or in chat, day and night.' },
  { href: '/services/ai-integration-services', t: 'AI integration services', d: 'When the plan is to connect AI to the systems you already run, rather than replace them.' },
  { href: '/services/sales-order-automation-ai-agents', t: 'AI sales order automation', d: 'When trade buyers email purchase orders that staff retype into your ERP by hand.' },
  { href: '/services/ai-seo', t: 'AI SEO', d: 'When the question is how your business shows up in ChatGPT, Perplexity and Google AI answers.' },
];

/* ─── JSON-LD ────────────────────────────────────────────────────── */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${CANONICAL}#service`,
      name: 'AI Consulting Canada',
      serviceType: 'AI consulting, AI readiness assessment, AI strategy consulting and AI implementation consulting',
      provider: { '@id': 'https://factoryjet.com/#organization' },
      areaServed: { '@type': 'Country', name: 'Canada' },
      url: CANONICAL,
      description:
        'AI consulting for Canadian small and mid-sized businesses. We run an AI readiness assessment, prioritise the use cases worth doing, check data against PIPEDA and provincial privacy law, decide buy or build, and can build and support the resulting system.',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${CANONICAL}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
    },
    {
      '@type': ['WebPage', 'Article'],
      '@id': CANONICAL,
      url: CANONICAL,
      name: TITLE,
      headline: H1,
      description: DESCRIPTION,
      inLanguage: 'en-CA',
      datePublished: UPDATED,
      dateModified: UPDATED,
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable="true"]'] },
      author: { '@id': 'https://factoryjet.com/#organization' },
      publisher: { '@id': 'https://factoryjet.com/#organization' },
      breadcrumb: { '@id': `${CANONICAL}#breadcrumb` },
    },
    {
      '@type': 'ItemList',
      '@id': `${CANONICAL}#consultancies`,
      name: 'Canadian AI consulting firms',
      itemListElement: AI_CONSULTANCIES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.name })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL}#faq`,
      mainEntity: FAQ_ITEMS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    },
  ],
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL, languages: aiConsultingAlternates },
  openGraph: {
    title: TITLE,
    description:
      'AI consultants for Canadian small and mid-sized businesses. Readiness assessment, use-case prioritisation, PIPEDA and Quebec Law 25 checks, buy or build advice, and engineers who build what we recommend.',
    url: CANONICAL,
    siteName: 'FactoryJet',
    locale: 'en_CA',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

const extLink = { target: '_blank', rel: 'noopener noreferrer nofollow' } as const;

/* What an AI consultant does, in the order the work usually happens. */
const CONSULTANT_JOBS: { n: string; t: string; d: string }[] = [
  { n: '01', t: 'Listens before recommending anything', d: 'Interviews the people who do the work, not just the owner. The best use cases hide in the steps someone repeats forty times a week.' },
  { n: '02', t: 'Maps how the work flows today', d: 'Draws each process box by box: where requests arrive, who touches them, which systems they copy between. AI fits where information moves by hand.' },
  { n: '03', t: 'Finds the two or three use cases worth doing', d: 'Scores every idea on value and risk, then drops most of them. A long list of AI opportunities is not a strategy.' },
  { n: '04', t: 'Checks your data', d: 'Where the information lives (QuickBooks, Sage, your CRM, shared drives, email), whether it is accurate, and whether you are allowed to use it this way.' },
  { n: '05', t: 'Checks your privacy duties', d: 'Whether PIPEDA or a provincial law applies, what personal information each use case touches, and which AI providers would see it and on what terms.' },
  { n: '06', t: 'Decides buy or build', d: 'Recommends an off-the-shelf tool when one does the job, and a custom build only when the job is specific to your business.' },
  { n: '07', t: 'Proves it with a pilot', d: 'Runs one use case with real users and real data against a success measure agreed upfront, before anyone spends on a full rollout.' },
  { n: '08', t: 'Gets it live and keeps it working', d: 'Usage rules, training, monitoring and support. This is where most AI consulting stops, and where FactoryJet keeps going.' },
];

const JOB_ICONS = [
  'M4 5h16v11H9l-5 4V5Zm4 5h8M8 13h5',
  'M4 5h5v5H4V5Zm11 9h5v5h-5v-5ZM6.5 10v4a2 2 0 0 0 2 2H15',
  'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z',
  'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4',
  'M12 20v-7m0 0L6 6m6 7 6-7M4 6h4M16 6h4',
  'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9',
  'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-4 9 3 3 5-6',
] as const;

/* Visual slot page key. Prefixed so VisualSlot never picks up the AU route's generated art. */
const PAGE_KEY = 'ca-ai-consulting';

const H1_SPLIT = H1.indexOf(': ');
const H1_LEAD = H1.slice(0, H1_SPLIT + 1);
const H1_EMPHASIS = H1.slice(H1_SPLIT + 2);

const STEP_ICON = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const CAP_ICON = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: '#C94A1A', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/* Canadian monthly demand, Google Ads via DataForSEO, 6 Dec 2026 (research file above). */
const DEMAND: { kw: string; v: string; w: string; kd: string }[] = [
  { kw: 'ai consulting / consultant / consultancy', v: '1,000', w: '100%', kd: 'The head term, all of Canada' },
  { kw: 'ai consulting in Ontario', v: '480', w: '48%', kd: 'Almost half of Canadian demand' },
  { kw: 'ai consulting in Toronto', v: '170', w: '17%', kd: 'Searched inside the city' },
  { kw: 'ai consulting firm / company', v: '170', w: '17%', kd: 'Comparing providers' },
  { kw: 'ai consulting services', v: '140', w: '14%', kd: 'Buyer intent' },
  { kw: 'ai implementation', v: '140', w: '14%', kd: 'Wants delivery, not slides' },
  { kw: 'ai consulting in Vancouver / Montreal', v: '90 each', w: '9%', kd: 'Searched inside each city' },
  { kw: 'ai strategy consulting', v: '70', w: '7%', kd: 'Leadership searches' },
];

export default function AiConsultingCAPage() {
  return (
    <>
      <script id="ld-ca-ai-consulting" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <SiteHeader logoHref="/ca" />
      <div className="aiAgentPage auPage auConsultVisual caPage">
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          {crumbs.map((item, index) => (
            <Fragment key={item.url}>
              {index > 0 && ' / '}
              {index === crumbs.length - 1 ? <b aria-current="page">{item.name}</b> : <a href={item.url}>{item.name}</a>}
            </Fragment>
          ))}
        </div>
      </nav>
      <main id="ca-content">

        {/* ═══ HERO ═══ */}
        <section className="hero" id="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">AI Consulting Canada</div>
              <h1>{H1_LEAD} <span className="hero-emphasis">{H1_EMPHASIS}</span></h1>
              <p className="lead">
                FactoryJet offers AI consulting for Canadian small and mid-sized businesses. We find the two or three
                places where AI will pay off, check your data against PIPEDA and any provincial privacy law that
                applies to you, tell you whether to buy a tool or build something, and then our engineers can build
                it. Advice and delivery from one senior team.
              </p>
              <HeroInlineForm region="us" source="ca_ai_consulting_hero" submitLabel="Book my AI readiness call" trustText="A solutions lead replies within one business day with next steps and, after a short call, a fixed price in writing." />
            </div>

            <form
              className="specpanel"
              aria-label="What you leave with after AI consulting"
              data-visual-slot={`${PAGE_KEY}:hero`}
              data-visual-kind="diagram"
              data-visual-subject="What a client leaves with: two or three ranked use cases, a written buy or build decision, and a PIPEDA and provincial privacy check"
              data-visual-ratio="1:1"
              data-visual-status="filled"
            >
              <div className="specpanel-bar">
                <span className="statusdot"></span>
                <span>INCLUDED · WHAT YOU LEAVE WITH</span>
                <span className="sys"><span>READINESS</span><span>ADVISE</span><span>BUILD</span></span>
              </div>
              <div className="consult-hero-art" aria-hidden="true"><DecisionWorkshopVisual /></div>
              <div className="workflow-controls">
                <label className="workflow-toggle" title="Pause or resume the animation">
                  <input type="checkbox" className="workflow-pause" aria-label="Pause animation" />
                  <svg className="pause-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="M5 3v10M11 3v10" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
                  <svg className="play-icon" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16"><path d="m5 3 8 5-8 5Z" fill="currentColor" /></svg>
                </label>
                <button type="reset" className="workflow-replay" aria-label="Replay animation" title="Replay animation">
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 6a5 5 0 1 1 0 4M3 2v4h4" /></svg>
                </button>
              </div>
              <div className="specpanel-body" role="radiogroup" aria-label="Explore what you leave with">
                <label className="specrow run">
                  <input className="workflow-select" type="radio" name="cac-step" value="1" />
                  <span className="workflow-icon" aria-hidden="true"><svg {...STEP_ICON}><path d={JOB_ICONS[2]} /></svg></span>
                  <span className="idx">ranked by value and risk</span>
                  <span className="title">Use cases worth doing</span>
                  <span className="tag">Two or three</span>
                </label>
                <label className="specrow run">
                  <input className="workflow-select" type="radio" name="cac-step" value="2" />
                  <span className="workflow-icon" aria-hidden="true"><svg {...STEP_ICON}><path d={JOB_ICONS[5]} /></svg></span>
                  <span className="idx">tool-neutral, no resale deals</span>
                  <span className="title">Buy or build decision</span>
                  <span className="tag">Written</span>
                </label>
                <label className="specrow hold">
                  <input className="workflow-select" type="radio" name="cac-step" value="3" />
                  <span className="workflow-icon" aria-hidden="true"><svg {...STEP_ICON}><path d={JOB_ICONS[4]} /></svg></span>
                  <span className="idx">from day one, not after launch</span>
                  <span className="title">PIPEDA and Law 25 check</span>
                  <span className="tag">Included</span>
                </label>
              </div>
              <div className="specpanel-foot">RULE · You can stop after any stage and keep everything we have produced.</div>
            </form>
          </div>
        </section>

        {/* ═══ LEDGER (verified only) ═══ */}
        <div className="ledger">
          <div className="wrap">
            {[
              { v: '19.2%', t: 'of Canadian businesses used AI to produce goods or deliver services, up from 12.2% a year earlier', s: 'Statistics Canada, 2026', u: SRC_STATCAN },
              { v: '10', t: 'fair information principles in PIPEDA, from consent and limiting use to safeguards', s: 'OPC', u: SRC_PIPEDA },
              { v: '3', t: 'provinces, Alberta, British Columbia and Quebec, have their own private-sector privacy laws', s: 'OPC', u: SRC_OPC_PROVINCIAL },
              { v: '22 Sep 2023', t: 'Quebec transparency rules for automated decision-making came into force', s: 'DLA Piper summary', u: SRC_LAW25 },
            ].map((r) => (
              <div className="ledgercell" key={r.t}>
                <div className="k"><a href={r.u} {...extLink}>{r.s}</a></div>
                <div className="v">
                  <strong className={/\d/.test(r.v) ? 'ledger-number' : 'ledger-word'}>{r.v}</strong>
                  {r.t}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap byline">
          <div className="av" aria-hidden="true">FJ</div>
          <div className="who"><b>FactoryJet Canada practice</b><br /><span>500+ businesses served since 2014<ClutchRatingLink /></span></div>
          <div className="upd">Last updated<br />6 December 2026</div>
        </div>

        {/* ═══ ANSWER-FIRST DEFINITION (GEO) ═══ */}
        <section className="section facts" id="facts">
          <div className="wrap">
            <div className="section-head">
              <h2 data-speakable="true">What does an AI consultant do for a Canadian business?</h2>
            </div>
            <div className="factswrap">
              <div className="factlist">
                <div className="fact">
                  <div className="sec">§01</div>
                  <p data-speakable="true">
                    <span className="stat">An AI consultant finds where AI will save your business real time or money, and where it will not.</span>{' '}
                    They review how your team works, pick the two or three best use cases, check your data and your
                    duties under PIPEDA or your provincial privacy law, and advise whether to buy a tool or build one.
                    The best AI consulting firms then help you put it live and keep it working.
                  </p>
                </div>
                <div className="fact">
                  <div className="sec">§02</div>
                  <div>
                    <div className="factlabel">Three terms we use a lot</div>
                    <p>
                      A <b>use case</b> is one specific job AI could do, such as drafting quote replies or reading supplier
                      invoices. An <b>AI readiness assessment</b> is a structured check of your goals, data, systems, people
                      and rules, so you know which use cases you can do now. <b>Governance</b> means the rules for how AI is
                      used, checked and owned in your business.
                    </p>
                  </div>
                </div>
                <div className="fact">
                  <div className="sec">§03</div>
                  <p>
                    Most Canadian businesses we speak to are not short of AI tools. Staff already use ChatGPT or Copilot in a
                    browser tab. What is missing is a decision: which jobs AI should do, with what data, under which rules,
                    and who owns the result. That is what good AI consulting services deliver, and it is why we do the
                    engineering too.
                  </p>
                </div>
              </div>
              <VisualSlot page={PAGE_KEY} slot="facts" kind="photo" ratio="3:2" className="factphoto" src="/images/ca/ai-consulting/facts-1280.webp" srcSet="/images/ca/ai-consulting/facts-640.webp 640w, /images/ca/ai-consulting/facts-1280.webp 1280w" sizes="(max-width: 820px) 100vw, 560px" imageAlt="An AI consultant points at a wall of sticky notes while a business owner moves one note into a short list of three, with snow outside the office window"
                subject="An AI consultant and a Canadian business owner picking three sticky notes out of a pile of ideas" />
            </div>
          </div>
        </section>

        {/* ═══ LISTICLE: WHAT AN AI CONSULTANT DOES ═══ */}
        <section className="section capabilities" id="what-a-consultant-does">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">The job, step by step</div>
              <h2>What an AI consultant actually does: eight jobs in plain English</h2>
              <p className="lead">
                &ldquo;What is an AI consultant?&rdquo; shows up again and again in what Canadians ask Google about AI
                consulting. Here is the honest answer, in the order the work usually happens.
              </p>
            </div>
            <div className="capgrid">
              {CONSULTANT_JOBS.map((j, i) => (
                <div key={j.n} className={`cap cap-${i + 1}`}>
                  <div className="caphead"><span className="capid">CAP‑{j.n}</span><svg {...CAP_ICON}><path d={JOB_ICONS[i]} /></svg></div>
                  <VisualSlot page={PAGE_KEY} slot={`capability-${j.n}`} kind="diagram" ratio="11:4" className="cap-diagram" subject={j.t} src={null}><ConsultingJob job={i} /></VisualSlot>
                  <h3>{j.t}</h3>
                  <p>{j.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FOUR KINDS OF ADVICE + COMPARISON TABLE ═══ */}
        <section className="section comparison" id="comparison">
          <div className="wrap">
            <div className="section-head head-split">
              <div className="eyebrow">Know what you are buying</div>
              <div>
                <h2>Big Four, independent consultant, software vendor or an AI consulting firm that builds?</h2>
                <p className="lead">
                  Search for an AI consultant in Canada and the results mix four very different businesses. Each is right
                  for someone. The trick is knowing which one you are talking to before the proposal arrives.
                </p>
              </div>
            </div>
            <p className="ca-swipe" aria-hidden="true">Swipe sideways to compare every option</p>
            <div className="tablewrap" tabIndex={0} role="region" aria-label="Scrollable consultancy comparison">
              <table>
                <thead>
                  <tr>
                    <th>What you get</th>
                    <th className="fj">FactoryJet</th>
                    <th>Big Four / large consultancy</th>
                    <th>Independent consultant</th>
                    <th>Software vendor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Best fit</th><td className="fj">Canadian small and mid-sized businesses</td><td>Large enterprises and government</td><td>Small teams, training, second opinions</td><td>Buyers already sure of the product</td></tr>
                  <tr><th scope="row">Who does the work</th><td className="fj">Senior consultants and engineers</td><td>Mixed seniority, large teams</td><td>One person</td><td>Sales and onboarding staff</td></tr>
                  <tr><th scope="row">AI readiness assessment</th><td className="fj">Yes</td><td>Yes</td><td>Sometimes</td><td>Rarely independent</td></tr>
                  <tr><th scope="row">Tool-neutral buy or build advice</th><td className="fj">Yes, no resale deals</td><td>Often tied to alliances</td><td>Varies</td><td>Recommends its own product</td></tr>
                  <tr><th scope="row">Builds what it recommends</th><td className="fj">Yes, same team</td><td>Via separate delivery teams</td><td>Rarely</td><td>Configures its own tool only</td></tr>
                  <tr><th scope="row">PIPEDA and Law 25 support</th><td className="fj">Built into the assessment</td><td>Yes</td><td>Varies</td><td>For its own product</td></tr>
                  <tr><th scope="row">Support after launch</th><td className="fj">Optional, same team</td><td>Separate contract</td><td>Rarely</td><td>For its product, on its terms</td></tr>
                  <tr><th scope="row">Typical end product</th><td className="fj">A working system you own</td><td>Strategy and program plan</td><td>Recommendations, training</td><td>A subscription</td></tr>
                </tbody>
              </table>
            </div>
            <div className="platlist" role="list">
              <div className="plat plat-2col" role="listitem"><span className="capid">01</span><div className="plat-name"><h3>When a big firm is the right call</h3></div><p className="plat-build">If AI is changing every division at once, you need formal change management across thousands of staff, or your regulator expects a household name on the report, a Big Four firm or a large consultancy is a sensible choice. Most businesses of 20 to 200 people are not in that position.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">02</span><div className="plat-name"><h3>When an independent consultant is enough</h3></div><p className="plat-build">If you mainly want staff trained on ChatGPT or Copilot, or a quick second opinion on a vendor pitch, an independent AI consultant is quick to hire and often excellent. The limit is capacity: one person rarely builds, integrates and supports a real system.</p></div>
            </div>
          </div>
        </section>

        {/* ═══ READINESS CHECKLIST ═══ */}
        <section className="vlog" id="readiness">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Check yourself first</div>
              <h2>AI readiness checklist: five areas, fifteen questions</h2>
              <p>
                Open each area and tick off what is already true for your business. Three or more gaps in one area is
                normal. It tells you where an AI readiness assessment should start.
              </p>
            </div>
            <div className="ventries">
              {READINESS.map((r) => (
                <details key={r.area} className="ventry">
                  <summary><h3>{r.area}: {r.lead}</h3><span className="chev" aria-hidden="true">+</span></summary>
                  <ul className="chg-list">
                    {r.checks.map((c) => (<li key={c}><label className="readiness-check"><input type="checkbox" /><span>{c}</span></label></li>))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>

        <VisualSlot page={PAGE_KEY} slot="photobreak" kind="photo" ratio="12:5" className="photobreak"
          subject="An operations manager reviewing replies drafted by an AI assistant before they go out"
          src="/images/ca/ai-consulting/photobreak-1280.webp" srcSet="/images/ca/ai-consulting/photobreak-640.webp 640w, /images/ca/ai-consulting/photobreak-1280.webp 1280w" sizes="(max-width: 820px) 100vw, 1200px"
          imageAlt="An operations manager at her desk reviews a list of replies drafted by an AI assistant on a large monitor, with snowy foothills outside the window" />

        {/* ═══ ENGAGEMENT STAGES ═══ */}
        <section className="section process" id="how-it-runs">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">How an engagement runs</div>
              <h2>AI implementation consulting in six stages, from first call to a working system</h2>
              <p className="lead">
                Open a stage to see what happens and what you get at the end of it. You can stop after any stage and keep
                everything we have produced.
              </p>
            </div>
            <div className="timeline timeline-3">
              {STAGES.map((s) => (
                <details key={s.n} className="tnode">
                  <summary>
                    <div className="idx">{s.n}</div>
                    <h3>{s.t}<span className="chev" aria-hidden="true">+</span></h3>
                  </summary>
                  <p>{s.d}</p>
                  <p><b>You leave with:</b> {s.out}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ca-band" aria-label="Next step">
          <div className="wrap ca-band-grid">
            <div>
              <p className="eyebrow">Next step</p>
              <p className="ca-band-h">{'Not sure where AI fits in your business?'}</p>
              <p className="ca-band-sub">{'Tell us what takes up your team’s week. On a short call with a senior consultant, we will tell you where AI would help, where it would not, and whether an AI readiness assessment is worth doing at all.'}</p>
            </div>
            <div className="ca-band-act">
              <a className="btn btn-primary" href="/contact">Book my AI readiness call</a>
              <p className="ca-band-note">A solutions lead replies within one business day.</p>
            </div>
          </div>
        </section>

        {/* ═══ BUY OR BUILD ═══ */}
        <section className="section facts" id="buy-or-build">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">The decision most consultants skip</div>
              <h2>Buy or build: an off-the-shelf AI tool or a custom AI agent?</h2>
            </div>
            <div className="factswrap">
              <div className="factlist">
                <div className="fact"><div className="sec">§01</div><p>
                  Generative AI is AI that writes, summarises or creates content when you ask it to. Microsoft Copilot,
                  ChatGPT Enterprise, Claude and Google Gemini are generative AI for the whole company. For general work
                  such as drafting emails, summarising meetings or searching your own documents, one of them is often the
                  right answer. Buying is faster and cheaper than building, and we will say so.
                </p></div>
                <div className="fact"><div className="sec">§02</div><p>
                  Agentic AI is different. An AI agent can take actions across your systems on its own, within rules you
                  set: checking an order, updating a record in QuickBooks, chasing an overdue invoice, routing a customer
                  request. That is where a custom build earns its place, because no general tool knows your pricing
                  rules, your stock system or your approval steps.
                </p></div>
                <div className="fact"><div className="sec">§03</div><p>
                  When the plan calls for a build, the work moves straight into our{' '}
                  <a href="/services/ai-agent-development">AI agent development service</a>, with the same people. Wider
                  builds, such as adding AI to your CRM, ERP or ecommerce platform, run through{' '}
                  <a href="/services/ai-development">custom AI development</a>. If the bottleneck is the phone, see our{' '}
                  <a href="/services/ai-receptionist">AI receptionist</a>. For the difference between chatbots and
                  agents, read <a href="/blog/ai-chatbots-vs-ai-agents-business">AI chatbots vs AI agents</a>.
                </p></div>
              </div>
              <div className="au-panel">
                <div className="eyebrow">A simple rule of thumb</div>
                <BuyBuildVisual />
                <ul className="trigrows">
                  <li><span className="m">General writing and summaries</span><span className="n">Copilot, ChatGPT Enterprise, Claude, Gemini</span><span className="t">Buy</span></li>
                  <li><span className="m">Searching your own documents</span><span className="n">often covered by the tools above</span><span className="t">Buy first</span></li>
                  <li><span className="m">Work across several of your systems</span><span className="n">QuickBooks or Sage, CRM, stock, helpdesk</span><span className="t">Build</span></li>
                  <li><span className="m">Rules only your business knows</span><span className="n">pricing, approvals, exceptions</span><span className="t">Build</span></li>
                  <li><span className="m">A tool you bought that nobody uses</span><span className="n">usually a setup problem</span><span className="t">Fix it</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ WHERE THE PLAN LEADS ═══ */}
        <section className="definition" id="next-steps">
          <div>
            <VisualSlot page={PAGE_KEY} slot="definition" kind="illustration" ratio="3:2" className="definition-image" src={null}
              subject="A reviewed use case branching to an existing tool or a custom system, with the choice recorded"><BuyBuildVisual /></VisualSlot>
            <p className="figcap">
              The engineer who helped write your plan is there when it goes live. That is the difference between AI
              consulting and a slide deck.
            </p>
          </div>
          <div className="definition-copy">
            <div className="eyebrow">After the advice</div>
            <h2>Where an AI strategy usually leads next</h2>
            <p>
              AI strategy consulting is only worth paying for if something ships at the end. These are the places our
              plans most often land, each handled by the same team that wrote the plan.
            </p>
            <ul className="agentdir-grid">
              {NEXT_STEPS.map((s) => (
                <li key={s.href}>
                  <a href={s.href}>
                    <span className="agentdir-t">{s.t}</span>
                    <span className="agentdir-l">{s.d}</span>
                    <span className="agentdir-go" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ═══ PRIVACY & GOVERNANCE ═══ */}
        <section className="section facts" id="governance">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">AI governance, in plain English</div>
              <h2>PIPEDA, provincial privacy laws and responsible AI shape the plan before the engineering does</h2>
            </div>
            <div className="factswrap">
              <div className="factlist">
                <div className="fact"><div className="sec">§01</div><p>
                  If AI will touch personal information, meaning anything about a customer, patient, tenant or employee,
                  privacy law is the starting point. PIPEDA, the Personal Information Protection and Electronic Documents
                  Act, sets the ground rules for how private-sector organisations collect, use and disclose personal
                  information. Its ten fair information principles include consent, limiting collection, limiting use and
                  retention, accuracy and safeguards, and each one has a practical meaning for an AI system.
                </p></div>
                <div className="fact"><div className="sec">§02</div><p>
                  Alberta, British Columbia and Quebec have their own private-sector privacy laws, which the Office of the
                  Privacy Commissioner of Canada (OPC) treats as substantially similar to PIPEDA. Quebec’s Law 25 went
                  further: the changes in force from 22 September 2023 include transparency requirements for automated
                  decision-making. If a system will make or support decisions about Quebec customers or staff, we flag it at
                  the assessment stage.
                </p></div>
                <div className="fact"><div className="sec">§03</div><p>
                  The OPC’s principles for generative AI, published in December 2023, speak directly to businesses that use
                  these tools. Two of them shape our usage policies: unless otherwise required, prompts should not be
                  retained, used for secondary purposes or disclosed; and nobody should prompt a system to re-identify data
                  that was de-identified. In practice that means business accounts with proper data terms, and clear rules
                  on what staff may paste in.
                </p></div>
                <div className="fact"><div className="sec">§04</div><div>
                  <p>
                    Canada does not have a standalone AI law. The Artificial Intelligence and Data Act was part of Bill C-27,
                    which died when Parliament was prorogued in January 2025. A new privacy bill, C-36, was introduced in June
                    2026 and was at second reading at the end of November 2026. Meanwhile, Innovation, Science and Economic
                    Development Canada’s voluntary code of conduct for generative AI, signed by 46 organisations, makes a
                    sensible checklist for any business deploying these systems.
                  </p>
                  <p className="au-note">
                    Sources: <a href={SRC_PIPEDA} {...extLink}>OPC, PIPEDA in brief</a>;{' '}
                    <a href={SRC_OPC_PROVINCIAL} {...extLink}>OPC, provincial privacy laws</a>;{' '}
                    <a href={SRC_OPC_GENAI} {...extLink}>OPC, principles for generative AI</a>;{' '}
                    <a href={SRC_LAW25} {...extLink}>DLA Piper, Quebec privacy compliance</a>;{' '}
                    <a href={SRC_C27} {...extLink}>OPC annual report 2024-25</a>;{' '}
                    <a href={SRC_C36} {...extLink}>LEGISinfo, Bill C-36</a>;{' '}
                    <a href={SRC_ISED_CODE} {...extLink}>ISED, voluntary code of conduct for generative AI</a>.
                  </p>
                </div></div>
              </div>
              <VisualSlot page={PAGE_KEY} slot="facts-2" kind="photo" ratio="3:2" className="factphoto" src="/images/ca/ai-consulting/facts-2-1280.webp" srcSet="/images/ca/ai-consulting/facts-2-640.webp 640w, /images/ca/ai-consulting/facts-2-1280.webp 1280w" sizes="(max-width: 820px) 100vw, 560px" imageAlt="Three colleagues at an oak table read and mark up a printed draft AI usage policy while snow falls outside"
                subject="Three colleagues reading and marking up a printed draft AI usage policy together in a bright office" />
            </div>
            <div className="platlist span-all" role="list">
              <div className="plat plat-2col" role="listitem"><span className="capid">01</span><div className="plat-name"><h3>What we do</h3></div><p className="plat-build">Map the personal information each use case touches, note which privacy law applies, check which AI providers would see the data and on what terms, and write your AI usage policy.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">02</span><div className="plat-name"><h3>What you keep</h3></div><p className="plat-build">You stay accountable for your customers’ information. We make that easier with limited access, a record of what the system did, and a person in charge of decisions that matter.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">03</span><div className="plat-name"><h3>What we do not do</h3></div><p className="plat-build">We are not lawyers and do not give legal sign-off. We build to the requirements you and your adviser set, and document everything your adviser needs to review.</p></div>
            </div>
          </div>
        </section>

        {/* ═══ WHO IT IS FOR ═══ */}
        <section className="section platforms" id="who-we-work-with">
          <div className="wrap">
            <div className="section-head plat-head">
              <div>
                <div className="eyebrow">Who we work with</div>
                <h2>AI consulting for small businesses and mid-sized firms across Canada</h2>
              </div>
              <p>
                Our AI consulting works best where a repeated, paper-heavy or inbox-heavy process eats up skilled
                people’s time. These groups make up most of our conversations.
              </p>
            </div>
            <div className="platlist" role="list">
              <div className="plat plat-2col" role="listitem"><span className="capid">01</span><div className="plat-name"><h3>Manufacturers and distributors</h3></div><p className="plat-build">Order entry from emailed purchase orders, quote requests, stock questions, supplier chasing and freight updates, often around an ERP nobody wants to replace. Southern Ontario and Quebec have a lot of these businesses, and they are where agents pay off fastest. See <a href="/services/sales-order-automation-ai-agents">AI sales order automation</a>.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">02</span><div className="plat-name"><h3>Professional services</h3></div><p className="plat-build">Accounting practices, law firms, engineering consultancies and recruiters. Drafting, document review, client onboarding and time recording are common first use cases.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">03</span><div className="plat-name"><h3>Trades and field services</h3></div><p className="plat-build">Contractors, HVAC, electrical and maintenance firms. Quoting, job booking, after-hours calls and turning site notes into invoices in QuickBooks or Jobber.</p></div>
              <div className="plat plat-2col plat-own" role="listitem"><span className="capid">04</span><div className="plat-name"><h3>Ecommerce brands</h3></div><p className="plat-build">Customer service, returns, product data, cross-border orders to the US and bilingual product content. This is our home ground; see our <a href="/ca">Canadian services hub</a> and <a href="/services/shopify-development">Shopify development</a>.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">05</span><div className="plat-name"><h3>Property and real estate</h3></div><p className="plat-build">Brokerages, property managers and condo management firms. Tenant and buyer enquiries, maintenance requests and document handling, with care over personal information.</p></div>
              <div className="plat plat-2col" role="listitem"><span className="capid">06</span><div className="plat-name"><h3>Clinics and allied health</h3></div><p className="plat-build">On the admin side only: bookings, referrals, letters and inbox triage. Health information is sensitive and several provinces have their own health privacy laws, so the privacy work comes first.</p></div>
            </div>
          </div>
        </section>

        {/* ═══ ENGAGEMENT SHAPES + COST DRIVERS (no FactoryJet pricing) ═══ */}
        <section className="section platforms" id="engagement">
          <div className="wrap">
            <div className="section-head plat-head">
              <div>
                <div className="eyebrow">Scope, not packages</div>
                <h2>Four ways to work with our AI consultants. Which one fits you?</h2>
              </div>
              <p>
                Every engagement is quoted for your scope, with a fixed price per stage, before work starts. Open each shape
                to see who it suits.
              </p>
            </div>
            <div className="au-split">
              <div>
                <div className="ventries">
                  {SHAPES.map((s) => (
                    <details key={s.t} className="ventry">
                      <summary><h3>{s.t}</h3><span className="chev" aria-hidden="true">+</span></summary>
                      <p>{s.d}</p>
                      <span className="vtag">This fits you if</span>
                      <ul className="chg-list">
                        {s.fits.map((f) => (<li key={f}><span>{f}</span></li>))}
                      </ul>
                    </details>
                  ))}
                </div>
                <ModalCTAButton label="Book my AI readiness call" region="us" modalVariant="default" btnVariant="secondary-light" className="btn btn-primary" />
              </div>
              <div className="au-panel">
                <div className="eyebrow">How much does an AI consultant cost?</div>
                <p>
                  There is no honest single number. These things move the cost of AI consulting more than anything else:
                </p>
                <ul className="trigrows">
                  <li><span className="m">Teams and processes in scope</span><span className="t">Breadth</span></li>
                  <li><span className="m">State of your data</span><span className="t">Prep</span></li>
                  <li><span className="m">Systems to connect</span><span className="t">Reach</span></li>
                  <li><span className="m">Privacy and sector rules</span><span className="t">Governance</span></li>
                  <li><span className="m">Advice only, or advice plus build</span><span className="t">Delivery</span></li>
                  <li><span className="m">First call with a senior consultant</span><span className="t">Free</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TORONTO, VANCOUVER, MONTREAL ═══ */}
        <section className="section platforms" id="locations">
          <div className="wrap">
            <div className="section-head plat-head" id="toronto">
              <div>
                <div className="eyebrow">Toronto and the GTA</div>
                <h2>AI consultant in Toronto: operations first, with privacy checked at the start</h2>
              </div>
              <p>
                Ontario accounts for almost half of the searches for AI consulting in Canada, and Toronto alone for about
                one in six. GTA businesses we talk to are often manufacturers, distributors, professional firms and
                ecommerce brands, where the first use cases are order entry, document reading and customer service
                queues. Many of them sell into the US as well, so we plan for both sets of customers from day one.
              </p>
            </div>
            <div className="section-head plat-head" id="vancouver-montreal" style={{ marginTop: 56 }}>
              <div>
                <div className="eyebrow">Vancouver, Montreal, Calgary and Ottawa</div>
                <h2>AI consulting in Vancouver and Montreal: the same team, your province’s rules</h2>
              </div>
              <p>
                British Columbia and Quebec have their own private-sector privacy laws, and Alberta does too. A Montreal
                client that makes automated decisions about people has a specific duty under Quebec’s Law 25; a Vancouver
                client falls under British Columbia’s PIPA for most in-province activity. We check which law applies before
                we design anything, and we flag where you should take legal advice.
              </p>
            </div>
            <div className="au-split">
              <div>
                <p>
                  Plenty of people search for an AI consultant in Toronto or type &ldquo;AI consulting near me&rdquo;,
                  expecting to need someone down the road. For this kind of work you do not. What matters is who turns up
                  to the workshop and who is still there after launch.
                </p>
                <p>
                  We run engagements remotely, with video workshops, shared process maps and written reports, scheduled
                  in Canadian business hours. Every engagement has a named lead, and the senior engineers who
                  run your readiness assessment are the ones who build the system if you go ahead.
                </p>
                <p>
                  If AI visibility is also on your list, meaning how your business shows up in ChatGPT, Perplexity and
                  Google AI answers, that is a separate service: see <a href="/services/ai-seo">AI SEO</a>.
                </p>
                <ul className="city-list">
                  <li><a href="/ca">FactoryJet Canada</a></li>
                  <li><a href="/services/ai-agent-development">AI agent development</a></li>
                  <li><a href="/services/ai-automation">AI automation</a></li>
                  <li><a href="/services/ai-consulting">AI consulting in the US</a></li>
                </ul>
              </div>
              <div className="demand">
                <div className="demand-head"><span>Canada · Monthly Search Demand</span><b>DataForSEO</b></div>
                <ul>
                  {DEMAND.map((r) => (
                    <li key={r.kw} className="demand-row">
                      <div className="demand-top"><span className="demand-kw">{r.kw}</span><span className="demand-v">{r.v}<small> searches</small></span></div>
                      <div className="demand-bar"><i style={{ width: r.w }} /></div>
                      <div className="demand-kd">{r.kd}</div>
                    </li>
                  ))}
                </ul>
                <p className="demand-src">Source: Google Ads data via DataForSEO, Canada and city locations, December 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ COMPETITOR LIST (self-disclosure, ItemList from AI_CONSULTANCIES) ═══ */}
        <section className="section platforms" id="providers">
          <div className="wrap">
            <div className="section-head plat-head">
              <div>
                <div className="eyebrow">The honest comparison</div>
                <h2>Canadian AI consulting firms worth knowing</h2>
              </div>
              <p>
                We are one option, not the only one. These AI consulting companies show up when Canadians search for an
                AI consultancy or ask AI assistants for a recommendation. Each note is based on what the company says on
                its own website. Talk to a few and pick the fit.
              </p>
            </div>
            <div className="platlist" role="list">
              {AI_CONSULTANCIES.map((a, i) => (
                <div key={a.name} className={a.name === 'FactoryJet' ? 'plat plat-2col plat-own' : 'plat plat-2col'} role="listitem">
                  <span className="capid">{String(i + 1).padStart(2, '0')}</span>
                  <div className="plat-name"><h3>{a.name}</h3>{a.name === 'FactoryJet' && <span className="plat-flag">That is us</span>}</div>
                  <p className="plat-build">{a.note}</p>
                </div>
              ))}
            </div>
            <p className="sub-note">
              Firms named from live Canadian search results and AI assistant answers for AI consulting questions, December 2026. Each other company’s own website was checked on 6 December 2026 for a Canadian office and the services named. Listing is not endorsement.
            </p>
          </div>
        </section>

        {/* ═══ QUESTIONS TO ASK ═══ */}
        <section className="section facts" id="questions-to-ask">
          <div className="wrap">
            <div className="section-head">
              <div className="eyebrow">Before you sign anything</div>
              <h2>Six questions to ask any AI consulting firm</h2>
              <p className="lead">
                Use these with every AI consulting firm on your shortlist, including us. A good AI consultant will enjoy
                answering them. A weak one will change the subject.
              </p>
            </div>
            <div className="factswrap">
              <div className="factlist">
                <div className="fact"><div className="sec">Q1</div><p><b>What have you actually put live?</b> Ask for systems running in a real business today, not demos or workshop photos.</p></div>
                <div className="fact"><div className="sec">Q2</div><p><b>Who will do the work?</b> Get the name of the person who runs your assessment, and ask whether they would also build what they recommend.</p></div>
                <div className="fact"><div className="sec">Q3</div><p><b>When would you tell us not to use AI?</b> If they have never told a client no, their advice is really a sales process.</p></div>
                <div className="fact"><div className="sec">Q4</div><p><b>Do you resell any AI platform?</b> Partnerships are fine if disclosed. A buy or build recommendation shaped by a commission is not.</p></div>
                <div className="fact"><div className="sec">Q5</div><p><b>How will you handle our personal information?</b> Ask which privacy law they check against, which AI providers would see your data, and on what terms.</p></div>
                <div className="fact"><div className="sec">Q6</div><p><b>What do we own, and what happens after launch?</b> Code, prompts and documentation should be yours, and someone should be watching the system after go-live.</p></div>
              </div>
              <VisualSlot page={PAGE_KEY} slot="facts-3" kind="photo" ratio="3:2" className="factphoto" src="/images/ca/ai-consulting/facts-3-1280.webp" srcSet="/images/ca/ai-consulting/facts-3-640.webp 640w, /images/ca/ai-consulting/facts-3-1280.webp 1280w" sizes="(max-width: 820px) 100vw, 560px" imageAlt="A business owner with a pen and notepad asks an AI consultant a question across a small round table"
                subject="A business owner with pen and notepad questioning an AI consultant across a round table" />
            </div>
          </div>
        </section>

        <AuFaq
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
          heading="AI consulting questions Canadian business owners actually ask"
          askLabel="Still have a question? Ask our team →"
          askNote="Replies within one business day."
          region="us"
        />

        {/* ═══ FINAL CTA ═══ */}
        <section className="finalcta" id="finalcta">
          <div className="wrap">
            <div>
              <div className="eyebrow">Ready when you are</div>
              <h2>Find out where AI will actually pay off in your business</h2>
              <p>
                Send your name and work email. A solutions lead replies within one business day to book a short call about
                your business, the use cases worth looking at, and whether an AI readiness assessment is the right first step.
                No spam, no obligation.
              </p>
            </div>
            <div className="ctas">
              <ModalCTAButton label="Book my AI readiness call" region="us" modalVariant="default" btnVariant="secondary-light" className="btn btn-primary" />
              <a className="btn btn-ghost" href="/ca">See all services for Canada</a>
            </div>
          </div>
        </section>

      </main>
      </div>
      <SiteFooter contactLabel="Talk to our team" />
    </>
  );
}
