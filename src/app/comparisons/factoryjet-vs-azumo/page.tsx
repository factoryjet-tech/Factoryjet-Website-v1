import ComparisonPage, { comparisonMetadata, type ComparisonData } from '@/components/v2/ComparisonPage';

const comparison = {
  "datePublished": "2026-12-02",
  "firm": "Azumo",
  "path": "/comparisons/factoryjet-vs-azumo",
  "title": "FactoryJet vs Azumo: AI Agent Delivery Scope",
  "description": "Compare Azumo’s Delivery Unit pricing and team models with FactoryJet’s scoped phases and legal-monitoring agent evidence. Check client ownership.",
  "headline": "FactoryJet vs Azumo: compare the unit of work",
  "buyer": "For US operations buyers comparing a custom agent supplier with a broader AI consultancy.",
  "service": "AI Agent Development",
  "decision": "A Delivery Unit needs the same acceptance test as a phase.",
  "answer": "Consider Azumo when you want its published staff-augmentation or dedicated-team model, or a proposal organized into Delivery Units. Consider FactoryJet when a separately scoped phase and the Washington Law Group monitoring reference fit your job. Compare the acceptance tests and client ownership terms before treating a unit price as a project total.",
  "rows": [
    {
      "topic": "Published service scope",
      "factoryjet": "A delivered legal-monitoring workflow for Washington Law Group; see its limits below.",
      "competitor": "AI development, custom software, data engineering and staff augmentation.",
      "source": "https://azumo.com/solutions"
    },
    {
      "topic": "Platforms and scope",
      "factoryjet": "Published crash reports are monitored for alerts that the law firm reviews. No model or hosting stack is claimed for that reference.",
      "competitor": "AWS, Azure and Google Cloud hosting, plus the Next.js web framework, are listed on its site.",
      "source": "https://azumo.com/"
    },
    {
      "topic": "Engagement model",
      "factoryjet": "Each phase is scoped and priced before work starts.",
      "competitor": "Dedicated teams, staff augmentation and full project builds; Delivery Unit scoping.",
      "source": "https://azumo.com/"
    },
    {
      "topic": "Published prices",
      "factoryjet": "No standard price stated here. The agreed scope is priced per phase.",
      "competitor": "Azumo publishes $899 Starter, $699 Growth and $499 Platform per Delivery Unit. A unit is a defined, testable feature or sub-feature. Checked 1 December 2026; these are Azumo’s unit prices, not a project total or FactoryJet pricing.",
      "source": "https://azumo.com/get-pricing"
    },
    {
      "topic": "Project evidence",
      "factoryjet": "Washington Law Group: delivered accident-report monitoring; the firm reviews alerts. No coverage or uptime claim.",
      "competitor": "Publishes a client portfolio with case-study links; the scope of an equivalent monitoring project was not verified for this comparison.",
      "source": "https://azumo.com/portfolio"
    },
    {
      "topic": "Code and accounts",
      "factoryjet": "You own the code and repository (the project’s code store). AI and hosting can run in your accounts at cost.",
      "competitor": "Complete code, account and handover terms were not established from the reviewed pages."
    },
    {
      "topic": "Defects and later support",
      "factoryjet": "Defect cover is agreed before work starts and included in the build price. Later support is optional, with each change quoted and no monthly minimum.",
      "competitor": "Development and maintenance are described. Defect-cover duration and commercial support terms were not established from the reviewed pages.",
      "source": "https://azumo.com/"
    }
  ],
  "competitorFit": [
    "Azumo offers dedicated teams, staff augmentation and full project builds. Consider it when you need engineers to work within a team you already manage, or want to evaluate those engagement models alongside a supplier-managed build. Ask who will define and accept the work in the model you choose.",
    "Its pricing page defines a Delivery Unit as a testable piece of working software. That can help structure a proposal if each unit has a clear boundary. Ask how your workflow is split into units and how dependencies are priced before comparing its proposal with FactoryJet’s separately scoped phases."
  ],
  "factoryjetFit": [
    "Azumo’s price per Delivery Unit does not tell you how many units your agent requires. FactoryJet’s approved AI reference is Washington Law Group’s delivered accident-detection monitoring workflow. It monitors published crash reports, and the firm reviews the alerts. That is a relevant starting point for a bounded monitoring brief with a human review step."
  ],
  "questions": [
    "How many Delivery Units or phases does our workflow need, with which acceptance tests?",
    "Which integrations and testing tasks sit outside the quoted unit or phase?",
    "Who manages the backlog if we choose staff augmentation rather than a full build?",
    "What must a reviewer approve before the agent acts on the output?",
    "Will the repository and model-provider accounts belong to us from the start?",
    "How are provider usage, defect cover and optional later support stated in the proposal?"
  ],
  "faqs": [
    {
      "question": "Do Azumo’s Delivery Unit prices equal a whole agent-project price?",
      "answer": "Azumo publishes $899 Starter, $699 Growth and $499 Platform per Delivery Unit. A unit is a defined, testable feature or sub-feature. Checked 1 December 2026; these are Azumo’s unit prices, not a project total or FactoryJet pricing. FactoryJet prices each agreed phase. Define the input sources and permitted actions before comparing proposals, and list provider usage separately. This page gives no FactoryJet price range, staffing-savings estimate or running-cost promise.",
      "category": "decision"
    },
    {
      "question": "Can Azumo supply engineers to a team we manage?",
      "answer": "Azumo publishes staff augmentation and dedicated-team offers alongside full project builds. If you already manage a development team, ask who sets its backlog and accepts each engineer’s work. Compare that responsibility with a separately scoped FactoryJet phase before comparing the totals.",
      "category": "decision"
    },
    {
      "question": "What can FactoryJet demonstrate in this comparison with Azumo?",
      "answer": "FactoryJet delivered Washington Law Group’s accident-detection monitoring workflow. It monitors published crash reports, and the firm reviews its alerts. The reference is legal monitoring. It does not establish a manufacturing deployment, complete crash coverage, uptime or a lead or revenue outcome.",
      "category": "decision"
    }
  ],
  "sources": [
    {
      "label": "Azumo services",
      "url": "https://azumo.com/solutions"
    },
    {
      "label": "Azumo published work",
      "url": "https://azumo.com/portfolio"
    },
    {
      "label": "Azumo overview",
      "url": "https://azumo.com/"
    },
    {
      "label": "FactoryJet ownership, phases and support",
      "url": "https://factoryjet.com/how-we-work"
    },
    {
      "label": "Azumo Delivery Unit prices",
      "url": "https://azumo.com/get-pricing"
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
