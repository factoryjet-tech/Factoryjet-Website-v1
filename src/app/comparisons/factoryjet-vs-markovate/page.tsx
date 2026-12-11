import ComparisonPage, { comparisonMetadata, type ComparisonData } from '@/components/v2/ComparisonPage';

const comparison = {
  "datePublished": "2026-12-02",
  "firm": "Markovate",
  "path": "/comparisons/factoryjet-vs-markovate",
  "title": "FactoryJet vs Markovate: AI Workflow Fit",
  "description": "Compare Markovate’s published drawing and document AI work with FactoryJet’s legal-monitoring workflow. Check evidence, ownership and scoped delivery.",
  "headline": "FactoryJet vs Markovate: drawings and report alerts",
  "buyer": "For US operations buyers comparing a custom agent supplier with a broader AI consultancy.",
  "service": "AI Agent Development",
  "decision": "Choose a reference that uses your kind of input.",
  "answer": "Consider Markovate when the brief centers on engineering drawings or insurance documents, which its work library describes. Consider FactoryJet when the job resembles Washington Law Group’s published-report monitoring workflow and its reviewed alerts. FactoryJet’s legal example provides no evidence of drawing interpretation, manufacturing deployment or revenue outcomes.",
  "rows": [
    {
      "topic": "Published service scope",
      "factoryjet": "A delivered legal-monitoring workflow for Washington Law Group; see its limits below.",
      "competitor": "AI development and integration, with drawing-analysis and industry AI offers.",
      "source": "https://markovate.com/services/"
    },
    {
      "topic": "Platforms and scope",
      "factoryjet": "Published crash reports are monitored for alerts that the law firm reviews. No model or hosting stack is claimed for that reference.",
      "competitor": "No model or hosting stack was established for the cited drawing-analysis project.",
      "source": "https://markovate.com/"
    },
    {
      "topic": "Engagement model",
      "factoryjet": "Each phase is scoped and priced before work starts.",
      "competitor": "No engagement model was established from the reviewed pages.",
      "source": "https://markovate.com/"
    },
    {
      "topic": "Published prices",
      "factoryjet": "No standard price stated here. The agreed scope is priced per phase.",
      "competitor": "No numeric project price was found in the reviewed pages.",
      "source": "https://markovate.com/services/"
    },
    {
      "topic": "Project evidence",
      "factoryjet": "Washington Law Group: delivered accident-report monitoring; the firm reviews alerts. No coverage or uptime claim.",
      "competitor": "Engineering-drawing analysis for a precision manufacturer; insurance-claim processing.",
      "source": "https://markovate.com/work/"
    },
    {
      "topic": "Code and accounts",
      "factoryjet": "You own the code and repository (the project’s code store). AI and hosting can run in your accounts at cost.",
      "competitor": "Complete code, account and handover terms were not established from the reviewed pages."
    },
    {
      "topic": "Defects and later support",
      "factoryjet": "Defect cover is agreed before work starts and included in the build price. Later support is optional, with each change quoted and no monthly minimum.",
      "competitor": "Ongoing monitoring, retraining and support are described. Defect-cover duration and commercial terms were not established from the reviewed pages.",
      "source": "https://markovate.com/services/"
    }
  ],
  "competitorFit": [
    "Markovate describes engineering-drawing analysis for a precision manufacturer and document processing for insurance claims in its work library. Consider it when extracting information from those inputs is the main job. Ask for a trial on drawings or documents that include the errors and missing fields your reviewers encounter.",
    "The service descriptions are more relevant to that buying decision than FactoryJet’s legal-monitoring reference. We have not audited Markovate’s reported results and do not repeat its outcome percentages here. Agree what a correct extraction looks like and how a reviewer will reject a wrong one before signing."
  ],
  "factoryjetFit": [
    "A drawing-analysis demonstration should be judged on your drawings; a crash-report alert is not a substitute. FactoryJet’s approved AI reference is Washington Law Group’s delivered accident-detection monitoring workflow. It monitors published crash reports, and the firm reviews the alerts. That is a relevant starting point for a bounded monitoring brief with a human review step."
  ],
  "questions": [
    "Which reference uses the same kind of drawing or document as our proposed workflow?",
    "What happens when a page is blurred, a scale is missing or two fields conflict?",
    "Which fields will a person verify before the output changes another system?",
    "Can we keep the original source beside the extracted output for review?",
    "Who owns the code and provider accounts, and how is our data removed at handover?",
    "How will you separate a failed agreed requirement from a paid change request?"
  ],
  "faqs": [
    {
      "question": "Should we compare Markovate’s drawing analysis with FactoryJet’s report alerts?",
      "answer": "Only after deciding which input your project uses. Markovate publishes engineering-drawing analysis for a precision manufacturer. FactoryJet’s Washington Law Group workflow monitors published crash reports. Assess drawing interpretation with sample drawings; the legal reference does not establish that capability.",
      "category": "decision"
    },
    {
      "question": "What ongoing work does Markovate describe?",
      "answer": "Its services page describes monitoring, retraining and support after deployment. These are published service descriptions, not a confirmed defect-cover period or commercial support contract. Ask which activities your proposal includes and how changes will be approved.",
      "category": "decision"
    },
    {
      "question": "What would FactoryJet need to demonstrate for this buying decision?",
      "answer": "Washington Law Group supports a discussion about monitoring published reports with a person reviewing alerts. If your brief instead requires engineering drawings or insurance documents, ask for evidence on those inputs. The legal workflow provides no manufacturing deployment, crash-coverage or revenue claim.",
      "category": "decision"
    }
  ],
  "sources": [
    {
      "label": "Markovate services",
      "url": "https://markovate.com/services/"
    },
    {
      "label": "Markovate published work",
      "url": "https://markovate.com/work/"
    },
    {
      "label": "Markovate overview",
      "url": "https://markovate.com/"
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
