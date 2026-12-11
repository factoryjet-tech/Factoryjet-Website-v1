import ComparisonPage, { comparisonMetadata, type ComparisonData } from '@/components/v2/ComparisonPage';

const comparison = {
  "datePublished": "2026-12-02",
  "firm": "LeewayHertz",
  "path": "/comparisons/factoryjet-vs-leewayhertz",
  "title": "FactoryJet vs LeewayHertz: AI Agent Scope",
  "description": "Compare LeewayHertz’s published AI work with FactoryJet’s legal-monitoring agent evidence. Review workflow scope, client ownership and support.",
  "headline": "FactoryJet vs LeewayHertz: match the workflow",
  "buyer": "For US operations buyers comparing a custom agent supplier with a broader AI consultancy.",
  "service": "AI Agent Development",
  "decision": "A machinery assistant and a legal alert are different jobs.",
  "answer": "Consider LeewayHertz when its published machinery-troubleshooting or other AI application work matches your project. Consider FactoryJet for a defined monitoring workflow where the Washington Law Group reference is relevant and people review the alerts. That legal project does not establish manufacturing experience, complete crash coverage or an uptime commitment.",
  "rows": [
    {
      "topic": "Published service scope",
      "factoryjet": "A delivered legal-monitoring workflow for Washington Law Group; see its limits below.",
      "competitor": "AI agents, generative AI development and data engineering.",
      "source": "https://www.leewayhertz.com/services/"
    },
    {
      "topic": "Platforms and scope",
      "factoryjet": "Published crash reports are monitored for alerts that the law firm reviews. No model or hosting stack is claimed for that reference.",
      "competitor": "Not published for the cited application. Ask for the model, data store and hosting stack proposed for your workflow.",
      "source": "https://www.leewayhertz.com/"
    },
    {
      "topic": "Engagement model",
      "factoryjet": "Each phase is scoped and priced before work starts.",
      "competitor": "Dedicated development teams, team extension and project-based engagements; scope and acceptance criteria are agreed in the proposal.",
      "source": "https://www.leewayhertz.com/"
    },
    {
      "topic": "Published prices",
      "factoryjet": "No standard price stated here. The agreed scope is priced per phase.",
      "competitor": "No numeric project price was found in the reviewed pages.",
      "source": "https://www.leewayhertz.com/services/"
    },
    {
      "topic": "Project evidence",
      "factoryjet": "Washington Law Group: delivered accident-report monitoring; the firm reviews alerts. No coverage or uptime claim.",
      "competitor": "Machinery-troubleshooting application and wine-recommendation application.",
      "source": "https://www.leewayhertz.com/case-studies/"
    },
    {
      "topic": "Code and accounts",
      "factoryjet": "You own the code and repository (the project’s code store). AI and hosting can run in your accounts at cost.",
      "competitor": "Complete code, account and handover terms were not established from the reviewed pages."
    },
    {
      "topic": "Defects and later support",
      "factoryjet": "Defect cover is agreed before work starts and included in the build price. Later support is optional, with each change quoted and no monthly minimum.",
      "competitor": "Support and maintenance are described in its generative AI services. Defect-cover duration and commercial terms were not established from the reviewed pages.",
      "source": "https://www.leewayhertz.com/services/"
    }
  ],
  "competitorFit": [
    "LeewayHertz publishes a machinery-troubleshooting application in its case-study library. Consider it when the project involves finding equipment instructions or safety policies for a manufacturing team. Ask for a demonstration that uses the kind of documents your operators consult, with a defined rule for handing an uncertain answer to a person.",
    "Its site also lists AI agent development and data engineering. If your project includes preparing data before an agent can use it, ask LeewayHertz to separate that work in its proposal. A published service description is a reason to investigate fit, rather than proof of the results your system will deliver."
  ],
  "factoryjetFit": [
    "LeewayHertz’s machinery example is a closer published reference for equipment troubleshooting than FactoryJet’s legal-monitoring project. FactoryJet’s approved AI reference is Washington Law Group’s delivered accident-detection monitoring workflow. It monitors published crash reports, and the firm reviews the alerts. That is a relevant starting point for a bounded monitoring brief with a human review step."
  ],
  "questions": [
    "Which published project matches our workflow, and which parts of that reference are relevant?",
    "How will the agent find the right source document and show it to the reviewer?",
    "When must the agent stop and ask a person rather than answer or act?",
    "What data preparation is included before the first demonstration can be accepted?",
    "Will our team own the repository and model-provider accounts, including access after handover?",
    "Which failed examples will be tested before release, and who handles later defects?"
  ],
  "faqs": [
    {
      "question": "Which LeewayHertz engagement model should we ask about?",
      "answer": "Its homepage describes dedicated development teams, team extension and project-based work. Ask which model the proposed team will use and who owns project management. For a defined delivery, compare its agreed milestones and acceptance criteria with the scope of a FactoryJet phase.",
      "category": "decision"
    },
    {
      "question": "Does FactoryJet have the same machinery-troubleshooting reference?",
      "answer": "No. LeewayHertz publishes a machinery-troubleshooting application that uses equipment information and safety policies. FactoryJet’s Washington Law Group reference monitors published crash reports for alerts the firm reviews. A legal-monitoring workflow does not establish manufacturing deployment or equipment-troubleshooting capability.",
      "category": "decision"
    }
  ],
  "sources": [
    {
      "label": "LeewayHertz services",
      "url": "https://www.leewayhertz.com/services/"
    },
    {
      "label": "LeewayHertz published work",
      "url": "https://www.leewayhertz.com/case-studies/"
    },
    {
      "label": "LeewayHertz overview",
      "url": "https://www.leewayhertz.com/"
    },
    {
      "label": "FactoryJet ownership, phases and support",
      "url": "https://factoryjet.com/how-we-work"
    }
  ],
  "links": [
    {
      "label": "AI agent development",
      "url": "https://factoryjet.com/services/ai-agent-development"
    },
    {
      "label": "Compare AI agent suppliers",
      "url": "https://factoryjet.com/blog/best-ai-agent-development-companies-2026"
    },
    {
      "label": "How FactoryJet works",
      "url": "https://factoryjet.com/how-we-work"
    }
  ]
} satisfies ComparisonData;

export const metadata = comparisonMetadata(comparison);

export default function Page() {
  return <ComparisonPage data={comparison} />;
}
