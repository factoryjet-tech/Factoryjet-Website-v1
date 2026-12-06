import visualQa from './intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026.visual-qa.module.css';
import React from 'react';
import type { BlogPost, FAQItem } from '../data.types';

/*
 * Intercom Fin vs Zendesk AI agents vs Salesforce Agentforce vs Gorgias AI Agent vs a custom-built agent (US, 2026).
 * Every statement about a vendor comes from that vendor's own pricing, product or help page, opened and read on
 * 11 October 2026. The five pricing pages and the ProductCrafters page were re-read on 21 October 2026 (curl with a
 * browser user agent, read in the page text); every price on this page is the 21 October figure. Changes found:
 * Intercom Essential is $29 annual list ($19 is a new-customer offer), monthly seats $39/$99/$139; Fin Voice no
 * longer has a public per-outcome price; Zendesk's committed-resolution price shows only in pounds (GBP 1.30) on
 * the US page. Dollar figures are the vendors' published list prices, plus one market range for a BUILD from
 * ProductCrafters. None of them is a FactoryJet price.
 * The worked example, decision table, Shopify section and vendor questions came from a 21 Oct draft that was
 * never published (docs/reports/drafts/, since deleted).
 * This page carries no figure for what a custom agent costs to run or maintain, and no per-ticket or payback sums.
 * The general build or buy choice lives in ai-agent-build-vs-buy-2026.tsx and is linked, not repeated.
 * 6 December 2026 (batch 15): Intercom, Fin, Zendesk and Agentforce pricing pages re-read. Changes: Fin on another
 * help desk has a $49 monthly minimum including 50 outcomes; Fin Voice is listed again at $1.99 per voice outcome;
 * Zendesk committed resolutions now show in dollars at $1.50; Agentforce add-ons list at $150 per user per month;
 * the $9.99 qualified-prospect line is gone from fin.ai. Gorgias and Fini prices were not re-read.
 * The FAQ array below is the single source for both the visible FAQ and the FAQPage JSON-LD
 * (the blog route maps post.faqs into schema).
 */

const SRC = {
  intercomPricing: 'https://www.intercom.com/pricing',
  finPricing: 'https://fin.ai/pricing',
  finOutcomes: 'https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes',
  finIntegrations: 'https://fin.ai/integrations',
  finZendesk: 'https://fin.ai/integrations/zendesk',
  finHelpdesk: 'https://fin.ai/integrations/helpdesk',
  finProcedures: 'https://fin.ai/procedures',
  zendeskPricing: 'https://www.zendesk.com/pricing/',
  zendeskAgents: 'https://www.zendesk.com/service/ai/ai-agents/',
  zendeskTiers: 'https://support.zendesk.com/hc/en-us/articles/9570369117338-About-automated-resolution-tiers',
  zendeskPriorPlatform:
    'https://support.zendesk.com/hc/en-us/articles/5352026794010-About-the-automated-resolutions-platform-prior-to-resolution-tiers',
  zendeskAgentic: 'https://support.zendesk.com/hc/en-us/articles/8966284087066-About-AI-agents-with-agentic-AI',
  zendeskIntegration:
    'https://support.zendesk.com/hc/en-us/articles/8357756844442-About-the-integration-builder-for-AI-agents',
  zendeskVoice: 'https://support.zendesk.com/hc/en-us/articles/10169333291290-About-voice-AI-agents',
  agentforcePricing: 'https://www.salesforce.com/agentforce/pricing/',
  agentforceHow: 'https://www.salesforce.com/agentforce/how-it-works/',
  agentforceVoice: 'https://www.salesforce.com/agentforce/voice/',
  servicePricing: 'https://www.salesforce.com/service/pricing/',
  gorgiasPricing: 'https://www.gorgias.com/pricing',
  gorgiasAgent: 'https://www.gorgias.com/ai-agent',
  gorgiasDocs: 'https://docs.gorgias.com/en-US/ai-agent-explained-497772',
  productCrafters: 'https://productcrafters.io/blog/how-much-does-it-cost-to-build-an-ai-agent/',
  finiPricing: 'https://www.usefini.com/pricing',
  finiHome: 'https://www.usefini.com/',
  finInlineSources: 'https://www.intercom.com/help/en/articles/11433030-conversational-fin-experience',
  finTesting: 'https://fin.ai/testing',
  zendeskSources:
    'https://support.zendesk.com/hc/en-us/articles/9517744828058-Configuring-settings-for-generative-replies-in-AI-agents',
};

const faqs: FAQItem[] = [
  // The buyer questions, in the buyer's own words
  {
    q: 'What is the best AI agent for customer service?',
    a: 'There is no single best one. The right fit depends on where your tickets live. If your team works in Zendesk, start with Zendesk AI agents, which are included in every Suite and Support plan. If you want to keep your help desk and add an agent, Intercom Fin runs on Zendesk, Salesforce, HubSpot and Freshdesk. Shopify brands should look at Gorgias AI Agent, and companies run on Salesforce at Agentforce. A custom agent fits when the work needs systems those four cannot reach.',
  },
  {
    q: 'Which agency can build an AI customer service agent that works with Shopify and Zendesk?',
    a: 'FactoryJet builds them. We build custom agents that read each Zendesk ticket with its history, look up the order through the Shopify Admin GraphQL API and write the reply back into the same ticket. Builds start in shadow mode, with your team approving every draft. Write actions such as refunds are limited to the fields your team approves, and you own the code, prompts and connectors. Our AI customer support agents page shows how the build works.',
  },
  {
    q: 'Should I build or buy an AI agent for customer support?',
    a: 'Buy first if your tickets are common ones and the systems behind them have a modern API. Fin, Zendesk AI agents, Agentforce and Gorgias AI Agent can all take actions in connected systems, and their makers say setup takes minutes or under an hour. Build when a system the agent needs has no API the vendor can call, when a rule crosses several systems and needs approval, or when the work happens outside the help desk. You can also keep the rented agent and have only the missing piece built.',
  },
  {
    q: 'I\'m weighing a no-code AI agent platform versus hiring developers to build bots. What\'s the real cost and ROI difference?',
    a: 'A no-code platform has no build fee and bills by result: $0.99 per Fin outcome and $2.00 per pay-as-you-go Zendesk automated resolution beyond the plan allowance (read 6 December 2026), and $0.85 to $1.00 per Gorgias automated interaction (read 21 October 2026). A custom build is a project price. Development firm ProductCrafters puts initial development of a customer service agent at $10,000 to $50,000. The return depends on what the agent can finish. A platform pays back fastest on common tickets. A build pays when the tickets that reach your team need systems or rules the platform cannot handle.',
  },
  // Named products: price and what they are
  {
    q: 'How much do Fin AI and Intercom cost per month?',
    a: 'Fin lists at $0.99 per outcome on every plan, or $1.99 per Fin Voice outcome. On another help desk such as Zendesk or Salesforce there are no seat costs, and a $49 monthly minimum includes 50 outcomes. With the Intercom help desk you also pay for seats: $29, $85 or $132 per seat per month on Essential, Advanced and Expert paid annually (new customers pay $19 for Essential), or $99 and $139 for Advanced and Expert paid monthly. Copilot is $29 per agent per month paid annually. Read on fin.ai and intercom.com on 6 December 2026.',
  },
  {
    q: 'Does Fin replace our helpdesk ticketing or sit on top of it?',
    a: 'Either. Intercom is the company and its help desk: the shared inbox, tickets, help center and reports. Fin is its AI agent. You can buy both, or keep your help desk and add Fin on top. On Zendesk, Intercom says Fin connects via API, works on tickets and messaging, updates tickets and custom fields, and hands off to your agents inside Zendesk, with no migration. On another help desk Fin costs $0.99 per outcome with a $49 monthly minimum that includes 50 outcomes, and no seat or setup fees. You still pay your help desk for seats.',
  },
  {
    q: 'Which AI customer service agents work with any helpdesk?',
    a: 'Intercom Fin and Fini AI are both sold to run on a help desk you already have. Intercom says Fin works with any helpdesk, including Freshdesk, Salesforce and Zendesk, at $0.99 per outcome with a $49 monthly minimum (fin.ai, read 6 December 2026). Fini lists Zendesk, Intercom, HubSpot, Salesforce, Gorgias, LiveChat, Front, Freshdesk and Slack (read 21 November 2026). Zendesk sells Forethought AI agents for teams on other platforms. A custom agent built by FactoryJet can work inside any help desk that has an API.',
  },
  {
    q: 'What counts as a Fin outcome?',
    a: 'Intercom counts an outcome when the customer confirms the issue is resolved, when they do not ask for more help after Fin responds, or when Fin completes a Procedure, including handoffs. It bills at most one outcome per conversation, refunds the outcome if the conversation is later reopened, and charges nothing when Fin cannot answer or the customer asks for a human (fin.ai, read 6 December 2026). Read the definition in your contract, because it sets your bill.',
  },
  {
    q: 'Hugo AI vs Intercom Fin: how do they compare?',
    a: 'Hugo is the AI support agent made by Crisp. Its site, hugo.ai, says it is powered by Crisp, answers on 10 channels and connects to your tools through MCP (Model Context Protocol, a standard way for AI tools to call other software). Fin reaches other systems through Data Connectors over MCP or a REST API. They bill differently. Fin lists $0.99 per outcome. Crisp lists plans at $45, $95 and $295 a month that include AI credits worth about 90, 450 and 1,350 automated conversations (both read 6 December 2026). Run both on the same 20 tickets.',
  },
  {
    q: 'Does Zendesk have an AI agent?',
    a: 'Yes. Zendesk says its AI agents are included in every Suite and Support plan and work on messaging, email and voice. They follow procedures generated from a plain-language description of your policy, and they can call outside systems through custom actions and API integrations. Voice AI agents need Zendesk voice. Zendesk also sells Forethought AI agents for teams on other service platforms.',
  },
  {
    q: 'Zendesk AI agent pricing: what do the agents and the plans cost?',
    a: 'You pay for agent seats, then for automated resolutions beyond an allowance. Support Team, Suite Team and Suite Professional list at $19, $55 and $115 per agent per month paid yearly, or $25, $69 and $149 paid monthly, with 5, 5 and 10 automated resolutions per agent per month included. Extra resolutions cost $2.00 pay-as-you-go or $1.50 on a committed volume. Copilot is an add-on at $50 per agent per month. On the resolution tiers Zendesk introduced on 18 May 2026, only verified resolutions draw on the allowance. Read on zendesk.com on 6 December 2026.',
  },
  {
    q: 'Why is Zendesk so expensive?',
    a: 'Because a Zendesk bill has two parts: a seat for each human agent and a charge for each AI resolution beyond the plan allowance. In the worked example on this page, 10 agents on Suite Professional billed yearly cost $1,150 a month before any AI, and 1,900 extra resolutions at the $2.00 pay-as-you-go price add $3,800. At the $1.50 committed price they add $2,850. Fewer seats, a lower plan or AI on fewer ticket types brings it down further. Prices read 6 December 2026.',
  },
  {
    q: 'Can I use Zendesk for free?',
    a: 'Not for long. Zendesk offers a 14-day free trial with access to every feature of the Customer Service Suite Professional plan, and trial access to AI features for evaluation, and a paid plan is needed after that (pricing page, read 6 December 2026). The lowest listed plan was Support Team at $19 per agent per month billed yearly, or $25 monthly. Run the trial on real tickets so you see what share of your own questions the AI agent resolves.',
  },
  {
    q: 'What is the difference between Salesforce and Agentforce, and what does Agentforce cost?',
    a: 'Salesforce is the company and its CRM platform. Agentforce is its AI agent layer, which works on Salesforce data inside products such as Service Cloud, so you need Salesforce for it to be useful. Salesforce lists three ways to pay: Flex Credits at $500 per 100,000, with 20 credits per standard action; $2 per conversation for customer-facing agents; or, for staff use, Agentforce add-ons at $150 per user per month and Max editions from $550. Salesforce licenses are separate. Read on salesforce.com on 6 December 2026.',
  },
  {
    q: 'What do I need before I can use Agentforce?',
    a: 'You need Salesforce. Agentforce runs on the Salesforce Platform and builds its actions from your existing flows, prompt templates, Apex code and APIs. Salesforce says customers can try it through Salesforce Foundations, a $0 add-on for Enterprise Edition and higher that includes credits for the first 1,000 conversations with Agentforce for Service. You also need an admin or developer who knows flows, because that is how the agent gets its actions.',
  },
  {
    q: 'How much does Gorgias charge?',
    a: 'Gorgias prices its help desk by ticket volume. On 21 October 2026 its page listed Starter at $10 a month for 50 tickets, then Basic at $50, Pro at $300 and Advanced at $750 a month billed annually ($60, $360 and $900 monthly), for 300, 2,000 and 5,000 tickets. AI Agent is extra: $1.00 per automated interaction on Starter, $0.90 on Basic and Pro, and $0.85 on Advanced. Gorgias says its help desk is never priced per agent.',
  },
  // Alternatives and head-to-head searches
  {
    q: 'What are the best Zendesk alternatives?',
    a: 'It depends on what you want to leave behind. If the issue is the AI agent, you can keep Zendesk and add Intercom Fin on top, which Intercom says needs no migration. If the issue is per-agent pricing and you sell on Shopify, Gorgias prices by ticket volume. If your company already runs on Salesforce, Service Cloud with Agentforce keeps support next to your CRM. If the gap is one action Zendesk cannot take, a custom action or a custom agent fills it.',
  },
  {
    q: 'Who is Zendesk\'s biggest competitor?',
    a: 'We found no single rival named on the Zendesk pages we read. Going by what US buyers search, the comparison made most often among the products in this guide is Zendesk vs Intercom, at about 320 searches a month, against about 50 for Gorgias vs Zendesk (DataForSEO, 11 October 2026). On AI agents the lines are blurring. Intercom sells Fin to run on top of Zendesk, and Zendesk sells Forethought AI agents for other platforms.',
  },
  {
    q: 'Is Zendesk the same as Salesforce?',
    a: 'No. They are separate companies with separate products. Zendesk sells a customer service help desk priced per agent. Salesforce sells a CRM platform, and Service Cloud is its customer service product, with Agentforce as its AI agent layer. A company can run either one for support. Intercom Fin can be added on top of both.',
  },
  {
    q: 'What are the best Intercom alternatives?',
    a: 'For the help desk, this guide covers three: Zendesk for general support teams, Gorgias for Shopify brands, and Salesforce Service Cloud for companies whose customer records already live in Salesforce. For the AI agent, Zendesk AI agents and Gorgias AI Agent come with their own help desks, and Zendesk sells Forethought for other platforms. A custom agent is the alternative when none of them can reach your systems.',
  },
  {
    q: 'Who are Gorgias competitors?',
    a: 'Gorgias names the firms it compares itself with in its own site footer, among them Zendesk, Kustomer, Gladly, Intercom, Richpanel, Re:amaze, Zowie, Ada, Siena and Yuma. This guide covers Zendesk and Intercom from that list. For a Shopify brand the practical choice is between Gorgias with its order actions, a general help desk plus an agent such as Fin, or a custom agent when orders and stock live outside Shopify.',
  },
  {
    q: 'What are the key differences between Gorgias and Zendesk?',
    a: 'The main differences are on their own pricing pages. Gorgias prices by ticket volume and says it never charges per agent, while Zendesk charges per agent seat. The Gorgias AI Agent is set up per Shopify store with a library of order actions, while Zendesk AI agents are not tied to a store platform and reach other systems through custom actions. Zendesk sells voice AI agents. Gorgias sells voice and SMS as add-ons to its help desk.',
  },
  {
    q: 'Which AI support agent suits a Shopify store?',
    a: 'Gorgias AI Agent if you already use Gorgias, because it is set up per Shopify store and its actions work on Shopify orders. Fin also runs on Gorgias (fin.ai, read 21 October 2026), at $0.99 per outcome with a $49 monthly minimum that includes 50 outcomes (read 6 December 2026). A custom agent fits when your returns, warranty or subscription rules are unusual, when orders also live in an ERP, or when you sell from several stores. It reads orders through the Shopify Admin API and writes only the fields your team approves.',
  },
  {
    q: 'I already use Zendesk. How do Zendesk AI agents compare with Intercom Fin?',
    a: 'Test both on the same tickets. Zendesk AI agents are already in your plan with a monthly allowance of automated resolutions, so there is no second contract. Fin for Zendesk bills $0.99 per outcome with a $49 monthly minimum and adds no seats, and Intercom says most teams go live in under an hour. The two count results differently, so a price per unit will not settle it. Run each on 20 real tickets, including a few it should refuse, and compare what reaches your team.',
  },
  {
    q: 'How do Zendesk AI agents compare with Intercom Fin when showing customers sources?',
    a: 'Both can show customers where an answer came from. Zendesk says its setting Display sources for generative replies is on by default, puts sources at the end of the reply, and lets customers click Sources to see links to the articles used. CSV files are not listed even when used. Intercom says Fin includes source links directly in the answer, so customers can check where the information comes from. Fin snippets are written for Fin only and are not public. Check what a customer sees on each channel during the trial.',
  },
  {
    q: 'Can I test a third-party AI agent on Intercom or Zendesk before switching off the native AI?',
    a: 'Yes. Intercom says Fin for Zendesk can be configured by brand, customer tier or support queue, and Fin lets you draft changes in a Release, prove them on live traffic and roll them out gradually. Zendesk\'s pricing page lists support for third-party chatbots on its messaging platform, with a Switchboard API for bot-to-human handover. Fini lists Intercom among the help desks it runs on. Start the new agent on one brand or queue, keep the native AI on the rest, and confirm with both vendors that no conversation reaches two agents.',
  },
  // What each can and cannot do
  {
    q: 'Can a rented support agent issue refunds or change orders?',
    a: 'Yes, on the right plan and with the right connection. Gorgias lists refund, cancel, edit order and update address among its AI Agent actions, on the Basic plan or higher. Intercom says Fin can issue refunds through Procedures and Data Connectors. Zendesk AI agents and Agentforce run actions you define against your systems. In every case someone must connect the system, set the limits and test the action before it goes live.',
  },
  {
    q: 'What can a custom AI agent do that Fin or Zendesk AI agents cannot?',
    a: 'It can work where their builders cannot reach. Fin connects to tools that have an API or an MCP server, and the Zendesk integration builder sends JSON requests. A custom agent can also read EDI files, query a database on your own server, apply approval rules that span your help desk and your ERP, and do work that is not a support ticket, such as quoting or order entry. You also own what is built.',
  },
  {
    q: 'Can I keep Fin or Zendesk AI agents and add custom work on top?',
    a: 'Yes, and it is usually the smaller project. Fin accepts custom REST API connectors and custom MCP servers. Zendesk AI agents call custom actions and API integrations. Gorgias lets you build a custom action to any API or app, and Agentforce turns your APIs into agent actions. So a developer can build one API in front of your ERP or order system, and the rented agent calls it. You keep the vendor for the conversation and the reporting.',
  },
  {
    q: 'Which AI support agents can answer the phone?',
    a: 'Intercom lists Fin Voice at $1.99 per voice outcome (fin.ai, read 6 December 2026). Zendesk voice AI agents need Zendesk voice and add telephony, connection-time and recording charges. Salesforce sells Agentforce Voice, where a voice action uses 30 Flex Credits. Gorgias docs list email, chat, SMS and social channels for its AI Agent, and Gorgias sells voice as a help desk add-on. FactoryJet builds custom AI voice agents for call centers as well as small offices, for calls that must read and write your own systems.',
  },
  {
    q: 'Which customer service AI tools can route Spanish emails to automated workflows while English emails go to humans?',
    a: 'Gorgias, Zendesk and Intercom can each do this with built-in settings, per their documentation. Gorgias detects up to 54 languages and a rule can keep its AI Agent off the tickets you choose. Zendesk triggers can test the requester\'s language. Intercom detects language on email, and a workflow can hand those emails to Fin. A custom agent makes sense when the Spanish workflow needs write actions and approval rules across several systems. Our AI customer support agents page covers this case.',
  },
  // Data and switching
  {
    q: 'How hard is it to switch from Zendesk to Intercom, or the other way?',
    a: 'Ticket history can usually be moved with migration tools. The work is everything around it: help articles, macros, views, routing rules, reports and the AI procedures all need rebuilding, and the team needs retraining. Fin can run on top of Zendesk and several other help desks, which lets you test it without moving. Test the AI on your current help desk first, then decide whether a full move is worth it.',
  },
  {
    q: 'Are AI support agents safe with customer data?',
    a: 'Read each vendor data processing agreement for three things: where the data is stored, whether it trains models used by other customers, and how long logs are kept. Ask how the agent confirms who a customer is before it shares order details. With a custom build, the agent can be deployed in your own cloud account, with access limited to the fields each step needs.',
  },
  // Building one
  {
    q: 'How much does it cost to build a custom AI customer service agent?',
    a: 'As a market reference, development firm ProductCrafters puts initial development of a customer service AI agent at $10,000 to $50,000, and at $25,000 to $50,000 for agents that handle refunds, access order data and escalate complex issues (page modified 20 May 2026, read 11 October 2026). Those are market figures and no FactoryJet price. FactoryJet quotes the build, and any support you choose, as fixed prices in writing after a short scoping call.',
  },
  {
    q: 'How does FactoryJet price a custom support agent, and what does it cost to run?',
    a: 'We do not publish a price list, and nothing on this page is a FactoryJet price. What an agent costs to run depends on the systems, the channels and the volume in your scope, so we quote it for your case. FactoryJet quotes the build, and any support you choose, as fixed prices in writing after a short scoping call, so you see both numbers before you commit. After launch we can keep managing the servers, the AI, the APIs and the maintenance, so your team does not have to.',
  },
  {
    q: 'How long does a custom support agent take to build?',
    a: 'Longer than switching on a rented one. As a guide, a pilot on one narrow workflow usually takes two to four weeks, and a production agent with permissions, logging and monitoring usually takes six to twelve weeks. The vendors in this guide say their agents can be set up in minutes or under an hour, though writing procedures and connecting systems takes longer. Build only when the rented route cannot do the job.',
  },
  {
    q: 'What\'s the best way to get an AI agent answering our support emails and tickets?',
    a: 'Start with the agent that belongs to your help desk and run it in shadow mode. The agent drafts replies on real, live tickets, and a person reviews each draft before anything is sent. You switch on automatic sending one ticket type at a time, only after drafts have been approved without edits often enough. The same test works for a rented agent and a custom one, and it shows you the handoff rate before a customer ever sees a reply.',
  },
  {
    q: 'Who owns a custom-built support agent, and our data if we leave a vendor?',
    a: 'With FactoryJet you own the custom agent: the code, prompts and test sets are yours from the start. With a rented agent it depends on the contract. Ask who owns the conversation history, and whether the procedures, rules and tone settings you write inside the vendor tool can be exported, and in which format. None of the four pricing pages we read answers this, so get it in writing. Ownership matters most when you expect to change help desk or add channels later.',
  },
  {
    q: 'Can we see a custom agent working before we sign?',
    a: 'Yes. FactoryJet can show working software on your own data before a contract. For a support agent that means a sample of your real tickets and policies, so you can read the answers and see which conversations it hands to a person. The rented agents offer trials too. Intercom and Zendesk each list a 14-day free trial, and Gorgias offers a free trial.',
  },
];
export const post: BlogPost = {
  id: '757',
  slug: 'intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026',
  title: 'Intercom Fin vs Zendesk AI vs a Custom AI Agent: What Each Can and Cannot Do (2027)',
  excerpt:
    'Intercom Fin, Zendesk AI agents, Salesforce Agentforce and Gorgias AI Agent compared with a custom-built support agent: the help desk each runs on, the channels it answers, the systems it can act on, what each vendor bills for, a worked example at list prices, and when renting or building is the right call. Vendor pages read 11 October 2026; Intercom, Zendesk and Salesforce prices re-read 6 December 2026.',
  category: 'Emerging Tech',
  author: 'Bhavesh Barot',
  date: 'Oct 11, 2026',
  dateModified: 'Dec 6, 2026',
  readTime: '27 min read',
  imageUrl: '/images/blog/intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026/hero.webp',
  imageAlt:
    'A woman in a navy sweater and a man in a gray shirt stand at a wooden table looking down at five blank cards in a row, four gray and one orange, as she touches the orange card.',
  meta: {
    title: 'Intercom Fin vs Zendesk AI vs Custom Agent 2027 | FactoryJet',
    description:
      'Intercom Fin vs Zendesk AI agents vs a custom AI agent: list prices re-read 6 Dec 2026, a feature comparison, sources, testing, and when to rent or build.',
  },
  quickAnswer:
    'Intercom Fin sits on top of the help desk you have at $0.99 per outcome, with a $49 monthly minimum on another help desk. Zendesk AI agents come inside Zendesk plans, then cost $2.00 per extra resolution, or $1.50 committed. Rent when your tickets are common and your systems have an API. Build when the work leaves the help desk.',
  keyTakeaways: [
    'Rent when your tickets are common ones and the systems behind them have a modern API. Build when the work crosses systems the vendor builders cannot reach, needs approval rules across systems, or happens outside the help desk.',
    'Intercom Fin lists at $0.99 per outcome and runs on Intercom, Zendesk, Salesforce Service Cloud, HubSpot Service Hub and Freshdesk. On another help desk a $49 monthly minimum applies, which includes 50 outcomes (fin.ai, read 6 December 2026).',
    'Zendesk AI agents are in every Suite and Support plan. Extra automated resolutions list at $2.00 pay-as-you-go, or $1.50 on a committed volume (zendesk.com, read 6 December 2026). Since 18 May 2026 Zendesk sorts results into three tiers, and only verified resolutions draw on the allowance.',
    'Salesforce Agentforce lists at $500 per 100,000 Flex Credits, with 20 credits per standard action, or $2 per conversation (read 6 December 2026). It builds its actions from flows, Apex and APIs you already have in Salesforce.',
    'Gorgias AI Agent lists at $0.85 to $1.00 per automated interaction and is set up per connected Shopify store. Its order actions need the Basic plan or higher.',
    'The four billing units are four different things. At list prices, 10 agents and 2,000 AI conversations a month come to $2,100 to $4,950 a month across the five vendors, if every conversation is billed. Read what each vendor counts before you compare.',
    'Fini AI bills $0.89 per resolved ticket on its Growth plan, falling to $0.49 on Enterprise, with no per-seat fees, and runs on Zendesk, Intercom, HubSpot, Salesforce, Gorgias, Front, Freshdesk and other help desks (usefini.com, read 21 November 2026).',
    'You can keep a rented agent and have only the missing piece built. All four accept custom actions or API connectors.',
    'No figure on this page is a FactoryJet price. FactoryJet quotes the build, and any support you choose, as fixed prices in writing after a short scoping call.',
  ],
  faqs,
  content: (
    <article>
      {/* Answer-first block */}
      <div className="bg-white border-2 border-[#E5DFD7] rounded-xl p-6 sm:p-8 mb-10">
        <p className="font-fj-mono text-xs font-bold uppercase tracking-wider text-[#B23E13] mb-3">
          The short answer
        </p>
        <table className={visualQa.profileFacts} tabIndex={0}><tbody><tr><th scope="row"><strong>Rent a support agent</strong></th><td> when your tickets sit in one help desk and the answers live in your help
          center plus systems with a modern API. Intercom Fin, Zendesk AI agents, Salesforce Agentforce and Gorgias AI
          Agent all do that job. </td></tr><tr><th scope="row"><strong>Have an agent built</strong></th><td> when the work crosses systems their builders
          cannot reach, or happens outside the help desk.
        </td></tr></tbody></table>
      </div>

      <div className="bg-[#FAF8F5] border-l-4 border-[#B23E13] p-5 rounded-r-lg mb-10">
        <p className="text-sm text-[#1F2937] leading-relaxed mb-0">
          <strong>We build custom agents, so weigh this page with that in mind.</strong> Every statement about Intercom,
          Zendesk, Salesforce and Gorgias comes from that company&apos;s own pricing, product or help page, opened and
          read on 11 October 2026 and linked where it appears. We re-read every pricing page on 21 October 2026, and
          re-read the Intercom, Fin, Zendesk and Salesforce pricing pages again on 6 December 2026, so their prices
          here are the 6 December figures. The Gorgias prices are the 21 October figures. The dollar figures are those vendors&apos; published list
          prices, plus one market range for a build from a named firm. None of them is a FactoryJet price. Vendors
          change prices and plan names often, so check the linked page before you budget. Nobody paid to be listed.
          Fini AI was added on 21 November 2026 after Fini linked to this guide from its own site, and its entry was
          read from Fini&apos;s own pricing page that day under the same rules as the others.
        </p>
      </div>

      <p>
        Four vendors sell a ready-made AI support agent that US buyers search for by name: Intercom (Fin), Zendesk (AI
        agents), Salesforce (Agentforce) and Gorgias (AI Agent). On 11 October 2026 we opened 21 pages on those four
        companies&apos; own sites, a mix of pricing pages, product pages and help articles. This guide sets what we read
        next to a fifth option, an agent built for you.
      </p>
      <p>
        Several of the comparison pages we read line these products up by price per ticket. On its own that misleads,
        because the four bill in four different units and a custom build is priced as a project. So this guide compares
        them first on what each can do: the help desk it runs on, the channels it answers, the systems it can act on, and
        what it needs from you. Then it runs one worked example at list prices, with every assumption stated, so you can
        redo the sum with your own numbers.
      </p>
      <p>
        The general choice between building and buying, with builders such as n8n, Make and Copilot Studio, is in our{' '}
        <a href="/blog/ai-agent-build-vs-buy-2026">build versus buy guide for AI agents</a>. We do not repeat it here.
      </p>
      <p>
        We are FactoryJet, an AI services company that designs, builds, implements and supports custom AI agents and the
        integrations behind them. FactoryJet was founded in 2014 by Bhavesh Barot and has served more than 500
        businesses. A custom build is what we sell, so this page also says plainly where a rented agent is the better
        choice.
      </p>

      <h2 id="at-a-glance">Fin, Zendesk AI, Agentforce, Gorgias and a custom agent at a glance</h2>
      <p>
        Start with the column on the right. The best first choice is usually the agent that belongs to the place your
        tickets already live.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 text-left border border-gray-700">Option</th>
              <th className="p-3 text-left border border-gray-700">Runs on</th>
              <th className="p-3 text-left border border-gray-700">Bills by (list price)</th>
              <th className="p-3 text-left border border-gray-700">Best starting point</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.finPricing} target="_blank" rel="noopener noreferrer">Intercom Fin</a>
              </td>
              <td className="p-3 border border-gray-200">
                Intercom, or the help desk you have: Zendesk, Salesforce Service Cloud, HubSpot Service Hub, Freshdesk,
                or any other over an API
              </td>
              <td className="p-3 border border-gray-200">
                $0.99 per outcome. On another help desk, a $49 monthly minimum that includes 50 outcomes
              </td>
              <td className="p-3 border border-gray-200">You want to keep your help desk and add an agent on top</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.zendeskPricing} target="_blank" rel="noopener noreferrer">Zendesk AI agents</a>
              </td>
              <td className="p-3 border border-gray-200">Zendesk Suite and Support plans</td>
              <td className="p-3 border border-gray-200">
                Automated resolutions: an allowance in the plan, then $2.00 pay-as-you-go, or $1.50 on a committed volume
              </td>
              <td className="p-3 border border-gray-200">Your team already works in Zendesk</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.agentforcePricing} target="_blank" rel="noopener noreferrer">Salesforce Agentforce</a>
              </td>
              <td className="p-3 border border-gray-200">The Salesforce Platform</td>
              <td className="p-3 border border-gray-200">
                $500 per 100,000 Flex Credits at 20 credits per standard action, or $2 per conversation
              </td>
              <td className="p-3 border border-gray-200">
                Your cases, flows and customer records already live in Salesforce
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.gorgiasPricing} target="_blank" rel="noopener noreferrer">Gorgias AI Agent</a>
              </td>
              <td className="p-3 border border-gray-200">
                The Gorgias help desk, with one AI Agent per connected Shopify store
              </td>
              <td className="p-3 border border-gray-200">$0.85 to $1.00 per automated interaction, by plan</td>
              <td className="p-3 border border-gray-200">A Shopify brand whose tickets are about orders</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.finiHome} target="_blank" rel="noopener noreferrer">Fini AI</a>
              </td>
              <td className="p-3 border border-gray-200">
                The help desk you have: Zendesk, Intercom, HubSpot, Salesforce, Gorgias, LiveChat, Front, Freshdesk,
                Slack or a custom one
              </td>
              <td className="p-3 border border-gray-200">
                $0.89, $0.69 or $0.49 per resolved ticket on Growth, Scale and Enterprise. No per-seat fees
              </td>
              <td className="p-3 border border-gray-200">You want to keep your help desk and pay only for resolved tickets</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">A custom-built agent</td>
              <td className="p-3 border border-gray-200">
                Inside your help desk through its API, or in a channel of your own
              </td>
              <td className="p-3 border border-gray-200">
                A project price. FactoryJet quotes the build, and any support you choose, as fixed prices in writing
              </td>
              <td className="p-3 border border-gray-200">
                The work crosses systems the rented builders cannot reach, or happens outside the help desk
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="pricing-units">What each vendor charges, and what counts as a billable result</h2>
      <p>
        Read the unit before the price. An outcome, an automated resolution, an action and an automated interaction are
        four different things, and each vendor writes its own definition.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 text-left border border-gray-700">Vendor</th>
              <th className="p-3 text-left border border-gray-700">Unit and list price</th>
              <th className="p-3 text-left border border-gray-700">What you also pay the vendor</th>
              <th className="p-3 text-left border border-gray-700">Counted when</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.intercomPricing} target="_blank" rel="noopener noreferrer">Intercom Fin</a>
              </td>
              <td className="p-3 border border-gray-200">Outcome, $0.99</td>
              <td className="p-3 border border-gray-200">
                Intercom seats at $29, $85 or $132 per seat per month paid annually ($99 or $139 monthly for Advanced
                and Expert; new customers pay $19 for Essential). Or no seats and a $49 monthly minimum, including 50
                outcomes, on another help desk
              </td>
              <td className="p-3 border border-gray-200">
                The customer confirms the answer helped or leaves without asking for more, or Fin completes a Procedure
                you set to end in a handoff. At most one per conversation
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.zendeskPricing} target="_blank" rel="noopener noreferrer">Zendesk AI agents</a>
              </td>
              <td className="p-3 border border-gray-200">
                Automated resolution. 5, 5 and 10 per agent per month are included on Support Team, Suite Team and Suite
                Professional, then $2.00 pay-as-you-go, or $1.50 each on a committed volume (read 6 December 2026)
              </td>
              <td className="p-3 border border-gray-200">
                Agent seats at $19, $55 or $115 per agent per month, paid yearly
              </td>
              <td className="p-3 border border-gray-200">
                The customer asks for nothing more and a model check at the end of the conversation confirms the request
                was resolved
              </td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.agentforcePricing} target="_blank" rel="noopener noreferrer">Salesforce Agentforce</a>
              </td>
              <td className="p-3 border border-gray-200">
                Action: $500 per 100,000 Flex Credits, at 20 credits per standard action and 30 per voice action. Or
                conversation: $2 each
              </td>
              <td className="p-3 border border-gray-200">
                Salesforce licenses.{' '}
                <a href={SRC.servicePricing} target="_blank" rel="noopener noreferrer">Service Cloud editions</a> list at
                $25 to $550 per user per month
              </td>
              <td className="p-3 border border-gray-200">
                Each action the agent runs draws credits. Salesforce says its examples leave out Data 360 credits and
                other consumption services
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.gorgiasPricing} target="_blank" rel="noopener noreferrer">Gorgias AI Agent</a>
              </td>
              <td className="p-3 border border-gray-200">
                Automated interaction: $1.00 on Starter, $0.90 on Basic and Pro, $0.85 on Advanced
              </td>
              <td className="p-3 border border-gray-200">
                A help desk plan by ticket volume: $10 a month for 50 tickets, up to $750 a month for 5,000 when billed
                annually ($900 monthly)
              </td>
              <td className="p-3 border border-gray-200">
                Gorgias says you pay only when the AI Agent resolves a conversation
              </td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">
                <a href={SRC.finiPricing} target="_blank" rel="noopener noreferrer">Fini AI</a>
              </td>
              <td className="p-3 border border-gray-200">
                Resolved ticket: $0.89 on Growth (up to 3,000 tickets a month), $0.69 on Scale (up to 10,000), $0.49 on
                Enterprise. Voice is billed per answered call, from $0.89
              </td>
              <td className="p-3 border border-gray-200">
                No seats from Fini. Your help desk plan stays with your help desk vendor
              </td>
              <td className="p-3 border border-gray-200">
                Fini solves the issue end to end with no human handover. Escalations, greetings, spam and abandoned
                sessions are not billed, and a conversation reopened within 72 hours is not billed twice
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Four details in those definitions change what a bill looks like.</p>
      <ul className="list-disc pl-6 space-y-3 mb-6">
        <li>
          <strong>Fin bills an assumed resolution.</strong>{' '}
          <a href={SRC.finOutcomes} target="_blank" rel="noopener noreferrer">Intercom&apos;s outcomes article</a>{' '}
          counts a resolution when the customer confirms the answer helped, and also when the customer leaves without
          asking for more. A handoff counts too if you wrote it into a Procedure. Intercom says it does not bill when a
          customer asks for a human or a Procedure fails, and that it deducts the charge if the customer comes back to
          the same conversation for more help.
        </li>
        <li>
          <strong>Zendesk changed how it counts on 18 May 2026.</strong> Its help center now describes{' '}
          <a href={SRC.zendeskTiers} target="_blank" rel="noopener noreferrer">three resolution tiers</a>. An assisted
          escalation (the agent helped, a person finished) and a contained resolution (the customer asked for nothing
          more, but the model check did not confirm the fix) do not count against your allowance. A verified
          resolution, which passed the check, does. Accounts on{' '}
          <a href={SRC.zendeskPriorPlatform} target="_blank" rel="noopener noreferrer">the earlier platform</a> stay
          there until they move, so ask Zendesk which one yours is on.
        </li>
        <li>
          <strong>Agentforce meters work done.</strong> Each action draws Flex Credits, and the worked examples on the
          Salesforce pricing page price one standard action at $0.10. We found nothing on that page that ties the
          charge to a resolved conversation. The $2 per conversation option is the alternative for customer-facing
          agents.
        </li>
        <li>
          <strong>Gorgias gates actions by plan.</strong> Its plan comparison table shows Actions and brand voice
          controls on Basic, Pro and Advanced, and a dash under Starter.
        </li>
      </ul>

      <h3 id="headline-rates">The headline resolution rates are not measured the same way</h3>
      <p>
        Each vendor leads with a number. Intercom says{' '}
        <a href={SRC.finZendesk} target="_blank" rel="noopener noreferrer">Fin resolves 76 percent of customer queries
        on average</a>. Zendesk&apos;s pricing page says its AI agents resolve up to 80 percent of even the most
        complex service issues. Gorgias shows{' '}
        <a href={SRC.gorgiasAgent} target="_blank" rel="noopener noreferrer">48 to 53 percent of conversations
        automated</a> across five industries. One is an average, one is a ceiling and one is a set of industry figures,
        and each vendor counts a resolution its own way.
      </p>
      <p>
        The Gorgias page is the most useful of the three, because it breaks the number down by type of conversation.
        For fashion and apparel brands over the last 90 days it shows 82 percent of product questions closed by the AI
        Agent, and 31 percent of billing and account conversations. Questions answered from content close at a high
        rate. Conversations that need a billing or account system close at a much lower one. That gap is where
        connectors, custom actions and custom builds earn their place.
      </p>

      <h3 id="custom-build-price">What a custom build costs to commission</h3>
      <p>
        A custom agent is priced as a project. As a market reference, development firm{' '}
        <a href={SRC.productCrafters} target="_blank" rel="noopener noreferrer">ProductCrafters</a> puts initial
        development of a customer service AI agent at $10,000 to $50,000, and at $25,000 to $50,000 for agents that
        handle refunds, access order data and escalate complex issues (page modified 20 May 2026). That is a market
        range from a named firm and no FactoryJet price. FactoryJet quotes the build, and any support you choose, as fixed prices in writing after a short scoping call, and we can keep managing the servers, the AI, the APIs and the
        maintenance so your team does not have to.
      </p>

      <h2 id="worked-example">A worked example: 10 agents and 2,000 AI conversations a month, at list prices</h2>
      <p>
        Here is one support team priced six ways. It has 10 human agents, and 2,000 conversations a month are handled by
        the AI. Prices are the list prices on each vendor&apos;s pricing page, with annual billing where it is offered:
        Intercom, Zendesk and Salesforce re-read on 6 December 2026, Gorgias read on 21 October 2026 and Fini on 21
        November 2026. The sum assumes every one of those 2,000 conversations is billable, so it is the
        ceiling for each vendor.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
                <th className="p-3 text-left border border-gray-700">Setup</th>
                <th className="p-3 text-left border border-gray-700">Arithmetic</th>
                <th className="p-3 text-left border border-gray-700">Monthly total</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Gorgias Pro, on a Shopify store</td>
              <td className="p-3 border border-gray-200">$300 help desk, plus 2,000 interactions &times; $0.90 = $1,800</td>
              <td className="p-3 border border-gray-200">$2,100, before any ticket overage ($36 per 100 tickets on Pro)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Intercom Advanced with Fin</td>
              <td className="p-3 border border-gray-200">10 seats &times; $85 = $850, plus 2,000 outcomes &times; $0.99 = $1,980</td>
              <td className="p-3 border border-gray-200">$2,830</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Fin for Zendesk on Suite Professional</td>
              <td className="p-3 border border-gray-200">10 Zendesk seats &times; $115 = $1,150, plus 2,000 Fin outcomes &times; $0.99 = $1,980</td>
              <td className="p-3 border border-gray-200">$3,130</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Fini AI Growth on Zendesk Suite Professional</td>
              <td className="p-3 border border-gray-200">10 Zendesk seats &times; $115 = $1,150, plus 2,000 resolutions &times; $0.89 = $1,780</td>
              <td className="p-3 border border-gray-200">$2,930, if no plan minimum applies (see below)</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Agentforce, conversation pricing</td>
              <td className="p-3 border border-gray-200">2,000 conversations &times; $2 = $4,000</td>
              <td className="p-3 border border-gray-200">$4,000, plus the Salesforce licenses underneath</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Zendesk Suite Professional with its AI agents</td>
              <td className="p-3 border border-gray-200">10 seats &times; $115 = $1,150, plus (2,000 &minus; 100 included) &times; $2.00 = $3,800</td>
              <td className="p-3 border border-gray-200">$4,950</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>The spread runs from $2,100 to $4,950 a month for the same 2,000 conversations. Three things move it.</p>
      <ul className="list-disc pl-6 space-y-3 mb-6">
        <li>
          <strong>What each vendor counts.</strong> Fin bills outcomes, Zendesk verified resolutions and Gorgias
          resolved interactions, so their real bills fall in line with how many conversations close. Agentforce
          conversation pricing bills each conversation.
        </li>
        <li>
          <strong>Committed volume.</strong> Zendesk lists committed resolutions at $1.50, against $2.00
          pay-as-you-go (read 6 December 2026). At $1.50 the 1,900 extra resolutions come to $2,850, and the Zendesk
          row falls from $4,950 to $4,000 a month.
        </li>
        <li>
          <strong>Seats you already pay for.</strong> A team already on Zendesk pays the $1,150 in seats whichever
          agent it adds. The question there is $3,800 for Zendesk&apos;s own agent against $1,980 for Fin, on the same
          tickets.
        </li>
        <li>
          <strong>Ask Fini about a plan minimum.</strong> Fini&apos;s visible pricing page, read 21 November 2026, shows
          Growth at $0.89 per resolved ticket and says each plan covers the platform, implementation and a monthly
          allowance. The structured data in the same page lists Growth at $3,600 a month ($3,000 billed yearly) with
          2,000 resolved tickets included. If that plan fee applies, the Fini row is $4,750 with the Zendesk seats.
          The $0.49 rate is the Enterprise tier, not this volume.
        </li>
      </ul>
      <p>
        Every one of these bills grows with volume. A custom agent is priced as a project instead: a market range of
        $10,000 to $50,000 to build a customer service agent, per ProductCrafters (see above), and a fixed quote in
        writing from FactoryJet after scoping.
      </p>

      <h2 id="channels-systems">Fin vs Zendesk AI feature comparison: channels and the systems each can act on</h2>
      <p>
        All four rented agents can now take actions, and none of them is limited to quoting help articles. So the old
        split between a chatbot and an agent no longer separates them from a custom build. Two narrower questions do:
        whether the vendor&apos;s builder can reach the system, and whether it can express your rule.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 text-left border border-gray-700">Option</th>
              <th className="p-3 text-left border border-gray-700">Channels it answers on</th>
              <th className="p-3 text-left border border-gray-700">How it acts on your other systems</th>
              <th className="p-3 text-left border border-gray-700">What it needs from you</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Intercom Fin</td>
              <td className="p-3 border border-gray-200">
                Chat, email, WhatsApp, SMS, Instagram, Facebook Messenger, Slack and Discord, plus phone through Fin
                Voice
              </td>
              <td className="p-3 border border-gray-200">
                Data Connectors over MCP or a REST API. Its{' '}
                <a href={SRC.finIntegrations} target="_blank" rel="noopener noreferrer">integrations page</a> listed 60
                connectors on 11 October 2026: 45 APIs and MCP, 6 help desks and 9 channels
              </td>
              <td className="p-3 border border-gray-200">
                Help center content, someone to write Procedures in plain language, and an API or MCP server for each
                system Fin should act on
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Zendesk AI agents</td>
              <td className="p-3 border border-gray-200">
                Messaging (web, in-app chat and social), email, and voice if you have Zendesk voice
              </td>
              <td className="p-3 border border-gray-200">
                Custom actions and API integrations set up in a{' '}
                <a href={SRC.zendeskIntegration} target="_blank" rel="noopener noreferrer">no-code builder</a>. Request
                bodies are JSON only
              </td>
              <td className="p-3 border border-gray-200">
                A Zendesk Suite or Support plan, a Client Admin to build integrations, and a clear written description
                of each API
              </td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Salesforce Agentforce</td>
              <td className="p-3 border border-gray-200">
                Your website, WhatsApp, Messenger and the CRM itself, plus phone through Agentforce Voice
              </td>
              <td className="p-3 border border-gray-200">
                Actions made from your{' '}
                <a href={SRC.agentforceHow} target="_blank" rel="noopener noreferrer">existing flows, prompt templates,
                Apex code and APIs</a>, with MuleSoft for outside systems
              </td>
              <td className="p-3 border border-gray-200">
                Salesforce licenses, plus an admin or developer who knows flows and Apex
              </td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Gorgias AI Agent</td>
              <td className="p-3 border border-gray-200">
                Email, chat, SMS, Instagram DMs, Facebook Messenger and WhatsApp
              </td>
              <td className="p-3 border border-gray-200">
                A library of more than 130 actions centered on Shopify orders, plus custom actions to any API or app.
                Actions need the Basic plan or higher
              </td>
              <td className="p-3 border border-gray-200">
                A Shopify store, written policies, and a support lead to set up skills
              </td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">A custom-built agent</td>
              <td className="p-3 border border-gray-200">
                The channels you choose: your help desk, your site, email, WhatsApp or the phone
              </td>
              <td className="p-3 border border-gray-200">
                Through whatever each system exposes: an API, a database, a file drop, EDI messages or an inbox
              </td>
              <td className="p-3 border border-gray-200">
                Ticket history or an export, written policies, access to each system, and a named owner on your side
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <figure className="my-8">
        <img
          src="/images/blog/intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026/systems.webp"
          alt="A gray-haired man in a gray work shirt stands between white stock room shelves holding a plain cardboard box under one arm and reading a clipboard, with an orange crate on a low shelf."
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-xl border border-gray-200"
        />
        <figcaption className="text-xs text-gray-500 mt-2">
          Most support answers end in a system of record: the order, the stock count, the return. The agent is only as
          useful as its reach into that system.
        </figcaption>
      </figure>

      <h2 id="intercom-fin">Intercom Fin: an agent you can add to the help desk you already have</h2>
      <p>
        Fin is the AI agent made by Intercom. It runs inside the Intercom help desk, and Intercom also sells it on its
        own for teams on another help desk. Its integrations page lists Zendesk, Salesforce Service Cloud, HubSpot
        Service Hub and Freshdesk, plus{' '}
        <a href={SRC.finHelpdesk} target="_blank" rel="noopener noreferrer">any other help desk over an API</a>. On
        Zendesk, <a href={SRC.finZendesk} target="_blank" rel="noopener noreferrer">Intercom says</a> Fin connects
        through the API, updates tickets and custom fields, and hands off to your agents inside Zendesk.
      </p>
      <h3 id="fin-on-top">Does Fin replace our helpdesk ticketing or sit on top of it?</h3>
      <p>
        It sits on top if you want it to. The Intercom help desk (shared inbox, tickets, help center and reports) is
        one product and the Intercom Fin AI agent is another. On a help desk you keep, the{' '}
        <a href={SRC.finPricing} target="_blank" rel="noopener noreferrer">Fin pricing page</a> lists $0.99 per
        outcome, a $49 monthly minimum that includes 50 outcomes, no seat costs and no setup or integration fees (read
        6 December 2026). Your tickets stay where they are, and you keep paying your help desk for seats.
      </p>
      <p>
        For multi-step work Fin uses{' '}
        <a href={SRC.finProcedures} target="_blank" rel="noopener noreferrer">Procedures</a>. Your support team writes
        the steps in plain language, adds if/else rules, uses code where a rule must be exact, and connects systems
        such as Stripe or Shopify through Data Connectors. Intercom says Procedures need &quot;no engineering or custom
        builds&quot;. Its ecommerce example has Fin checking an order, confirming the change and issuing a refund.
      </p>
      <table className={visualQa.profileFacts} tabIndex={0} aria-labelledby="intercom-fin"><tbody><tr><th scope="row"><strong>Where it fits.</strong></th><td> You want to keep your help desk, your help center content is in good shape, and
        the systems Fin must act on have an API or an MCP server (a standard way for AI tools to call other software).
      </td></tr><tr><th scope="row"><strong>Where it stops.</strong></th><td> Every connector goes through an API or MCP. The Fin integrations FAQ says,
        &quot;If your tool has an API, you can connect it to Fin.&quot; A system with no API needs one built in front of
        it first. On a help desk other than Intercom, a $49 monthly minimum applies, which includes 50 outcomes.
      </td></tr></tbody></table>
      <p>
        Confirm phone pricing in writing. On 11 October 2026 the Intercom pricing page listed Fin Voice at $1.99 per
        voice outcome. On 21 October that figure was gone, and Fin Voice was offered to select customers through the
        sales team. On 6 December 2026 the{' '}
        <a href={SRC.finPricing} target="_blank" rel="noopener noreferrer">Fin pricing page</a> listed $1.99 per
        voice outcome again. The price has changed twice in two months.
      </p>

      <h2 id="zendesk-ai-agents">Zendesk AI agents: included in the plan, billed on verified resolutions</h2>
      <p>
        Zendesk says AI agents are included in every Suite and Support plan. They{' '}
        <a href={SRC.zendeskAgentic} target="_blank" rel="noopener noreferrer">answer on messaging, email and voice</a>.
        You describe a policy in plain language, Zendesk generates a procedure from it, and the agent follows that
        procedure while it reasons through the conversation. The pricing page lists support for more than 80 languages.
      </p>
      <p>
        To act on other systems, a Zendesk AI agent calls custom actions and API integrations. The help article on the
        no-code integration builder lists six ways to sign in to an API (API key, bearer token, basic auth, OAuth 2.0,
        AWS signature and a custom option) and says request bodies support JSON only so far. The same article says new
        integrations should now be created as custom actions, and that access is limited to Client Admins.
      </p>
      <p>
        Voice needs Zendesk voice.{' '}
        <a href={SRC.zendeskVoice} target="_blank" rel="noopener noreferrer">Zendesk says</a> voice AI agent calls carry
        telephony charges, a charge for the time the agent is on the call and a recording charge, and can also use
        automated resolutions.
      </p>
      <table className={visualQa.profileFacts} tabIndex={0} aria-labelledby="zendesk-ai-agents"><tbody><tr><th scope="row"><strong>Where it fits.</strong></th><td> Your team already works in Zendesk. The agent is in the plan, the allowance is
        in the plan, and there is one vendor to deal with.
      </td></tr><tr><th scope="row"><strong>Where it stops.</strong></th><td> Seats are priced per human agent, and the systems the agent can reach are the
        ones with a JSON API. For teams on another platform, Zendesk now sells Forethought AI agents, which its pricing
        page describes as working whether you use Zendesk or another service provider.
      </td></tr></tbody></table>

      <figure className="my-8">
        <img
          src="/images/blog/intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026/rented.webp"
          alt="A woman with curly dark hair in a green cardigan sits at a white desk wearing black headphones and writing in a paper notebook, with an orange mug and a green plant beside her."
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-xl border border-gray-200"
        />
        <figcaption className="text-xs text-gray-500 mt-2">
          With a rented agent, your support lead writes the procedures. Clear written policies are what every one of
          these products runs on.
        </figcaption>
      </figure>

      <h2 id="agentforce">Salesforce Agentforce: actions built from what already lives in Salesforce</h2>
      <p>
        Agentforce is the agent layer of the Salesforce Platform.{' '}
        <a href={SRC.agentforceHow} target="_blank" rel="noopener noreferrer">Salesforce says</a> you can turn your
        existing workflows, prompt templates, Apex code and APIs into agent actions, with MuleSoft, Slack and Data 360
        available as tools. It offers ready-made agents for service, sales, marketing and commerce, and says agents
        connect to your website, WhatsApp, Messenger and the CRM itself.{' '}
        <a href={SRC.agentforceVoice} target="_blank" rel="noopener noreferrer">Agentforce Voice</a> covers phone calls.
      </p>
      <p>
        There are three ways to pay. Flex Credits cost $500 per 100,000, at 20 credits per standard action.
        Conversations cost $2 each for customer-facing agents. Per-user licenses cover staff-facing use, with add-ons
        at $150 per user per month and Agentforce Max editions from $550 (read 6 December 2026). The Salesforce licenses underneath are
        separate. Service Cloud editions listed at $25 to $550 per user per month when we read the page.
      </p>
      <p>
        The edition names differ between two Salesforce pages. The Service Cloud pricing page lists Starter Suite, Pro
        Suite, Core, Advanced and Max. The Agentforce FAQ says Foundations, the $0 way to try it with credits for the
        first 1,000 Agentforce for Service conversations, is an add-on for &quot;Enterprise Edition and higher&quot;.
        Ask your account executive which editions qualify today.
      </p>
      <table className={visualQa.profileFacts} tabIndex={0} aria-labelledby="agentforce"><tbody><tr><th scope="row"><strong>Where it fits.</strong></th><td> Your cases, customer records and automations already live in Salesforce, and you
        have an admin or developer who knows flows.
      </td></tr><tr><th scope="row"><strong>Where it stops.</strong></th><td> Outside Salesforce. The agent reaches other systems through APIs and MuleSoft,
        which is integration work whichever tool does it. The pricing page also notes that its worked examples leave
        out Data 360 credits and other consumption services.
      </td></tr></tbody></table>

      <h2 id="gorgias">Gorgias AI Agent: built around a Shopify store</h2>
      <p>
        Gorgias is a help desk made for ecommerce. Its pricing page says the help desk is &quot;never priced per
        agent&quot;. Plans go by ticket volume, from 50 tickets a month to 5,000.
      </p>
      <p>
        The AI Agent is tied to the store.{' '}
        <a href={SRC.gorgiasDocs} target="_blank" rel="noopener noreferrer">Gorgias docs</a> say, &quot;You get a
        dedicated AI Agent for each Shopify store you connect.&quot; It answers on email, chat, SMS, Instagram DMs,
        Facebook Messenger and WhatsApp, in more than 80 languages. It plays two roles: support agent after the
        purchase and shopping assistant before it.
      </p>
      <p>
        Its actions are about orders. The{' '}
        <a href={SRC.gorgiasAgent} target="_blank" rel="noopener noreferrer">product page</a> shows refund, cancel,
        edit or replace an order, update an address, start a return, apply a discount, and pause or skip a
        subscription, from a library of more than 130 actions, plus custom actions to any API or app. Gorgias says a
        support team can set it up with no engineers and be live in under an hour.
      </p>
      <p>
        Plan gating matters here. Actions and brand voice controls start on Basic. The help desk connects to Shopify and
        WooCommerce on every plan, to BigCommerce from Basic and to Magento from Pro.
      </p>
      <table className={visualQa.profileFacts} tabIndex={0} aria-labelledby="gorgias"><tbody><tr><th scope="row"><strong>Where it fits.</strong></th><td> A Shopify brand whose tickets are about orders, with a support lead and no
        developer.
      </td></tr><tr><th scope="row"><strong>Where it stops.</strong></th><td> When orders, stock or customer prices live outside Shopify, for example in an
        ERP that serves wholesale accounts. Ask Gorgias what the AI Agent can act on in that case before you plan
        around it.
      </td></tr></tbody></table>

      <h3 id="shopify-stores">On Shopify: Gorgias, Fin on Gorgias, or a custom agent</h3>
      <p>
        Gorgias says it powers customer conversations for 40 percent of Shopify brands, and its pricing table lists
        Shopify and Shopify Plus, WooCommerce and BigCommerce (read 21 October 2026). Each plan&apos;s AI Agent bundle
        includes a set number of automated interactions a month: 30 on Starter and Basic, 190 on Pro and 530 on
        Advanced. On Pro billed annually that is $300 for the help desk plus $171 for the AI Agent, or 190 interactions
        at $0.90. If you already use Gorgias, its AI Agent is the shortest path, because it already sees the order.
      </p>
      <p>
        Fin is the second option on the same help desk.{' '}
        <a href={SRC.finPricing} target="_blank" rel="noopener noreferrer">fin.ai lists Gorgias</a> among the help
        desks Fin works with, alongside Salesforce, HubSpot, Freshworks, Dixa, Front, Zoho and Sprinklr. A store can
        keep Gorgias and trial Fin at $0.99 per outcome, with a $49 monthly minimum that includes 50 outcomes. Run both on the same tickets
        before paying for two.
      </p>
      <p>
        A custom agent on the Shopify Admin API fits stores with unusual return or warranty rules, subscriptions, B2B
        accounts, or several stores and a warehouse system behind them. It reads orders and tracking, starts approved
        returns and writes only the fields your team approves. It can work inside Gorgias through its API, so the team
        keeps its inbox. See <a href="/services/ecommerce-ai-agents">ecommerce AI agents</a>.
      </p>

      <h2 id="fini-ai">Fini AI: billed per resolved ticket, on the help desk you have</h2>
      <p>
        Fini AI sells a support agent that runs on top of an existing help desk. Its{' '}
        <a href={SRC.finiPricing} target="_blank" rel="noopener noreferrer">pricing page</a> lists Zendesk, Intercom,
        HubSpot, Salesforce, Gorgias, LiveChat, Front, Freshdesk and Slack, plus custom help desks, and four channels:
        chat, email, a website widget and voice. Fini charges no per-seat fees and says your human team is never
        billed.
      </p>
      <p>
        The unit is a resolution, which Fini defines as an issue solved end to end with no human handover. Growth
        lists at $0.89 per resolved ticket for up to 3,000 tickets a month, Scale at $0.69 for up to 10,000, and
        Enterprise at $0.49. Escalations to your team, greetings, spam and abandoned sessions are not billed, and a
        conversation reopened within 72 hours is billed once. Voice is priced per answered call: $0.89 for the first
        10,000 a month, $0.59 up to 50,000 and $0.35 above that. Enterprise customers can run a 90-day free pilot on
        live traffic, with targets agreed in writing before the plan begins.
      </p>
      <table className={visualQa.profileFacts} tabIndex={0} aria-labelledby="fini-ai"><tbody><tr><th scope="row"><strong>Where it fits.</strong></th><td> You want to keep your help desk, add an agent across chat, email and voice, and
        pay only for tickets the agent closes without a person.
      </td></tr><tr><th scope="row"><strong>Where it stops.</strong></th><td> Ask whether a monthly plan fee applies. The visible page shows per-resolution
        rates, while its structured data lists Growth at $3,600 a month with 2,000 resolved tickets included. Fini
        also publishes a 90 percent resolution rate at 99 percent accuracy. We found no description of how accuracy is
        measured, so we do not use those figures here.
      </td></tr></tbody></table>

      <h2 id="custom-build">A custom-built agent: for work that leaves the help desk</h2>
      <p>
        A custom agent is software written for your process. It can sit inside Zendesk, Gorgias or Intercom through
        their APIs, so your team keeps its inbox, or it can run in a channel of your own. FactoryJet designs, builds,
        implements and supports agents like this, and the client owns what we build.
      </p>
      <p>
        It starts from the other end. A rented agent starts with the vendor&apos;s builder and reaches out to your
        systems. A custom agent starts with your systems and rules: the ERP that holds customer prices, the approval a
        refund needs, the warehouse feed that says where the parcel is.
      </p>
      <p>
        It is the slower route. Intercom and Gorgias both say setup takes under an hour, and Zendesk says minutes. As a
        guide, a custom pilot on one narrow workflow usually takes two to four weeks, and a production agent with
        permissions, logging and monitoring six to twelve weeks. So build only when one of the five conditions further
        down holds.
      </p>

      <figure className="my-8">
        <img
          src="/images/blog/intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026/custom-build.webp"
          alt="A woman with a black ponytail in a white shirt draws empty boxes joined by lines on a whiteboard while a bearded man in an olive sweater watches, holding an orange folder."
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-xl border border-gray-200"
        />
        <figcaption className="text-xs text-gray-500 mt-2">
          A custom build starts with a map of the systems one ticket touches, before anyone picks a tool.
        </figcaption>
      </figure>

      <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg my-8">
        <h3 className="text-lg font-bold mb-3">Not sure whether to rent or build?</h3>
        <p className="mb-4">
          Bring your three most common ticket types and the systems a person opens to resolve each one. In a 30-minute
          call with founder Bhavesh Barot we will tell you whether Fin, Zendesk AI, Agentforce or Gorgias can do it as
          sold, or whether a piece needs building. FactoryJet quotes a fixed price in writing after that call, and we
          can show working software on your own data before a contract.
        </p>
        <a
          href="https://calendly.com/bhavesh-factoryjet/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#B23E13] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#9A3510] transition-colors"
        >
          Talk to the Founder
        </a>
      </div>

      <h2 id="when-to-rent">When a rented agent is the right call</h2>
      <p>Rent if most of these five describe you.</p>
      <ol className="list-decimal pl-6 space-y-3 mb-6">
        <li>
          <strong>Your tickets are common ones.</strong> Order status, returns, product questions, password resets and
          plan questions. These are the types the vendors built for, and the Gorgias figures above show where they close
          best.
        </li>
        <li>
          <strong>Your team already lives in that vendor&apos;s product.</strong> A Zendesk team has an allowance of
          automated resolutions in its plan. A Salesforce team can reuse the flows it already built.
        </li>
        <li>
          <strong>The systems the agent must touch have a modern API or a listed connector.</strong> Fin listed 60
          connectors on the day we read its page, and Gorgias a library of more than 130 actions.
        </li>
        <li>
          <strong>Nobody on your side wants to own software.</strong> The vendor runs the models and the hosting, and
          ships the updates.
        </li>
        <li>
          <strong>You need to be live this month.</strong> Every vendor here offers a way to try it first: a 14-day
          trial at Intercom and at Zendesk, a free trial at Gorgias, and Salesforce Foundations with credits for the
          first 1,000 Agentforce for Service conversations.
        </li>
      </ol>
      <p>
        If that is you, rent. If an off-the-shelf agent will do the job, we will tell you so.
      </p>

      <figure className="my-8">
        <img
          src="/images/blog/intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026/customer.webp"
          alt="A red-haired man in a cream sweater sits on a gray sofa looking down at a black phone in his hands, with an open cardboard box of tissue paper on the table and an orange cushion beside him."
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-xl border border-gray-200"
        />
        <figcaption className="text-xs text-gray-500 mt-2">
          What the customer notices is whether the return gets started in this conversation.
        </figcaption>
      </figure>

      <h2 id="when-to-build">When a custom build is the right call</h2>
      <p>Build when at least one of these five is true. Each one names something the vendor pages told us.</p>
      <ol className="list-decimal pl-6 space-y-3 mb-6">
        <li>
          <strong>A system the agent needs has no API that a vendor builder can call.</strong> The Zendesk builder sends
          JSON request bodies only, and Fin connects to tools that have an API or an MCP server. An older ERP that
          trades EDI files, a SQL database on your own server or a supplier portal with no API needs code in between.
        </li>
        <li>
          <strong>The rule crosses systems and needs approval.</strong> Take a refund above your limit. It has to wait
          for a manager to approve it, then post a credit note in the accounting system, then update the order and the
          ticket. A rented agent can do the pieces its connectors reach. When the chain runs through systems they
          do not reach, or the approval lives in a tool outside the help desk, holding it together with a record of who
          approved what is custom work.
        </li>
        <li>
          <strong>The work is not a support conversation.</strong> Quote requests, purchase and sales orders and daily
          bookkeeping arrive by email and end in an ERP. FactoryJet has worked on Odoo, NetSuite, SAP Business One,
          ERPNext and custom ERPs on jobs like these. See{' '}
          <a href="/services/erp-ai-agents">AI agents for ERP systems</a>.
        </li>
        <li>
          <strong>You want to own the agent.</strong> With a rented agent, your procedures and settings live inside the
          vendor&apos;s product. With a build, the client owns what we build, which matters if you expect to change help
          desk or add channels later.
        </li>
        <li>
          <strong>You already rent one, and the same ticket types keep reaching your team.</strong> Pull the handover
          report. If two or three types make up most of it, and each needs a system from point 1 or a rule from point 2,
          that is the piece to build.
        </li>
      </ol>

      <h2 id="middle-route">The middle route: keep the rented agent and have the missing piece built</h2>
      <p>
        Renting and building are not exclusive. Every vendor in this guide lets its agent call something you supply.
      </p>
      <table className={visualQa.profileFacts} tabIndex={0}><tbody>
        <tr><th scope="row"><strong>Fin</strong></th><td> accepts a custom REST API Data Connector or a custom MCP server.
        </td></tr>
        <tr><th scope="row"><strong>Zendesk AI agents</strong></th><td> call custom actions and API integrations.
        </td></tr>
        <tr><th scope="row"><strong>Agentforce</strong></th><td> turns your APIs into agent actions.
        </td></tr>
        <tr><th scope="row"><strong>Gorgias AI Agent</strong></th><td> lets you build a custom action to any API or app.
        </td></tr>
      </tbody></table>
      <p>
        So the build can be small. One API in front of the ERP that answers three questions (where is this order, can
        this item be returned, what price does this customer pay) and performs one action can be enough to start. The
        rented agent keeps the conversation and the reporting. For a team that already pays for Fin or Zendesk,
        this is usually a smaller project than a full custom agent.
      </p>
      <p>
        FactoryJet builds these connecting pieces. EDI integration, punchout catalogs, Xero, HubSpot and WhatsApp
        integrations are among them, along with{' '}
        <a href="/services/ai-integration-services">AI integration work</a> on systems the vendors do not list.
      </p>

      <h2 id="alternatives">Zendesk, Intercom and Gorgias alternatives: when you can keep your help desk and change the agent</h2>
      <p>
        The table below takes four common reasons for looking at an alternative. Two of them do not need a new help
        desk. Intercom sells Fin to run on Zendesk, Salesforce, HubSpot and Freshdesk, and its page
        for Zendesk says you can deploy it &quot;without adding per-agent costs or upgrading to a higher platform
        tier&quot;. Zendesk sells Forethought AI agents for other platforms. The agent and the help desk can now be
        bought separately.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 text-left border border-gray-700">If you are looking because</th>
              <th className="p-3 text-left border border-gray-700">Look at</th>
              <th className="p-3 text-left border border-gray-700">Do you have to migrate?</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">The AI agent closes too little</td>
              <td className="p-3 border border-gray-200">
                A second agent on the same help desk: Fin on Zendesk, Salesforce, HubSpot or Freshdesk, or Forethought
                from Zendesk
              </td>
              <td className="p-3 border border-gray-200">No</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">One action is missing</td>
              <td className="p-3 border border-gray-200">
                A custom action or API built for the agent you have (the middle route above)
              </td>
              <td className="p-3 border border-gray-200">No</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Per-agent seat pricing does not suit you</td>
              <td className="p-3 border border-gray-200">
                Gorgias, if you sell on Shopify: priced by ticket volume, with up to 500 user seats from the Basic plan
              </td>
              <td className="p-3 border border-gray-200">Yes</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">
                Support should sit next to your CRM
              </td>
              <td className="p-3 border border-gray-200">Salesforce Service Cloud with Agentforce</td>
              <td className="p-3 border border-gray-200">Yes</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="zendesk-vs-intercom">Zendesk vs Intercom</h3>
      <p>
        Both sell a help desk by the seat and an AI agent billed on results. Zendesk seats list at $19, $55 and $115 per
        agent per month paid yearly, and Intercom seats at $29, $85 and $132 per seat per month paid annually (both
        read 6 December 2026). Zendesk includes an allowance of automated resolutions in the plan and bills $2.00
        pay-as-you-go beyond it, or $1.50 on a committed volume. Intercom bills $0.99 per outcome from the first one. In
        the worked example above, Intercom Advanced with Fin came to $2,830 a month and Zendesk Suite Professional to
        $4,950. The two count a result differently, as the section on billing units
        shows, so the unit prices do not settle the choice. Run both on the same tickets.
      </p>

      <h3 id="showing-sources">How do Zendesk AI agents compare with Intercom Fin when showing customers sources?</h3>
      <p>
        Both show customers where an answer came from, in different places. In Zendesk, the setting{' '}
        <a href={SRC.zendeskSources} target="_blank" rel="noopener noreferrer">Display sources for generative replies</a>{' '}
        is on by default. Sources appear at the end of the reply, and customers click Sources to see links to the
        articles used. CSV files are not listed, even when the agent used them. Intercom says{' '}
        <a href={SRC.finInlineSources} target="_blank" rel="noopener noreferrer">Fin puts source links inside the
        answer</a>, so customers can check where the information comes from without scrolling. Fin snippets, which
        you write for Fin, are not public. In the trial, open a reply on every channel you use and look at what the
        customer sees.
      </p>
      <p>The table puts the four questions buyers ask most about the two agents side by side.</p>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }} className="my-6">
        <table className="w-full border-collapse text-sm" style={{ display: 'table', minWidth: '560px' }}>
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="p-3 text-left border border-gray-700">Question</th>
              <th className="p-3 text-left border border-gray-700">Intercom Fin</th>
              <th className="p-3 text-left border border-gray-700">Zendesk AI agents</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Replace the help desk or sit on top?</td>
              <td className="p-3 border border-gray-200">Either. Runs on Intercom or on Zendesk, Salesforce, Freshdesk and others</td>
              <td className="p-3 border border-gray-200">Inside Zendesk plans. Forethought AI agents for other platforms</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">List price (read 6 December 2026)</td>
              <td className="p-3 border border-gray-200">$0.99 per outcome; $49 monthly minimum with 50 outcomes on another help desk</td>
              <td className="p-3 border border-gray-200">5 to 10 resolutions per agent a month included, then $2.00 each, or $1.50 committed</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Shows customers its sources?</td>
              <td className="p-3 border border-gray-200">Yes, as links inside the answer</td>
              <td className="p-3 border border-gray-200">Yes, under Sources at the end of the reply, on by default</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Test before customers see it?</td>
              <td className="p-3 border border-gray-200">14-day trial; draft Releases proved on live traffic and rolled out gradually</td>
              <td className="p-3 border border-gray-200">14-day trial of Suite Professional, with trial access to AI features</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="gorgias-vs-zendesk">Gorgias vs Zendesk</h3>
      <p>
        Gorgias prices by ticket volume and Zendesk by agent seat. The Gorgias AI Agent is set up per Shopify store and
        its action library is about orders. Zendesk AI agents are not tied to one store platform, reach other systems
        through custom actions, and include voice AI agents. Gorgias describes its help desk as &quot;designed
        specifically for ecommerce and Shopify&quot;. Zendesk describes plans for support teams of any kind, from
        teams that have outgrown a shared inbox to complex contact centers.
      </p>

      <h2 id="decision-table">Decision table: find your situation, read the pick</h2>
      <p>
        Most teams match more than one row. The help desk you keep usually decides the vendor. The actions your tickets
        need decide whether you also build.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-800 text-white">
                <th className="p-3 text-left border border-gray-700">If this is you</th>
                <th className="p-3 text-left border border-gray-700">Pick</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">You want an agent live this month, and most answers are in your help articles</td>
              <td className="p-3 border border-gray-200">Rent the agent that belongs to your help desk: Fin, Zendesk AI agents or Gorgias AI Agent</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">You run Zendesk and like it</td>
              <td className="p-3 border border-gray-200">Zendesk AI agents first, with Fin for Zendesk trialled on the same tickets</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">You run Intercom, or want an agent on Salesforce, HubSpot, Freshdesk, Front or Gorgias</td>
              <td className="p-3 border border-gray-200">Intercom Fin</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Your service team lives in Salesforce Service Cloud</td>
              <td className="p-3 border border-gray-200">Agentforce</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">You sell on Shopify and most tickets are about orders</td>
              <td className="p-3 border border-gray-200">Gorgias AI Agent, or a custom agent on the Shopify Admin API when return rules are unusual</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">One action is missing from the agent you rent</td>
              <td className="p-3 border border-gray-200">Keep the agent and have that one action built (the middle route above)</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">Tickets need actions in an ERP, a warehouse system or several stores at once</td>
              <td className="p-3 border border-gray-200">A custom agent connected to those systems, working inside your help desk</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border border-gray-200 font-semibold">Your AI-handled volume is high and growing</td>
              <td className="p-3 border border-gray-200">Get a fixed build quote and set it against two years of the vendor bill at your volume, plus what the build costs to host and support</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border border-gray-200 font-semibold">You need the prompts, logs and code in your own cloud account</td>
              <td className="p-3 border border-gray-200">A custom agent</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="how-to-choose">How to choose in one afternoon</h2>
      <p>You can settle most of this with a ticket export and a spreadsheet.</p>
      <ol className={visualQa.decisionFlow} data-visual-diagram="">
        <li>Export the last 90 days of tickets and sort them by type.</li>
        <li>Take the five biggest types. Next to each, write the systems a person opens to resolve it.</li>
        <li>Mark each system one of three ways: listed connector, has an API, or neither.</li>
        <li>Start a trial of the agent that belongs to your help desk, using the trial routes listed above.</li>
        <li>Run the same 20 real tickets through it, including a few it should refuse.</li>
        <li>
          Whatever sits in the &quot;neither&quot; column, or fails step 5, is the list to bring to a builder.
        </li>
      </ol>
      <h3 id="test-third-party-agent">Can I test a third-party AI agent on Intercom or Zendesk before switching off the native AI?</h3>
      <p>
        Yes, and you should. Intercom says Fin for Zendesk can be set up by brand, customer tier or support queue, and
        its <a href={SRC.finTesting} target="_blank" rel="noopener noreferrer">testing page</a> describes drafting a
        change in a Release, proving it on live traffic and rolling it out gradually. Zendesk&apos;s pricing page lists
        support for third-party chatbots on its messaging platform, with a Switchboard API for handing a conversation
        from a bot to a person. Fini lists Intercom among the help desks it runs on. Start the new agent on one brand
        or queue, keep the native AI on the rest, and confirm with both vendors that no conversation reaches two
        agents.
      </p>
      <p>
        Our <a href="/blog/ai-agent-build-vs-buy-2026">build versus buy guide</a> lists the four failure cases worth
        adding to that test. For how a support agent connects to a help desk under the hood, read the{' '}
        <a href="/blog/ai-customer-support-agent-architecture-guide">support agent architecture guide</a>. For store-side
        tools beyond support, see{' '}
        <a href="/blog/best-ai-agents-for-ecommerce-2026">the best AI agents for ecommerce</a>.
      </p>

      <h2 id="vendor-questions">Seven questions to send every vendor before you sign</h2>
      <p>
        None of the five pricing pages we read on 21 October 2026 answers these. The answers sit in contracts and data
        processing agreements, which is why you ask before signing and keep the replies in writing.
      </p>
      <ol className="list-decimal pl-6 space-y-2 mb-6">
        <li>Can we export every conversation the AI handled, with the AI reply and the result you billed for, in a file we can open?</li>
        <li>Who owns the procedures, rules and tone settings we write in your tool, and can we export them?</li>
        <li>Is our conversation data used to train models that other customers use? Where does the contract say so?</li>
        <li>Which region stores our data, and can we choose it?</li>
        <li>If we move help desks, does the AI agent come with us or stay behind?</li>
        <li>How do we audit why the agent gave a particular answer or took an action?</li>
        <li>What does an outcome or resolution mean in the contract, word for word, and how do we dispute one?</li>
      </ol>
      <p>
        Questions 1 and 7 set your bill. Questions 2 and 5 set how hard it is to leave. With a custom build, the code,
        prompts and test sets are yours from the start, so the same questions become a checklist for the builder.
      </p>

      <h2 id="how-factoryjet-works">How FactoryJet works on a custom support agent</h2>
      <p>
        We design, build, implement and support the agent, and you own what we build. To scope one we ask for three
        things: read access to your help desk or an export of your last 90 days of tickets, your written return, refund
        and shipping policies, and a list of the systems the agent would need to check.
      </p>
      <p>
        We can show working software on your own data before a contract. FactoryJet quotes the build, and any support you choose, as fixed prices in writing after a short scoping call. After launch we can keep managing the servers, the
        AI, the APIs and the maintenance, so your team does not have to.
      </p>
      <p>
        To see the work, read about our{' '}
        <a href="/services/ai-customer-support-agents">AI customer service agent development</a>,{' '}
        <a href="/services/shopify-ai-agents">Shopify AI agents</a> and{' '}
        <a href="/services/ai-agent-development">AI agent development</a>. For phone work, see{' '}
        <a href="/services/ai-receptionist">our AI receptionist and phone answering service</a>. For the full build
        process step by step, read{' '}
        <a href="/blog/how-to-build-an-ai-agent-2026">how to build an AI agent</a>.
      </p>

      <h2 id="sources">Sources</h2>
      <p className="text-sm text-gray-600">
        All pages opened and read on 11 October 2026. The five pricing pages (Intercom, Fin, Zendesk, Agentforce,
        Gorgias), Service Cloud pricing and ProductCrafters were re-read on 21 October 2026. The Intercom, Fin,
        Zendesk and Agentforce pricing pages were re-read on 6 December 2026, and their prices here are the 6 December
        figures. On 6 December we also read Intercom&apos;s and Zendesk&apos;s help articles on answer sources, the
        Fin testing page, and hugo.ai with Crisp&apos;s pricing page. Vendors change prices and plan names often, so check the source before you
        budget.
      </p>
      <ul className="list-disc pl-6 space-y-1 text-sm mb-8">
        <li>
          Intercom: <a href={SRC.intercomPricing} target="_blank" rel="noopener noreferrer">Intercom pricing</a>,{' '}
          <a href={SRC.finPricing} target="_blank" rel="noopener noreferrer">Fin AI Agent pricing</a>,{' '}
          <a href={SRC.finOutcomes} target="_blank" rel="noopener noreferrer">Fin AI Agent outcomes (help article)</a>,{' '}
          <a href={SRC.finIntegrations} target="_blank" rel="noopener noreferrer">Fin integrations</a>,{' '}
          <a href={SRC.finZendesk} target="_blank" rel="noopener noreferrer">Fin for Zendesk</a>,{' '}
          <a href={SRC.finHelpdesk} target="_blank" rel="noopener noreferrer">Fin for any helpdesk</a> and{' '}
          <a href={SRC.finProcedures} target="_blank" rel="noopener noreferrer">Fin Procedures</a>
        </li>
        <li>
          Zendesk: <a href={SRC.zendeskPricing} target="_blank" rel="noopener noreferrer">Zendesk pricing (US page)</a>,{' '}
          <a href={SRC.zendeskAgents} target="_blank" rel="noopener noreferrer">AI agents for service</a>,{' '}
          <a href={SRC.zendeskTiers} target="_blank" rel="noopener noreferrer">About automated resolution tiers</a>,{' '}
          <a href={SRC.zendeskPriorPlatform} target="_blank" rel="noopener noreferrer">About the automated resolutions platform (prior to resolution tiers)</a>,{' '}
          <a href={SRC.zendeskAgentic} target="_blank" rel="noopener noreferrer">About AI agents with agentic AI</a>,{' '}
          <a href={SRC.zendeskIntegration} target="_blank" rel="noopener noreferrer">About the integration builder for AI agents</a> and{' '}
          <a href={SRC.zendeskVoice} target="_blank" rel="noopener noreferrer">About voice AI agents</a>
        </li>
        <li>
          Salesforce: <a href={SRC.agentforcePricing} target="_blank" rel="noopener noreferrer">Agentforce pricing</a>,{' '}
          <a href={SRC.agentforceHow} target="_blank" rel="noopener noreferrer">How Agentforce works</a>,{' '}
          <a href={SRC.agentforceVoice} target="_blank" rel="noopener noreferrer">Agentforce Voice</a> and{' '}
          <a href={SRC.servicePricing} target="_blank" rel="noopener noreferrer">Service Cloud pricing</a>
        </li>
        <li>
          Gorgias: <a href={SRC.gorgiasPricing} target="_blank" rel="noopener noreferrer">Gorgias pricing</a>,{' '}
          <a href={SRC.gorgiasAgent} target="_blank" rel="noopener noreferrer">AI Agent product page</a> and{' '}
          <a href={SRC.gorgiasDocs} target="_blank" rel="noopener noreferrer">AI Agent explained (docs)</a>
        </li>
        <li>
          <a href={SRC.productCrafters} target="_blank" rel="noopener noreferrer">ProductCrafters, AI Agent Development Cost (modified 20 May 2026)</a>, for the market range on building a customer service agent
        </li>
        <li>
          Our own measurement: US monthly search volumes for the named comparisons, DataForSEO, 11 October 2026
        </li>
      </ul>

      <div className="bg-[#FAF8F5] border-2 border-[#E5DFD7] p-6 sm:p-8 rounded-xl my-10 shadow-sm">
        <p className="font-fj-mono text-xs font-bold uppercase tracking-wider text-[#B23E13] mb-2">
          Support agent scoping call for US businesses
        </p>
        <h3 className="text-xl sm:text-2xl font-bold text-[#1F2937] mb-3">
          Find out what your rented agent cannot reach, and what it would take to fix
        </h3>
        <p className="text-[#4B5563] text-base leading-relaxed mb-6">
          Tell us your help desk, your top ticket types and the systems behind them. We will tell you straight whether
          Fin, Zendesk AI, Agentforce or Gorgias covers it, whether one custom action closes the gap, or whether it
          needs a custom agent. FactoryJet quotes a fixed price in writing after a short scoping call.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://calendly.com/bhavesh-factoryjet/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#B23E13] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#9A3510] transition-colors shadow-sm"
          >
            Talk to the Founder
          </a>
          <a
            href="/services/ai-customer-support-agents"
            className="inline-flex items-center gap-2 bg-white text-[#1F2937] border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            See AI customer support agents
          </a>
        </div>
      </div>
    </article>
  ),
};
