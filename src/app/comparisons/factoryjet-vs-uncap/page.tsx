import ComparisonPage, { comparisonMetadata, type ComparisonData } from '@/components/v2/ComparisonPage';

const comparison = {
  "datePublished": "2026-12-02",
  "firm": "Uncap",
  "path": "/comparisons/factoryjet-vs-uncap",
  "title": "FactoryJet vs Uncap: B2B Commerce Scope",
  "description": "Compare Uncap’s Shopify B2B services and published build range with FactoryJet’s Exaco integration evidence, client ownership and scoped phases.",
  "headline": "FactoryJet vs Uncap: B2B integration fit",
  "buyer": "For US wholesalers and manufacturers comparing business-to-business (B2B) commerce and accounting integration.",
  "service": "E-commerce",
  "decision": "Match the accounting connection to the catalog.",
  "answer": "Consider Uncap when your Shopify B2B project needs the fitment or industrial catalog work it publishes for KOOKS and ULE Group. Consider FactoryJet when the relevant reference is Exaco’s live Shopify store connected to QuickBooks Enterprise. Compare the exact accounting connection and ownership terms before using either reference to choose.",
  "rows": [
    {
      "topic": "Published service scope",
      "factoryjet": "Commerce work illustrated here by Exaco and GPSUK; see the project limits below.",
      "competitor": "Shopify builds, migration, enterprise resource planning (ERP) integration and managed growth.",
      "source": "https://www.uncap.com/solutions"
    },
    {
      "topic": "Platforms and scope",
      "factoryjet": "Exaco: Shopify connected to QuickBooks Enterprise. GPSUK: Commerceflo.",
      "competitor": "Shopify and Shopify Plus; its ULE Group case lists Epicor Eclipse.",
      "source": "https://www.uncap.com/work"
    },
    {
      "topic": "Engagement model",
      "factoryjet": "Each phase is scoped and priced before work starts.",
      "competitor": "Fixed-scope Shopify builds and a monthly managed-growth offer.",
      "source": "https://www.uncap.com/solutions"
    },
    {
      "topic": "Published prices",
      "factoryjet": "No standard price stated here. The agreed scope is priced per phase.",
      "competitor": "Uncap publishes typical Shopify builds of $25,000 to $150,000, quoted after scoping. Checked 1 December 2026; this is Uncap’s range, not FactoryJet pricing.",
      "source": "https://www.uncap.com/solutions"
    },
    {
      "topic": "Project evidence",
      "factoryjet": "Exaco: live Shopify connection to QuickBooks Enterprise. GPSUK: built on Commerceflo. No outcome figures claimed.",
      "competitor": "ULE Group: Shopify B2B with Epicor Eclipse; KOOKS: vehicle-fitment search.",
      "source": "https://www.uncap.com/work"
    },
    {
      "topic": "Code and accounts",
      "factoryjet": "You own the code and repository (the project’s code store). AI and hosting can run in your accounts at cost.",
      "competitor": "Complete code, account and handover terms were not established from the reviewed pages."
    },
    {
      "topic": "Defects and later support",
      "factoryjet": "Defect cover is agreed before work starts and included in the build price. Later support is optional, with each change quoted and no monthly minimum.",
      "competitor": "Managed Growth is offered as an ongoing monthly engagement. Defect-cover terms were not established from the reviewed pages.",
      "source": "https://www.uncap.com/solutions"
    }
  ],
  "competitorFit": [
    "Uncap’s case-study index describes Shopify B2B work for ULE Group with Epicor Eclipse and KOOKS with vehicle-fitment search. Fitment means matching a part to the vehicle it fits. Consider Uncap if those catalog or enterprise resource planning (ERP) requirements are central to your brief.",
    "Its solutions page publishes a typical Shopify build range and describes a fixed-scope approach. That gives a buyer a starting point for asking what the build includes. Get a separate written scope for the ERP connection and any ongoing product subscription; a build range does not settle those terms."
  ],
  "factoryjetFit": [
    "For an Uncap comparison, separate the Shopify build from the ERP connection and any ongoing product subscription. FactoryJet’s approved reference is Exaco / European Garden, a live Shopify store connected to QuickBooks Enterprise. That is a useful starting point if your store and accounting edition match. It does not establish Shopify Plus, NetSuite or AI work, and we claim no sync cadence or financial result."
  ],
  "questions": [
    "Does your proposal include the Shopify build, the ERP connection, or both as separately accepted work?",
    "Will our catalog need vehicle-fitment rules, technical part search or ordinary product filters?",
    "Which ERP edition have you connected for a similar catalog, and what can we inspect?",
    "Which subscriptions continue after launch, and what stops working if we cancel each one?",
    "Who owns the custom code and store accounts, and what depends on a supplier-owned product?",
    "What happens when a stock update fails, and who accepts the reconciliation test?"
  ],
  "faqs": [
    {
      "question": "Does Uncap’s Shopify build range include the ERP connection?",
      "answer": "Its solutions page publishes a typical Shopify build range and lists ERP integration separately. A build range alone does not settle the connector’s scope or ongoing subscription. Ask for those items in writing. For FactoryJet, the Exaco reference establishes a live Shopify connection to QuickBooks Enterprise only.",
      "category": "decision"
    },
    {
      "question": "When do Uncap’s fitment and Epicor cases matter?",
      "answer": "Use those references when your brief depends on matching parts to vehicles or connecting to Epicor Eclipse. Uncap lists KOOKS for fitment and ULE Group for Shopify B2B with Epicor Eclipse. Exaco’s QuickBooks Enterprise connection does not establish either of those requirements.",
      "category": "decision"
    },
    {
      "question": "Does Exaco prove a Shopify Plus implementation?",
      "answer": "No. The approved Exaco scope is a live Shopify store connected to QuickBooks Enterprise. It is not Shopify Plus, NetSuite or AI evidence. If your brief requires Shopify Plus features, ask either supplier for a matching reference and a demonstration of the features you plan to buy.",
      "category": "decision"
    }
  ],
  "sources": [
    {
      "label": "Uncap services",
      "url": "https://www.uncap.com/solutions"
    },
    {
      "label": "Uncap published work",
      "url": "https://www.uncap.com/work"
    },
    {
      "label": "Uncap overview",
      "url": "https://www.uncap.com/"
    },
    {
      "label": "FactoryJet ownership, phases and support",
      "url": "https://factoryjet.com/how-we-work"
    }
  ],
  "links": [
    {
      "label": "B2B ecommerce services",
      "url": "https://factoryjet.com/b2b-ecommerce"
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
