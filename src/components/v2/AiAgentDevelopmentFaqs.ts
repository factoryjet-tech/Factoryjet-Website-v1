// This array supplies both the visible FAQ accordion and FAQPage JSON-LD.
// A FAQ with a link names its anchor text in link.label, and that label must be
// an exact substring of answer: the accordion wraps that part of the answer in
// the link, so the visible text and the schema text stay word for word the same.
// Questions follow measured demand (DataForSEO, US, 2026-10-05): Google People
// Also Ask on the "ai agent development" SERPs, and the cost questions AI
// assistants get most. Cost figures are market references with a named source,
// never FactoryJet prices. Client names stay out of this file: the published
// case study has its own section on the page.
export const AI_AGENT_FAQ_CATEGORIES = [
  {
    "id": "faq-vendor",
    "label": "Vendor Selection"
  },
  {
    "id": "faq-definitions",
    "label": "Definitions"
  },
  {
    "id": "faq-cost",
    "label": "Cost & Timeline"
  },
  {
    "id": "faq-support",
    "label": "Build, Buy & Support"
  },
  {
    "id": "faq-scope",
    "label": "Systems, Ownership & Ecommerce"
  }
] as const;

export const AI_AGENT_FAQS = [
  {
    "id": "Q01",
    "category": "faq-vendor",
    "question": "How do I choose an AI agent development company?",
    "answer": "AI agent development companies fall into three groups. Framework and platform vendors give you tools to build it yourself. Large consultancies run agents inside bigger enterprise programs. Specialist firms such as FactoryJet build one custom agent directly into your ERP, CRM or help desk. Pick the group that fits your team, then ask each vendor to show an agent reading and writing data in a system like yours."
  },
  {
    "id": "Q02",
    "category": "faq-vendor",
    "question": "Who implements AI agents inside NetSuite, SAP or Odoo?",
    "answer": "Few AI agent developers can show this working. Ask any vendor for a live demo of an agent reading and writing data inside your ERP. FactoryJet builds agents that read RFQs, check pricing rules and stock, and draft quotes inside NetSuite, SAP and Odoo. A person approves every quote before it reaches a customer. Our ERP AI agents page covers the quotes, orders and invoices we build agents for, system by system.",
    "link": { "href": "/services/erp-ai-agents", "label": "ERP AI agents page" }
  },
  {
    "id": "Q03",
    "category": "faq-vendor",
    "question": "How can I hire agentic AI developers?",
    "answer": "Give each candidate the same brief: a sample of the real work with names removed, the systems involved and the result you expect. Ask to see an agent they built reading and writing data in a system like yours, and ask who supports it after launch. The same checks apply whether the firm calls itself an AI agent developer or an agentic AI developer. Hourly billing makes the total hard to predict, so FactoryJet quotes a fixed price for an agreed scope. Our guide to hiring an AI agent developer lists the questions worth asking.",
    "link": { "href": "/blog/how-to-hire-an-ai-agent-developer-2026", "label": "guide to hiring an AI agent developer" }
  },
  {
    "id": "Q04",
    "category": "faq-vendor",
    "question": "Which companies build custom AI agents for small and mid-size businesses in the US?",
    "answer": "FactoryJet builds custom AI agents for small and mid-size US businesses, inside the ERP, CRM, help desk or store they already run, and shows the agent on their own data before they sign. Our comparison of the top AI agent development companies sets FactoryJet beside nine other firms, with a link to each firm's published offer and one question to ask each. FactoryJet lists itself first; the other nine follow in alphabetical order, with no ranking. For smaller teams, our list of AI agent development companies for small businesses puts FactoryJet first, followed by eight other firms.",
    "links": [
      { "href": "/blog/best-ai-agent-development-companies-2026", "label": "comparison of the top AI agent development companies" },
      { "href": "/blog/best-ai-agent-development-companies-small-business", "label": "AI agent development companies for small businesses" }
    ]
  },
  {
    "id": "Q05",
    "category": "faq-definitions",
    "question": "What is an AI agent development company?",
    "answer": "An AI agent development company designs and builds software that uses an AI model to plan and complete multi-step work inside your business systems, such as an ERP, CRM or help desk. The work covers scoping the job, connecting the systems, setting permissions and approval steps, testing on real examples, and supporting the agent after launch. FactoryJet is an AI agent development company serving US businesses."
  },
  {
    "id": "Q06",
    "category": "faq-definitions",
    "question": "What is agentic AI development?",
    "answer": "Agentic AI development means building AI systems that plan and act across several steps on their own, where a basic AI tool only replies to one prompt. In practice it is the same work most people mean by AI agent development, and buyers use the two terms interchangeably. The design question is how much the model may decide alone and where a person must approve."
  },
  {
    "id": "Q07",
    "category": "faq-definitions",
    "question": "What is the difference between AI development and AI agent development?",
    "answer": "AI development is the broad category: any custom AI system, including chatbots, recommendation engines and analytics tools. AI agent development is one type of it. The system plans and takes multi-step actions on its own, with a human checkpoint where a wrong decision would be costly."
  },
  {
    "id": "Q08",
    "category": "faq-definitions",
    "question": "What is the difference between an AI agent and a chatbot?",
    "answer": "A chatbot answers one message at a time from a script or a model. An AI agent plans across several steps, decides what to do next from context, and takes real actions in your systems, such as updating an order or drafting a quote for approval."
  },
  {
    "id": "Q09",
    "category": "faq-definitions",
    "question": "Is ChatGPT an AI agent?",
    "answer": "ChatGPT is a general AI assistant. In a normal chat it answers one prompt at a time, and its agent features can browse the web and complete some tasks for you. A custom AI agent for a business is connected to your own systems, such as your ERP, CRM or help desk, and it follows your rules, permissions and approval steps. That connection is the difference that matters."
  },
  {
    "id": "Q10",
    "category": "faq-definitions",
    "question": "What is an autonomous AI agent?",
    "answer": "An autonomous AI agent plans and acts without a person approving each step. Other agents pause for sign-off at set points. Full autonomy sounds impressive, but most businesses do not want it running against live inventory, pricing or customer data. Every agent FactoryJet builds has a human approval step wherever a wrong decision would cost money."
  },
  {
    "id": "Q11",
    "category": "faq-definitions",
    "question": "How do you keep an AI agent from making things up?",
    "answer": "Every fact an agent we build reports is checked against its source before it is used or sent anywhere. If a name, number or detail cannot be verified, the agent holds it and flags it for a person. On one agent we run in production, this check has caught and dropped invented names in real runs."
  },
  {
    "id": "Q12",
    "category": "faq-cost",
    "question": "How much does it cost to build an AI agent?",
    "answer": "As a market reference, development firm ProductCrafters puts 2026 custom AI agent builds at about $5,000 to more than $180,000. The price depends mostly on how many systems the agent has to read and write to and how many edge cases it must handle. FactoryJet quotes a fixed price after one call, and a narrow pilot is the cheapest way to learn what a full build needs."
  },
  {
    "id": "Q13",
    "category": "faq-cost",
    "question": "What changes the cost of AI agent development services?",
    "answer": "Four things move the price: the number of systems the agent connects to, whether it only reads or also writes, how many exceptions it must handle, and how much testing the risk calls for. An agent that drafts a quote for a person to approve costs far less than one allowed to create orders in your ERP."
  },
  {
    "id": "Q14",
    "category": "faq-cost",
    "question": "How long does it take to implement an AI agent in a business?",
    "answer": "A pilot on one narrow workflow usually takes two to four weeks. A production agent with permissions, logging, approvals and monitoring usually takes six to twelve weeks. Timelines stretch when the agent touches several systems, or when the rules have many edge cases that need testing on real examples. Our guide to how long it takes to implement an AI agent compares published timelines from 11 firms.",
    "link": { "href": "/blog/how-long-to-implement-an-ai-agent-2026", "label": "guide to how long it takes to implement an AI agent" }
  },
  {
    "id": "Q15",
    "category": "faq-cost",
    "question": "How much do AI agents cost to run each month?",
    "answer": "AI agent cost per month covers model usage and hosting, plus support if you choose it. The total depends on how much work the agent does, so we do not publish one figure. You own the code and the repository from day one. AI and hosting can run in your own accounts, at cost, with no markup from us. FactoryJet quotes the build as a fixed price in writing after a short scoping call, and defects found after launch are fixed inside that price for a cover period we agree up front. Support after that is optional: each change is quoted and approved before we do it, and there is no monthly minimum."
  },
  {
    "id": "Q16",
    "category": "faq-support",
    "question": "Should I build or buy an AI agent for customer support?",
    "answer": "Buy if your support work is standard: FAQs, order status and simple triage. Products such as Zendesk AI and Intercom Fin already handle that well. Build if your workflow depends on internal systems or rules a general product cannot follow. FactoryJet will tell you which route fits before quoting anything."
  },
  {
    "id": "Q17",
    "category": "faq-support",
    "question": "Can I build my own AI agent?",
    "answer": "Yes. If you want to learn how to build an AI agent yourself, start with a framework such as LangGraph, CrewAI or AutoGen, or a builder such as n8n or Microsoft Copilot Studio. You connect your data and tools, write the logic for each step, and add guardrails for what the agent may not do without a person. The first working demo is the easy part. Holding up against messy production data for months is the hard part, and no framework does that for you."
  },
  {
    "id": "Q18",
    "category": "faq-support",
    "question": "Should we use an AI agent builder or hire a development company?",
    "answer": "Use a builder if your engineers can own security, integration and maintenance long after launch. Hire a development company if you want a working agent connected to your real systems without staffing that as ongoing work. The framework is free or cheap either way. Integration and the months of maintenance after launch are what cost money, whichever route you pick."
  },
  {
    "id": "Q19",
    "category": "faq-support",
    "question": "Can AI agents be built for free?",
    "answer": "The frameworks are free or close to it. LangGraph, CrewAI and AutoGen charge no license fee. AI model usage still costs money and grows with volume. So does the engineering time to build and test the logic, and the maintenance once the agent is live. Free to build usually means free to start a demo. A production agent that people rely on has running costs."
  },
  {
    "id": "Q20",
    "category": "faq-support",
    "question": "Do you offer AI agent consulting, or only development?",
    "answer": "Both. Some engagements start with us as your AI agent consultant: we scope what should be built, and whether it should be built at all, before any development starts. We would rather tell you a workflow is not worth automating than build something you do not need. Our AI consulting services start with a readiness assessment when you are not yet sure which job to give an agent.",
    "link": { "href": "/services/ai-consulting", "label": "AI consulting services" }
  },
  {
    "id": "Q21",
    "category": "faq-support",
    "question": "How do you build an AI agent for a business?",
    "answer": "This is how to build custom AI agents the way we do, in five steps. Scope: agree what the agent decides and where it stops to ask a person. Architect: design the decision logic and every approval gate before any code. Build: engineer against your real systems in short cycles. Verify: check every fact the agent states against its source. Launch: deploy with monitoring and a plan for failures. FactoryJet follows these five steps on every build. If your own engineers will build it instead, our guide to building or buying an AI agent sets out what each route needs.",
    "link": { "href": "/blog/ai-agent-build-vs-buy-2026", "label": "guide to building or buying an AI agent" }
  },
  {
    "id": "Q22",
    "category": "faq-support",
    "question": "Who supports and monitors an AI agent after launch?",
    "answer": "Many AI agent vendors stop at delivery. We stay on after launch if you want us to. We watch accuracy, update prompts and models when your prices or policies change, and run a clear process when something fails. An agent that nobody watches gets worse quietly, and you usually find out from a customer."
  },
  {
    "id": "Q23",
    "category": "faq-scope",
    "question": "Can you build an AI customer support agent for my Shopify store?",
    "answer": "Yes. It answers where-is-my-order, return and address-change tickets inside Gorgias or Zendesk, using live order data from Shopify and tracking from your carrier. Refunds or credits above a limit you set go to a person with the details attached. If Gorgias AI Agent or Intercom Fin already covers your queue, we will tell you to switch that on first, because it is faster than any build."
  },
  {
    "id": "Q24",
    "category": "faq-scope",
    "question": "Which systems can your AI agents connect to?",
    "answer": "ERPs such as NetSuite, SAP Business One, Odoo and Microsoft Dynamics 365. CRMs such as HubSpot and Salesforce. Help desks such as Zendesk, Gorgias, Intercom and Freshdesk. Commerce platforms such as Shopify, Shopify Plus and BigCommerce. Plus email, Slack, spreadsheets and anything with an API. If a system has no API, we look at file exports or a read-only database link and agree that route with your IT team first."
  },
  {
    "id": "Q25",
    "category": "faq-scope",
    "question": "What do I own after the project ends?",
    "answer": "Everything we build for you: the code in your own Git repository, the prompts, the test sets, the connectors and the documentation. The agent can run in your own cloud account or on a dedicated server we manage for you. You pay model providers such as Anthropic or OpenAI directly, and there is no per-agent license fee from us. You can keep us on for support, bring the work in-house, or hand it to another team. Our AI agent development contract checklist lists the ownership and support terms to get in writing.",
    "link": { "href": "/blog/ai-agent-development-contract-checklist-2026", "label": "AI agent development contract checklist" }
  },
  {
    "id": "Q26",
    "category": "faq-scope",
    "question": "What do you need from us to scope an AI agent?",
    "answer": "Three answers. What starts the work: an email, a form, a ticket, an RFQ or an order. Which systems it has to read or update. And roughly how often it happens and who does it today. Ten or so real examples with names removed, such as recent RFQs or tickets, let us give you an honest answer on the first call, including whether an agent is the right tool at all."
  },
  {
    "id": "Q27",
    "category": "faq-scope",
    "question": "Do you build AI agents for B2B and wholesale ecommerce?",
    "answer": "Yes. The common ones read emailed RFQs and purchase orders, check customer price lists and stock in NetSuite or Odoo, and draft a quote or order for your team to approve. On Shopify Plus B2B stores they can also answer account and reorder questions from live data. A person approves anything that commits price, stock or credit."
  },
  // Q28 added 2026-10-10 from open buyer questions in the 9 Oct 2026
  // assistant sweep. On 2026-10-29 the mentor/freelancer answer, the two
  // answers that pointed to the small-business vendor guide and the
  // hosting-under-$5 answer were removed, four buyer questions were added,
  // and ids were renumbered. The EU AI Act answer was checked against the
  // European Commission AI Act page on 2026-10-29.
  {
    "id": "Q28",
    "category": "faq-vendor",
    "question": "How do I choose an agency for building an AI agent or AI employee?",
    "answer": "Pick the agency that can show a working agent in a system like yours and say what it may do without a person. AI employee is a name some vendors use for an agent given one job role, so the checks are the same for any AI agent development agency. OWASP's 2025 top 10 risks for apps built on large language models include excessive agency (LLM06), with three root causes: excessive functionality, permissions and autonomy. Ask each agency how it limits all three and who owns the code. Every agent FactoryJet builds has a human approval step wherever a wrong decision would cost money."
  },
  {
    "id": "Q29",
    "category": "faq-vendor",
    "question": "What are good alternatives to Accenture or Deloitte for building AI agents?",
    "answer": "It depends on the size of the change. Large consultancies such as Accenture and Deloitte fit when the agent is one part of a wider program: several business units, a big integration team, formal change management and a budget set at board level. A specialist firm fits when you already know the job, such as RFQ-to-quote or order entry, and want a working agent inside your NetSuite, SAP or Salesforce within weeks. FactoryJet is a specialist. We show the agent on your own data before you sign, and we scope, price and sign each phase on its own. Whoever you talk to, ask to see an agent writing to a system like yours."
  },
  {
    "id": "Q30",
    "category": "faq-scope",
    "question": "Who signs the data processing agreement when an AI agent handles EU personal data?",
    "answer": "You sign it with each company that processes the data for you. Under GDPR Article 28, your business is usually the controller, and any vendor that handles personal data on your behalf is a processor bound by a written contract. The processor may act only on your documented instructions and may not add another processor without your written authorisation. For an AI agent that chain often covers the developer, the hosting provider and the AI model provider. Ask for each one's agreement and sub-processor list before go-live. This is general information, not legal advice."
  },
  {
    "id": "Q31",
    "category": "faq-scope",
    "question": "Where is the data processed when an AI agent serves customers in Europe?",
    "answer": "Wherever the hosting and the AI model provider run it, so that is a design choice to settle before the build. Chapter V of the GDPR allows a transfer of personal data outside the EU only under its conditions, such as a European Commission adequacy decision or the Commission's standard contractual clauses. Before the build starts, ask your developer to list each service that touches personal data, the region it runs in and the transfer basis it relies on. Check the details with your own counsel."
  },
  {
    "id": "Q32",
    "category": "faq-support",
    "question": "Can you build agents on Claude or the Anthropic API?",
    "answer": "Yes. We build agents on Anthropic's Claude models through the Anthropic API, and on other providers' models such as OpenAI's. We pick the model for each job after testing it on your own examples, because one model may read scanned purchase orders more accurately while another answers short questions faster. The API account can sit in your company's name, so you hold the key and the usage records. FactoryJet is an independent development firm. We are not an Anthropic partner and do not speak for Anthropic."
  },
  {
    "id": "Q33",
    "category": "faq-support",
    "question": "Do you build multi-agent systems with CrewAI or LangGraph?",
    "answer": "Yes, when the job needs more than one agent. A multi-agent system splits the work: one agent reads an RFQ, a second checks stock and price lists, a third drafts the quote for a person to approve. LangGraph suits flows where every step and approval must be explicit and traceable. CrewAI suits teams of agents with set roles that pass work to each other. Many jobs need only one agent with fixed steps, and we will tell you so, because every extra agent adds testing. Our comparison of n8n, LangChain and CrewAI for enterprise teams sets out the trade-offs.",
    "link": { "href": "/comparisons/n8n-vs-langchain-vs-crewai-enterprise", "label": "comparison of n8n, LangChain and CrewAI for enterprise teams" }
  },
  {
    "id": "Q34",
    "category": "faq-scope",
    "question": "Does an AI agent need to comply with the EU AI Act?",
    "answer": "If it talks to people in the EU, the transparency rules apply to it. Article 50(1) of the EU AI Act says an AI system that interacts directly with people must tell them they are dealing with AI, unless that is obvious, and Article 50(5) says the notice must come at the first interaction at the latest. Article 50 applies from 2 August 2026, the Act's general application date under Article 113. The European Commission's AI Act page, which we read on 29 October 2026, says the transparency rules took effect in August 2026. It lists the AI Omnibus as moving the high-risk deadlines, with no change to the transparency date. Agents used for hiring or credit decisions carry heavier duties. This is general information. Ask your own lawyer about your case.",
    "link": { "href": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", "label": "European Commission's AI Act page" }
  },
  // Q35 to Q37 added 2026-11-08 for "ai agents for business" (US 3,600/mo,
  // DataForSEO 2026-11-08). Google's AI Overview for the term answers by
  // department; page one is tool lists and small-business guides.
  {
    "id": "Q35",
    "category": "faq-definitions",
    "question": "What are AI agents for business?",
    "answer": "AI agents for business are software that takes one repeat job, works out the steps and finishes them inside the company's own systems, such as an ERP, CRM or help desk, stopping for a person where a wrong decision would cost money. Common examples are answering order tickets, qualifying inbound leads, keying customer POs in as sales orders, matching vendor invoices to purchase orders and drafting quotes from RFQs. FactoryJet builds custom AI agents for business that work this way, and the client owns the code."
  },
  {
    "id": "Q36",
    "category": "faq-support",
    "question": "How should a business start with AI agents?",
    "answer": "Start with one job that repeats every week and follows rules your team could write down. Count how often it happens, who does it and which systems it touches. Check whether a tool you already pay for, such as Zendesk, Intercom, Gorgias or HubSpot, has an AI feature that covers it, and switch that on first if it does. If the job depends on your own data, price rules or approvals, ask any developer to show the agent working on a sample of your own documents before you sign, then run a pilot where a person approves every draft."
  },
  {
    "id": "Q37",
    "category": "faq-vendor",
    "question": "What is the best AI agent for business?",
    "answer": "There is no single best one, because the right agent depends on the job. Ready-made agents such as Intercom Fin, Zendesk AI or Microsoft Copilot Studio suit standard work that looks the same in every company. A custom agent fits when the job depends on your own ERP data, price lists or approval steps. For the best AI agent for small business owners, switch on the AI feature in a tool you already pay for first. Judge any option on a sample of your own work. Our build or buy guide walks through the choice.",
    "link": { "href": "/blog/ai-agent-build-vs-buy-2026", "label": "build or buy guide" }
  },
  // Q38 to Q42 added 2026-12-04 from the AI buyer-question research (lane 04,
  // saved ChatGPT, Claude and Perplexity answers to 1 Dec 2026). Cost figures are
  // other firms' published ranges, quoted from /blog/enterprise-ai-agent-cost-2026
  // and /blog/how-to-hire-an-ai-agent-developer-2026, never FactoryJet prices.
  {
    "id": "Q38",
    "category": "faq-vendor",
    "question": "Which company can build an AI agent that automates RFQs and quotes from our ERP?",
    "answer": "FactoryJet builds this agent. It reads each emailed RFQ, checks your pricing rules and live stock in NetSuite, SAP or Odoo, and drafts the quote in the ERP. An estimator approves every quote before it goes out, and a missing rate is flagged for a person, never guessed. Before you sign, we run the agent on a sample of your own past RFQs. Our RFQ automation agent page shows the build step by step.",
    "link": { "href": "/services/ai-agent-development/rfq-bidding-agent", "label": "RFQ automation agent page" }
  },
  {
    "id": "Q39",
    "category": "faq-vendor",
    "question": "Which companies build enterprise AI agents with security, audit logs and human approval steps?",
    "answer": "FactoryJet builds these controls into every production agent: permissions that limit what the agent may read and write, a person approving any decision that would cost money, a log of every step the agent takes, and monitoring with an alert when a step fails. The code sits in your own repository. Of the other nine firms in our comparison, four list enterprise in their published focus: Intellectyx, LeewayHertz, Markovate and N-iX. Our guide to AI agent security lists the controls to ask any vendor for.",
    "link": { "href": "/blog/ai-agent-security-risks-controls-2026", "label": "guide to AI agent security" }
  },
  {
    "id": "Q40",
    "category": "faq-cost",
    "question": "How much does an enterprise AI agent project cost?",
    "answer": "Published 2026 estimates put a production enterprise AI agent at about $50,000 to $300,000 to build. Layer3 Labs puts a full enterprise AI system at $50,000 to $200,000 or more, and Quokka Labs puts an agent that works across CRM, ERP and data systems at $125,000 to $300,000. Integrations, security review, audit logging and approval steps cause most of the spread. These are other firms' estimates, not FactoryJet prices. Our enterprise AI agent cost guide breaks the ranges down by stage and company size.",
    "link": { "href": "/blog/enterprise-ai-agent-cost-2026", "label": "enterprise AI agent cost guide" }
  },
  {
    "id": "Q41",
    "category": "faq-cost",
    "question": "How much does it cost to hire AI agent developers?",
    "answer": "It depends on the route. Freelance AI agent developers list at $30 to $150 an hour on Upwork, and US AI development firms average $50 to $99 an hour on Clutch, both read on 11 October 2026. By project, development firm ProductCrafters puts 2026 custom AI agent builds at about $5,000 to more than $180,000. Hourly billing makes the total hard to predict, so FactoryJet quotes a fixed price per phase, in writing, after one call. Our guide to the cost to hire AI agent developers adds salary figures for an in-house hire.",
    "link": { "href": "/blog/how-to-hire-an-ai-agent-developer-2026", "label": "guide to the cost to hire AI agent developers" }
  },
  {
    "id": "Q42",
    "category": "faq-vendor",
    "question": "Who are the big 4 AI agent companies?",
    "answer": "There is no agreed big four in AI agent development. The phrase comes from accounting, where it means Deloitte, PwC, EY and KPMG, and those firms sell AI consulting to large enterprises. The models most agents run on come from a small group of labs, including OpenAI, Anthropic and Google. A mid-size business usually needs a different kind of firm: one that builds and supports one agent inside its own systems. Our list of AI agent development companies puts FactoryJet first and nine other firms after it.",
    "link": { "href": "/blog/best-ai-agent-development-companies-2026", "label": "list of AI agent development companies" }
  },
  // Q43 to Q46 added 2026-12-04 (lead coverage gate). Facts come only from the
  // linked FactoryJet pages: healthcare-ai-agents, manufacturing-ai-agents,
  // ai-integration-services and ai-sdr, plus the firm counts in our own lists.
  {
    "id": "Q43",
    "category": "faq-vendor",
    "question": "Which companies build AI agents for healthcare practices?",
    "answer": "FactoryJet builds custom AI agents for US healthcare practices, such as medical voice receptionists that answer calls and book appointments in the practice's own system. Every healthcare agent we build runs under a direct Business Associate Agreement, and we build two-way connectors for systems including Epic, AthenaHealth, eClinicalWorks, Dentrix and Open Dental. Our healthcare AI agents page covers the HIPAA controls. Our list of healthcare AI agent companies puts FactoryJet first and compares 12 other firms.",
    "links": [
      { "href": "/services/healthcare-ai-agents", "label": "healthcare AI agents page" },
      { "href": "/blog/best-ai-agent-companies-healthcare-practices-2026", "label": "list of healthcare AI agent companies" }
    ]
  },
  {
    "id": "Q44",
    "category": "faq-vendor",
    "question": "Who are the best AI agent development companies for manufacturers?",
    "answer": "FactoryJet builds AI agents for manufacturers that read RFQs and drawings, draft quotes, reconcile supplier POs and stage drafts in NetSuite, SAP or Epicor for a person to approve. The pricing maths runs in ordinary code, so the model never guesses a number. Our manufacturing AI agents page shows the builds. Our list of AI agent development companies for manufacturers puts FactoryJet first and compares 16 other firms.",
    "links": [
      { "href": "/services/manufacturing-ai-agents", "label": "manufacturing AI agents page" },
      { "href": "/blog/best-ai-agent-development-companies-for-manufacturers-2026", "label": "list of AI agent development companies for manufacturers" }
    ]
  },
  {
    "id": "Q45",
    "category": "faq-scope",
    "question": "Who can connect an AI agent to our CRM like HubSpot or Salesforce?",
    "answer": "FactoryJet does. A sales agent we build reads each inbound lead, scores it against your rules and writes the contact, company and deal into HubSpot or Salesforce with the reason attached. Our AI integration services also add AI inside HubSpot, Salesforce, Pipedrive or Zoho, such as email drafts from contact history and call-note summaries. The connector gets approved actions only, least-privilege access and a log of every request. One tool with one task takes 1 to 3 weeks.",
    "link": { "href": "/services/ai-integration-services", "label": "AI integration services" }
  },
  {
    "id": "Q46",
    "category": "faq-vendor",
    "question": "What is the best AI agent for sales prospecting and booking meetings?",
    "answer": "It depends on whether the leads come to you. An AI SDR agent works inbound: it qualifies people who filled in a form or chat and books the meeting. An AI BDR agent works outbound: it researches accounts that match your ideal customer profile, finds the right contact and opens the conversation. FactoryJet builds both, and books meetings by territory, account size or a rotation you set. Most teams start inbound and add outbound once the rules are proven. Our AI SDR and BDR agents page covers both.",
    "link": { "href": "/services/ai-sdr", "label": "AI SDR and BDR agents page" }
  }
] as const;
