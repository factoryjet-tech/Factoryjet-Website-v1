import ComparisonPage, { comparisonMetadata, type ComparisonData } from '@/components/v2/ComparisonPage';

const comparison = {
  "datePublished": "2026-12-02",
  "firm": "Folio3",
  "path": "/comparisons/factoryjet-vs-folio3",
  "title": "FactoryJet vs Folio3: Commerce and Accounting",
  "description": "Compare Folio3’s published ERP practice with FactoryJet’s Exaco Shopify and QuickBooks Enterprise work, client ownership and support terms.",
  "headline": "FactoryJet vs Folio3: accounting scope first",
  "buyer": "For US wholesalers and manufacturers comparing commerce implementation and accounting integration.",
  "service": "E-commerce",
  "decision": "Separate platform work from the store connection.",
  "answer": "Consider Folio3 when your selection depends on its published NetSuite or Microsoft Dynamics practice alongside ecommerce. Consider FactoryJet when the closest reference is a Shopify store connected to QuickBooks Enterprise, with code in your repository. Ask both firms to demonstrate your accounting edition and define the work before quoting.",
  "rows": [
    {
      "topic": "Published service scope",
      "factoryjet": "Commerce work illustrated here by Exaco and GPSUK; see the project limits below.",
      "competitor": "Ecommerce, enterprise software integration and AI agent development.",
      "source": "https://www.folio3.com/about-us"
    },
    {
      "topic": "Platforms and scope",
      "factoryjet": "Exaco: Shopify connected to QuickBooks Enterprise. GPSUK: Commerceflo.",
      "competitor": "NetSuite, Microsoft Dynamics and Salesforce practices.",
      "source": "https://www.folio3.com/"
    },
    {
      "topic": "Engagement model",
      "factoryjet": "Each phase is scoped and priced before work starts.",
      "competitor": "Fixed-price workflow delivery is described on its home page; confirm commerce terms separately.",
      "source": "https://www.folio3.com/"
    },
    {
      "topic": "Published prices",
      "factoryjet": "No standard price stated here. The agreed scope is priced per phase.",
      "competitor": "No numeric project price was found in the reviewed pages.",
      "source": "https://www.folio3.com/about-us"
    },
    {
      "topic": "Project evidence",
      "factoryjet": "Exaco: live Shopify connection to QuickBooks Enterprise. GPSUK: built on Commerceflo. No outcome figures claimed.",
      "competitor": "Gro Alliance and Vytelle projects are listed in its case-study library.",
      "source": "https://www.folio3.com/case-studies"
    },
    {
      "topic": "Code and accounts",
      "factoryjet": "You own the code and repository (the project’s code store). AI and hosting can run in your accounts at cost.",
      "competitor": "Complete code, account and handover terms were not established from the reviewed pages."
    },
    {
      "topic": "Defects and later support",
      "factoryjet": "Defect cover is agreed before work starts and included in the build price. Later support is optional, with each change quoted and no monthly minimum.",
      "competitor": "AI-agent post-launch monitoring and updates are described. Commerce-specific support and defect-cover terms were not established from these sources.",
      "source": "https://www.folio3.com/ai/services/ai-agent-development"
    }
  ],
  "competitorFit": [
    "Folio3’s about page describes specialist practices in NetSuite, Salesforce and Microsoft Dynamics, alongside ecommerce. Put Folio3 on your shortlist if the accounting platform itself needs a specialist implementation as part of the store project. Ask which practice will own the work between systems.",
    "Its case-study library includes Gro Alliance and Vytelle. Read the underlying project before treating it as commerce evidence: an agricultural application and a wholesale checkout solve different problems. The published library gives you named projects to investigate, rather than a guarantee of a matching result."
  ],
  "factoryjetFit": [
    "If Folio3 is on your shortlist because of NetSuite, first settle whether your project actually uses NetSuite or QuickBooks Enterprise. FactoryJet’s approved reference is Exaco / European Garden, a live Shopify store connected to QuickBooks Enterprise. That is a useful starting point if your store and accounting edition match. It does not establish Shopify Plus, NetSuite or AI work, and we claim no sync cadence or financial result."
  ],
  "questions": [
    "Which accounting edition and version will you connect, and can you demonstrate it with our sample orders?",
    "Is the accounting implementation part of your scope, or only the connection to the store?",
    "Which system controls product records and stock, and how will we resolve conflicting updates?",
    "How will you test refunds and duplicate orders before the connection goes live?",
    "Will the repository and provider accounts be in our name from the start, with access for another developer?",
    "What is covered as a defect, when does that cover end, and how are later changes approved?"
  ],
  "faqs": [
    {
      "question": "Does FactoryJet’s Exaco project prove NetSuite delivery?",
      "answer": "No. Exaco connects Shopify to QuickBooks Enterprise. Folio3 lists a NetSuite practice, but that service listing alone does not establish the exact commerce integration you need. Ask which accounting product your project uses and request a demonstration on that product before accepting either proposal.",
      "category": "decision"
    },
    {
      "question": "Does Folio3’s AI support offer establish its commerce support terms?",
      "answer": "Folio3’s AI-agent page describes monitoring after launch and controlled updates. That is an AI service offer. It does not establish a defect-cover period or support contract for an ecommerce project. Ask the commerce team to state those terms in its own proposal.",
      "category": "decision"
    }
  ],
  "sources": [
    {
      "label": "Folio3 services",
      "url": "https://www.folio3.com/about-us"
    },
    {
      "label": "Folio3 published work",
      "url": "https://www.folio3.com/case-studies"
    },
    {
      "label": "Folio3 overview",
      "url": "https://www.folio3.com/"
    },
    {
      "label": "FactoryJet ownership, phases and support",
      "url": "https://factoryjet.com/how-we-work"
    },
    {
      "label": "Folio3 AI agent services",
      "url": "https://www.folio3.com/ai/services/ai-agent-development"
    }
  ],
  "links": [
    {
      "label": "Shopify and QuickBooks integration",
      "url": "https://factoryjet.com/services/shopify-quickbooks-integration"
    },
    {
      "label": "Compare commerce agencies",
      "url": "https://factoryjet.com/blog/best-ecommerce-development-agencies-usa"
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
