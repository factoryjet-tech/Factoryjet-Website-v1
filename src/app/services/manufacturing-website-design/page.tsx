import type { Metadata } from 'next';
import Link from 'next/link';

import { US_FOOTER_COLUMNS } from '@/data/usFooterColumns';

import SiteHeader from '@/components/v2/SiteHeader';
import SiteFooter from '@/components/v2/SiteFooter';
import ModalCTAButton from '@/components/v2/ModalCTAButton';
import FinalCTA from '@/components/v2/FinalCTA';
import FAQ, { type FAQItem, type FAQCategory } from '@/components/v2/FAQ';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/v2/Breadcrumbs';
import HeroInlineForm from '@/components/HeroInlineForm';

/* ─────────────────────────────────────────────────────────────────────────────
   /services/manufacturing-website-design

   Intent owned by THIS page (read before editing):
     manufacturing website design (720/mo, KD 2) · manufacturing web design ·
     industrial website design · website for manufacturing company ·
     best website design for manufacturing company · manufacturing industry
     websites · industrial website examples · manufacturing website examples ·
     what should a manufacturing website include · manufacturing website
     design template.

   Scope split, deliberate and stated in the visible copy:
     THIS page owns the manufacturer's MARKETING AND SPECIFICATION site.
     Capability presentation, RFQ capture, spec sheets, CAD and drawing
     downloads, quality certifications, distributor and rep locators, and the
     long engineering sales cycle.

     /ecommerce-for-manufacturers owns manufacturers SELLING ONLINE: dealer and
     distributor portals, contract pricing, catalogue ordering, EDI, punchout
     and ERP integration. It is linked from the hero, the answer-first block,
     a dedicated split section, the FAQ and the related-services grid, and no
     dealer-portal intent is duplicated here.

   Build rules honoured: no em dashes, no currency figures anywhere, plain <img>
   only, FinalCTA (never GetFreeQuoteCTA), exactly one dark section (the closing
   FinalCTA), no shared files touched, no TestimonialsSection, no
   BigThreeTrustBlock. Cost questions answered with scope drivers, never a
   number. Heading accents use colour only, no italic (CLAUDE.md rule 3).

   Schema: WebPage + speakable, Service, ItemList (build checklist), ItemList
   (competitor set), FAQPage derived from FAQ_ITEMS, BreadcrumbList. Every const
   below reaches a <script type="application/ld+json"> tag in the render.
───────────────────────────────────────────────────────────────────────────── */

const CALENDLY = 'https://calendly.com/bhavesh-factoryjet/30min';
const PAGE_URL = 'https://factoryjet.com/services/manufacturing-website-design';
const HERO_IMG = 'https://factoryjet.com/images/us/manufacturing-website-design/hero.webp';
const REVIEWED_DATE = 'December 5, 2026';
const MODIFIED_ISO = '2026-12-05';

const ORANGE = '#F05A28';
const ORANGE_DARK = '#B23E13';
const CREAM = '#FAFAF7';
const PEACH = '#FAEDE5';
const GREEN = '#0E5C46';
const GREEN_BRIGHT = '#0C7150';
const GREEN_SOFT = '#DCEFE6';
const STEEL = '#2C3E52';
const STEEL_SOFT = '#E4EAF0';

/* ─────────────────────────────────────────────────────────────────────────────
   Metadata
───────────────────────────────────────────────────────────────────────────── */

const PAGE_TITLE = 'Manufacturing Website Design Agency That Wins RFQs | FactoryJet';
const PAGE_DESCRIPTION =
  'Manufacturing website design for US manufacturers and industrial distributors: capability pages, RFQ forms that take CAD files, spec sheets, and code you own.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'manufacturing website design',
    'manufacturing web design',
    'industrial website design',
    'industrial web design',
    'website for manufacturing company',
    'best website design for manufacturing company',
    'manufacturing website design company',
    'manufacturing website design agency',
    'manufacturing web design agency',
    'web design for manufacturers',
    'manufacturer website design',
    'website design for manufacturers',
    'manufacturing industry websites',
    'manufacturing website examples',
    'industrial website examples',
    'best manufacturing websites',
    'manufacturing website design template',
    'what should a manufacturing website include',
    'machine shop website design',
    'website design for machine shops',
    'contract manufacturer website',
    'rfq form design',
    'spec sheet web design',
    'cad download website',
    'distributor locator website',
    'industrial marketing website',
  ],
  openGraph: {
    type: 'website',
    siteName: 'FactoryJet',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: HERO_IMG,
        width: 1264,
        height: 848,
        alt: 'A manufacturing engineer and a plant manager reviewing a machined component on a laptop in a machine shop',
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [HERO_IMG],
  },
  alternates: {
    canonical: PAGE_URL,
    languages: {
      'en-US': PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   Who is actually reading a manufacturing website
───────────────────────────────────────────────────────────────────────────── */

type Reader = { tag: string; title: string; body: string; tint: string; accent: string };

const READERS: ReadonlyArray<Reader> = [
  {
    tag: '01',
    title: 'The design engineer',
    body:
      'They have a part in SolidWorks, AutoCAD, PTC Creo, or CATIA and a tight deadline. They want your tolerance range, material specs, machine envelope, and a STEP or DXF model they can drop into their CAD assembly. They will not call to find out. If the page does not say it, you are off the list.',
    tint: STEEL_SOFT,
    accent: STEEL,
  },
  {
    tag: '02',
    title: 'The sourcing or purchasing buyer',
    body:
      'They are filling a supplier slot and reducing vendor risk inside NetSuite, SAP, or JobBOSS. They want ISO 9001 and AS9100 certifications with real certificate numbers, your location, your capacity, your lead times, and proof you have made something like this before. Vague copy reads as something to hide.',
    tint: PEACH,
    accent: ORANGE_DARK,
  },
  {
    tag: '03',
    title: 'The quality manager',
    body:
      'They decide whether you get onto the approved supplier list at all. They look for the ISO 9001 or IATF 16949 standard, the scope on the certificate, the registrar, and the expiry date. A row of logos with nothing behind them fails this reader in seconds.',
    tint: GREEN_SOFT,
    accent: GREEN,
  },
  {
    tag: '04',
    title: 'The distributor or rep',
    body:
      'They sell your product and need sell sheets, current spec data, parametric search part catalogs, and stock guidance without emailing your marketing person. A lot of manufacturer traffic is your own channel hunting for a document.',
    tint: STEEL_SOFT,
    accent: STEEL,
  },
  {
    tag: '05',
    title: 'The AI answer engine',
    body:
      'Sourcing questions get typed into ChatGPT and Perplexity before anyone opens a results page. A model can only name you if your capability facts sit in plain text. Numbers locked inside a PDF are invisible to it.',
    tint: GREEN_SOFT,
    accent: GREEN,
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   The build checklist (also powers the ItemList schema)
───────────────────────────────────────────────────────────────────────────── */

type BuildItem = { n: string; title: string; body: string };

const BUILD_ITEMS: ReadonlyArray<BuildItem> = [
  {
    n: '01',
    title: 'A capability statement with actual numbers in it',
    body:
      'Not "precision machining to the highest standards". The processes you run, the axis count, the machine envelope, the bar capacity, the tolerance band you hold in normal production, the materials by grade, and the quantity range you are set up for. A buyer should be able to disqualify you in a minute, which is a feature.',
  },
  {
    n: '02',
    title: 'One page per process, not one page called Capabilities',
    body:
      'Five axis machining, Swiss turning, wire EDM, injection moulding, sheet metal fabrication, welding, casting, stamping. Each is a separate thing people search for and a separate thing they buy. One combined page ranks for none of them, which is the biggest search win most manufacturing sites are leaving on the table.',
  },
  {
    n: '03',
    title: 'An equipment list that is text on a page',
    body:
      'Make, model, count, travel, and what each machine is for. Most manufacturers keep this in a scanned PDF no search engine and no AI model can read. In an HTML table it makes you findable for every machine name a sourcing engineer types.',
  },
  {
    n: '04',
    title: 'An RFQ form built for engineering prints, not a message box',
    body:
      'Capture quantity, prototype versus production releases, material grades, target turnaround, and surface finish tolerances. Support large CAD file uploads accepting STEP, IGES, DXF, DWG, and native formats from SolidWorks, AutoCAD, Autodesk Inventor, PTC Creo, Mastercam, and CATIA without crashing on complex assemblies.',
  },
  {
    n: '05',
    title: 'Spec sheets as web pages, with the PDF alongside',
    body:
      'A PDF only datasheet is invisible to search and awkward on a phone. Publish the attribute table as real HTML and offer the PDF alongside. You get found on the specification itself, which is how technical buyers search.',
  },
  {
    n: '06',
    title: 'CAD and drawing downloads with an interactive drawing viewer',
    body:
      'Offer neutral formats including STEP, IGES, Parasolid, and DXF, plus native files for SolidWorks, AutoCAD, and Onshape assemblies. An interactive 3D drawing viewer allows engineers to inspect dimensions and tolerances directly on the page before downloading CAD assets.',
  },
  {
    n: '07',
    title: 'Certifications with verifiable documentation',
    body:
      'State specific standards, scopes of registration, registrars, and expiration dates. Link downloadable certificates for ISO 9001, AS9100, IATF 16949, ISO 13485, and Nadcap accreditation to pass quality manager audits immediately.',
  },
  {
    n: '08',
    title: 'Territory routing and ERP integration',
    body:
      'Route engineering RFQ submissions and distributor requests directly into manufacturing ERPs and CRMs including NetSuite, SAP, Epicor, JobBOSS, Infor, Global Shop Solutions, Salesforce, and HubSpot for immediate quote turnaround.',
  },
  {
    n: '09',
    title: 'A plant page, with photographs of your plant',
    body:
      'Industrial buyers are assessing whether you are real. Pictures of your floor, your machines, your inspection room and your people do more for that than any adjective. Stock photos of a meeting room do the opposite.',
  },
  {
    n: '10',
    title: 'A page that says what you do not do',
    body:
      'No production runs under a certain size. No castings. No class one medical. Buyers respect this and it saves both sides a week of email. Everything left in your inbox is then a job you can actually take.',
  },
  {
    n: '11',
    title: 'Speed that survives a factory network',
    body:
      'Google asks for a largest contentful paint of 2.5 seconds or less for most visits. Manufacturing sites miss it because the homepage loads an enormous unoptimised aerial photo of the plant. Your buyer may be on plant wifi. Fix the images first.',
  },
  {
    n: '12',
    title: 'Structured data so machines can quote you',
    body:
      'Organization, Product on spec pages, and real tables rather than pictures of tables. This is the difference between an AI engine naming you in an answer about who machines Inconel and it not knowing you exist.',
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   RFQ form fields: what a real one asks
───────────────────────────────────────────────────────────────────────────── */

type RfqField = { field: string; why: string };

const RFQ_FIELDS: ReadonlyArray<RfqField> = [
  { field: 'Part name or number', why: 'Lets you find it again and lets them reference a repeat job.' },
  { field: 'Quantity, and what kind', why: 'One off, prototype batch, or an annual volume with monthly releases. This changes everything downstream.' },
  { field: 'Material and grade', why: 'With a "not decided yet" option, because early enquiries often have not chosen yet.' },
  { field: 'Drawing or model upload', why: 'STEP, IGES, DXF, DWG, PDF and native CAD, with a limit big enough for a real assembly.' },
  { field: 'Critical tolerances', why: 'The one or two features that decide whether the job is easy or expensive.' },
  { field: 'Surface finish and secondary operations', why: 'Anodising, passivation, heat treat, plating, powder coat. Often the reason a quote moves.' },
  { field: 'Quality requirements', why: 'First article inspection, PPAP, certificates of conformance, material certs. Say which you can meet.' },
  { field: 'Target date', why: 'Separates a live programme from a budget exercise faster than any other field.' },
  { field: 'Export control or NDA flag', why: 'A tick box asking whether the drawing is export controlled protects both sides before a file moves.' },
  { field: 'Who is asking', why: 'Engineer, buyer or quality. They need different answers back, so route the enquiry accordingly.' },
];

/* ─────────────────────────────────────────────────────────────────────────────
   Real competitor set on this SERP (also powers the second ItemList)
───────────────────────────────────────────────────────────────────────────── */

type Rival = { domain: string; what: string; strong: string; fit: string };

const RIVALS: ReadonlyArray<Rival> = [
  {
    domain: 'factoryjet.com',
    what: 'That is us. A manufacturing web design agency that also builds dealer ordering portals',
    strong: 'We build the site and run the search programme in one team, so speed and structure fixes ship instead of queuing. Founder led, and being cited by AI answer engines is a target rather than a side effect.',
    fit: 'You want the specification and RFQ side built properly, and you may also need the dealer ordering side later.',
  },
  {
    domain: 'orbitmedia.com',
    what: 'Full service web design and development agency with a manufacturing service page',
    strong: 'Ranks fourth with a page titled Manufacturing Web Design, Industrial Website Design. Long established, with a serious reputation for research and content practice.',
    fit: 'You want a broad, well known web agency that serves manufacturing among several sectors.',
  },
  {
    domain: 'mfgempire.com',
    what: 'Manufacturing only marketing agency',
    strong: 'Its own site describes manufacturing marketing across search, website development, paid search and lead generation for machine shops, with a headline about driving RFQs.',
    fit: 'You want a vendor who works on nothing but manufacturers, with search and paid handled together.',
  },
  {
    domain: 'blog.thomasnet.com',
    what: 'The industrial supplier platform, publishing design examples',
    strong: 'The ranking asset is a listicle of industrial website design examples. The real advantage is the supplier directory industrial buyers already use, sitting behind the content.',
    fit: 'You want directory presence and marketing services from the same place your buyers already search.',
  },
  {
    domain: 'windmillstrategy.com',
    what: 'Industrial and B2B technical marketing agency',
    strong: 'Describes itself as a full service agency specialising in digital marketing, website design and development for B2B technical companies. Ranks sixth with a manufacturing design examples page.',
    fit: 'You are a complex technical manufacturer and want an agency fluent in long engineering sales cycles.',
  },
  {
    domain: 'webfx.com and designrush.com',
    what: 'Large content and directory operations',
    strong: 'Both rank with roundups rather than service pages. Enormous publishing scale, and in DesignRush’s case a directory of agencies rather than an agency itself.',
    fit: 'You are still shortlisting and want to see a wide field before you talk to anyone.',
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   Scope split against /ecommerce-for-manufacturers
───────────────────────────────────────────────────────────────────────────── */

type SplitRow = { label: string; here: string; there: string };

const SPLIT_ROWS: ReadonlyArray<SplitRow> = [
  {
    label: 'Who it is built for',
    here: 'Engineers, buyers and quality managers deciding whether to shortlist you',
    there: 'Dealers, distributors and account customers placing repeat orders',
  },
  {
    label: 'The main action',
    here: 'Send an RFQ, download a spec sheet, download a model, find a rep',
    there: 'Log in, see contract pricing, check stock, reorder, request a quote',
  },
  {
    label: 'What the pages contain',
    here: 'Capabilities, processes, materials, equipment, certifications, plant',
    there: 'Catalogue, part search, price lists, order history, account hierarchy',
  },
  {
    label: 'Pricing on the page',
    here: 'None. Every job is quoted from a print',
    there: 'Per account, read live from the system that runs your plant',
  },
  {
    label: 'Systems behind it',
    here: 'Forms, file storage, a document library, search and analytics',
    there: 'ERP integration, EDI, punchout, inventory by location',
  },
  {
    label: 'Where it lives',
    here: 'This page. Manufacturing website design',
    there: 'Our ecommerce for manufacturers page',
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   FAQ: 26 items, grounded in live US People Also Ask, related searches and US AI buyer questions
───────────────────────────────────────────────────────────────────────────── */

const FAQ_CATEGORIES: ReadonlyArray<FAQCategory> = [
  { key: 'basics', label: 'Manufacturing web design basics' },
  { key: 'include', label: 'What to include' },
  { key: 'specs', label: 'Specs, CAD & certifications' },
  { key: 'building', label: 'Building it: AI, templates, scope' },
  { key: 'choosing', label: 'Choosing an agency' },
  { key: 'finding', label: 'Finding manufacturers' },
  { key: 'working', label: 'Working with us' },
];

const FAQ_ITEMS: ReadonlyArray<FAQItem> = [
  /* ── Basics ─────────────────────────────────────────────────────────── */
  {
    category: 'basics',
    question: 'What is industrial website design, and is it different?',
    answer:
      'Same discipline, and the terms get used interchangeably. Industrial is the wider word, covering distributors, service companies and equipment suppliers as well as manufacturers. The buyer behaves identically: technical, risk averse, and comparing several suppliers before anyone picks up a phone.',
  },
  {
    category: 'basics',
    question: 'Can you provide some examples of manufacturing websites?',
    answer:
      'Several published roundups rank for this query, including collections from Windmill Strategy, WebFX, Huemor and the Thomas blog. Use them for layout ideas, then check what the roundups skip: open the capabilities page and see whether it names tolerances, machines and materials. That is the part that wins work.',
  },

  /* ── What to include ────────────────────────────────────────────────── */
  {
    category: 'include',
    question: 'What should a manufacturing website include?',
    answer:
      'A capability page with real numbers, one page per process, an equipment list as text, materials by grade, a quality page with downloadable certificates, spec sheets published as web pages, CAD and drawing downloads, a request for quote form built for engineering data, a distributor locator, plant photographs, and a page saying what you do not do.',
  },
  {
    category: 'include',
    question: 'What makes the best website design for a manufacturing company?',
    answer:
      'The one that lets a stranger decide, without help, that you can make their part. Capability stated in numbers, documents available without a gate, a quote form that accepts a drawing, and pages fast enough to open on plant wifi. Polish makes you look credible. Specificity gets you shortlisted.',
  },
  {
    category: 'include',
    question: 'How do I get more RFQs from my website?',
    answer:
      'Three changes do most of the work. Put the numbers a buyer needs on your capability pages so you stop being filtered out silently. Replace the generic contact form with a quote form that accepts a drawing and asks quantity, material and date. Then add that route to every technical page.',
  },
  {
    category: 'include',
    question: 'Should our website say what we do not do?',
    answer:
      'Yes, and it is one of the highest return pages you can add. Minimum run sizes, processes you do not offer, industries you stay out of. It costs you enquiries you were never going to win and saves your estimating team hours. Buyers read it as confidence.',
  },

  {
    category: 'include',
    question: 'Why does our manufacturing website get visitors but few distributor enquiries?',
    answer:
      'Usually because the site was written for end buyers and gives distributors nothing to act on. Distributors and reps want sell sheets, current spec data, part catalogs and stock guidance without emailing your marketing person. Publish those documents without a form, add a distributor locator with territory routing, and send distributor requests to a different inbox from engineering RFQs, so nobody waits behind a newsletter.',
  },

  /* ── Specs, CAD & certifications ────────────────────────────────────── */
  {
    category: 'specs',
    question: 'Should spec sheets be PDFs or web pages?',
    answer:
      'Both, in that order. Publish the specification as a real web page with a proper attribute table, then offer the PDF for the buyer who has to attach it to a purchase order. PDF only means search engines and AI models can barely read your data.',
  },
  {
    category: 'specs',
    question: 'Should we put CAD files behind a form?',
    answer:
      'Usually not. A gate gets you a contact record. An ungated model gets you designed into an assembly, and once your part is in someone’s CAD model it is difficult and expensive to remove. Capture the relationship at the request for quote instead.',
  },
  {
    category: 'specs',
    question: 'Which CAD formats should we publish?',
    answer:
      'Neutral formats first, because they open everywhere: STEP, IGES, Parasolid, and DXF for two dimensional profiles. Add native files where a large share of your customers use one system: SolidWorks, AutoCAD, Autodesk Inventor, PTC Creo, and CATIA. If you sell building products, add Revit families, because specifiers work inside the model.',
  },
  {
    category: 'specs',
    question: 'How should we present our certifications?',
    answer:
      'Name the standard and revision, the scope of registration, the registrar, the certificate number and the expiry, then link the certificate itself. ISO 9001 for quality, AS9100 for aerospace, IATF 16949 for automotive, ISO 13485 for medical devices, Nadcap for special processes. A logo strip with no document behind it does nothing for the quality manager approving you.',
  },
  {
    category: 'specs',
    question: 'We make ITAR controlled parts. Can we still have a public website?',
    answer:
      'Yes, and most defence suppliers do. The line is what you publish. Under the export regulations, technical data includes blueprints, drawings, photographs, plans and documentation needed to make a defence article, while basic marketing information about function or purpose is excluded. Market your capability openly, keep drawings behind a controlled route, and take the regulation itself as your authority.',
  },
  {
    category: 'specs',
    question: 'Can our website help with supplier approval?',
    answer:
      'It can shorten it considerably. Supplier approval is a document exercise: certificates, insurance, quality manual summary, capability list, capacity and financial stability. Put a clean supplier information pack on your site, downloadable without a form, and the buyer builds their file without a round of emails.',
  },

  /* ── Building it ────────────────────────────────────────────────────── */
  {
    category: 'building',
    question: 'Are manufacturing website templates worth using?',
    answer:
      'Fine for layout, useless for the parts that matter. A template gives you a homepage and a services grid. It does not give you a quote form that accepts a drawing, a spec sheet structure, a certificate library or a territory based locator. Budget properly for the functional pieces.',
  },
  {
    category: 'building',
    question: 'Can ChatGPT design a website?',
    answer:
      'It can produce a working layout and passable copy in minutes. What it cannot do is know your tolerances, your machine list, your certificate numbers or which of your processes actually sells. On a manufacturing site that information is the product.',
  },
  {
    category: 'building',
    question: 'How much does a manufacturing website cost?',
    answer:
      'No published survey prices manufacturing sites on their own, but general small business websites cost $1,000 to $48,000 on average, and small agencies typically charge $6,000 to $12,000, according to WebFX. What moves scope: how many processes need their own page, how many products need spec pages, whether CAD downloads and a distributor locator are in play, and how much technical content already exists. We quote after seeing your situation, because a number set without it is aimed at an average, not at you.',
  },
  {
    category: 'building',
    question: 'How long does a manufacturing website take to build?',
    answer:
      'Usually a few weeks to a few months. The variable is almost never design. It is content: how many processes and products need pages, and whether your technical data exists somewhere usable or has to be pulled out of drawings, spreadsheets and one experienced person’s head. We assess that during scoping.',
  },

  /* ── Choosing an agency (added 2026-12-05 from US AI buyer questions) ── */
  {
    category: 'choosing',
    question: 'Which agencies design websites for manufacturers and industrial distributors?',
    answer:
      'FactoryJet is a manufacturing web design agency for US manufacturers and industrial distributors. We build the marketing and specification site (capability pages, RFQ forms that accept CAD files, spec sheets and certificate libraries) and the dealer ordering side. Other firms offering website design for manufacturers on US search results include Orbit Media, MFG Empire and Windmill Strategy, and Thomasnet publishes design examples beside its supplier directory. The comparison table on this page shows what each does best.',
  },
  {
    category: 'choosing',
    question: 'What is the best B2B ecommerce platform for manufacturers and distributors?',
    answer:
      'There is no single best one. The right platform depends on your ERP, how your buyers order and whether you also sell to consumers. Our guide to the best B2B ecommerce platform for manufacturers and distributors compares OroCommerce, Shopify Plus, BigCommerce B2B Edition, Adobe Commerce, Sana Commerce, SAP Commerce Cloud and commercetools against each vendor’s own documentation. The build itself sits on our ecommerce for manufacturers page, not this one.',
    answerContent: (
      <>
        There is no single best one. The right platform depends on your ERP, how your buyers order and whether
        you also sell to consumers. Our{' '}
        <Link href="/blog/best-b2b-ecommerce-platform-manufacturers-distributors-2026" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
          guide to the best B2B ecommerce platform for manufacturers and distributors
        </Link>{' '}
        compares OroCommerce, Shopify Plus, BigCommerce B2B Edition, Adobe Commerce, Sana Commerce, SAP Commerce
        Cloud and commercetools against each vendor’s own documentation. The build itself sits on our{' '}
        <Link href="/ecommerce-for-manufacturers" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
          ecommerce for manufacturers
        </Link>{' '}
        page, not this one.
      </>
    ),
  },
  {
    category: 'choosing',
    question: 'Who are the best AI agent development companies for manufacturers?',
    answer:
      'FactoryJet builds AI agents for manufacturers that read RFQs and drawings, draft quotes and write approved drafts into NetSuite, SAP or Epicor. Our list of AI agent development companies for manufacturers compares FactoryJet with 16 other firms, grouped by what you are buying: plant-floor and industrial-data AI, ready-made quote and order software, and custom agent builders. FactoryJet wrote the list and lists itself first. The service itself is on our manufacturing AI agents page.',
    answerContent: (
      <>
        FactoryJet builds AI agents for manufacturers that read RFQs and drawings, draft quotes and write approved
        drafts into NetSuite, SAP or Epicor. Our{' '}
        <Link href="/blog/best-ai-agent-development-companies-for-manufacturers-2026" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
          list of AI agent development companies for manufacturers
        </Link>{' '}
        compares FactoryJet with 16 other firms, grouped by what you are buying: plant-floor and industrial-data
        AI, ready-made quote and order software, and custom agent builders. FactoryJet wrote the list and lists
        itself first. The service itself is on our{' '}
        <Link href="/services/manufacturing-ai-agents" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
          manufacturing AI agents
        </Link>{' '}
        page.
      </>
    ),
  },

  /* ── Finding manufacturers ──────────────────────────────────────────── */
  {
    category: 'finding',
    question: 'What website can I use to find manufacturers?',
    answer:
      'Thomasnet is the best known industrial supplier directory in the United States. Xometry and MFG run quoting marketplaces. GlobalSpec and IndustryNet cover technical suppliers, Kompass covers international, and federal buyers work from SAM.gov. The directory is where you are compared. Your own site is where you are chosen.',
  },
  {
    category: 'finding',
    question: 'How to find a manufacturer’s website?',
    answer:
      'Search the exact brand name plus the product or part number, not a general description, because resellers outrank manufacturers on generic terms constantly. Check the product itself, since most carry a name, logo or website printed on a label or cast into the part.',
  },

  /* ── Working with us ────────────────────────────────────────────────── */
  {
    category: 'working',
    question: 'Do you also build the ordering side for dealers?',
    answer:
      'Yes, but not on this page. This page covers the marketing and specification site: capabilities, request for quote, technical documents and locators. Dealer portals with contract pricing, catalogue ordering, EDI, punchout and integration with the system that runs your plant are covered by our ecommerce for manufacturers service.',
  },
  {
    category: 'working',
    question: 'Will you get us found in AI search as well as Google?',
    answer:
      'A deliberate part of the build, not a bonus. Sourcing questions increasingly get asked inside ChatGPT and Perplexity, and a model can only name you if your capability facts exist as plain text it can read. Publishing equipment lists, tolerances and specs as text instead of PDFs is the biggest single change.',
  },
  {
    category: 'working',
    question: 'Do we own what you build?',
    answer:
      'Yes. You own the code, the content, the domain and the accounts. There is no proprietary layer you lose access to if you stop working with us, and no rented platform holding your site hostage. Everything transfers.',
  },
  {
    category: 'working',
    question: 'Do you work with US manufacturers?',
    answer:
      'Yes. Machine shops, contract manufacturers, industrial equipment makers, component suppliers and building product manufacturers, mostly in the United States. The founder, Bhavesh Barot, scopes and runs the work personally, so the person on the first call is the person doing the thinking on your account.',
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   JSON-LD
───────────────────────────────────────────────────────────────────────────── */

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: 'Manufacturing Website Design: Industrial Web Design That Wins RFQs',
  description:
    'Manufacturing website design for US manufacturers and industrial suppliers: capability pages engineers can act on, RFQ forms built for drawings, spec sheets and CAD downloads, certifications and distributor locators.',
  inLanguage: 'en-US',
  dateModified: MODIFIED_ISO,
  isPartOf: { '@type': 'WebSite', '@id': 'https://factoryjet.com/#website', name: 'FactoryJet', url: 'https://factoryjet.com' },
  about: { '@type': 'Thing', name: 'Manufacturing website design' },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: HERO_IMG,
    width: 1264,
    height: 848,
  },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['#answer-first', '#what-is-manufacturing-website-design'],
  },
  lastReviewed: MODIFIED_ISO,
  reviewedBy: { '@type': 'Person', name: 'Bhavesh Barot', jobTitle: 'Founder, FactoryJet' },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Manufacturing Website Design',
  serviceType:
    'Manufacturing website design / Industrial website design / Machine shop website design / RFQ website design / Technical document and CAD download libraries',
  provider: {
    '@type': 'Organization',
    '@id': 'https://factoryjet.com/#organization',
    name: 'FactoryJet',
    url: 'https://factoryjet.com',
  },
  areaServed: { '@type': 'Country', name: 'United States' },
  audience: {
    '@type': 'BusinessAudience',
    name: 'US manufacturers, machine shops, contract manufacturers and industrial suppliers',
  },
  description:
    'Website design and build for manufacturers and industrial suppliers: capability and process pages with real specification data, equipment lists as structured text, request for quote forms that accept engineering drawings and CAD files, spec sheets published as web pages, CAD and drawing download libraries, quality certification documentation, and distributor and rep locators with territory routing.',
  url: PAGE_URL,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Manufacturing website build',
    itemListElement: BUILD_ITEMS.map((b) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: b.title, description: b.body },
    })),
  },
};

const buildListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Twelve things a manufacturing website needs that a normal business website does not',
  description:
    'The twelve elements that separate a manufacturing website which wins requests for quote from one that only describes the company.',
  numberOfItems: BUILD_ITEMS.length,
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  itemListElement: BUILD_ITEMS.map((b, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: b.title,
    description: b.body,
  })),
};

const rivalListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Agencies and platforms ranking for manufacturing website design in the United States',
  description:
    'The vendors that currently appear on United States search results for manufacturing website design, with what each is strongest at.',
  numberOfItems: RIVALS.length,
  itemListElement: RIVALS.map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: r.domain,
    description: `${r.what}. ${r.strong}`,
  })),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

/** Single source of truth for the breadcrumb trail. Feeds BOTH the visible
 *  <Breadcrumbs> component and the BreadcrumbList JSON-LD below, so the two
 *  can never drift into showing a different path than the schema claims. */
const BREADCRUMB_ITEMS: BreadcrumbItem[] = [
  { name: 'Home', url: 'https://factoryjet.com' },
  { name: 'Services', url: 'https://factoryjet.com/services' },
  { name: 'Manufacturing Website Design', url: PAGE_URL },
];

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: BREADCRUMB_ITEMS.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
};

/* ─────────────────────────────────────────────────────────────────────────────
   Inline SVG helpers
───────────────────────────────────────────────────────────────────────────── */

function CheckCircle({ fill = GREEN_BRIGHT, size = 20 }: { fill?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 flex-shrink-0">
      <circle cx="10" cy="10" r="9" fill={fill} />
      <path d="M6 10.5l2.5 2.5L14 7" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function CrossCircle({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 flex-shrink-0">
      <circle cx="10" cy="10" r="9" fill="#D5453F" />
      <path d="M7 7l6 6M13 7l-6 6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────────────────────── */

export default function ManufacturingWebsiteDesignPage() {
  return (
    <>
      <script
        id="mwd-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        id="mwd-service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id="mwd-buildlist-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildListSchema) }}
      />
      <script
        id="mwd-rivals-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(rivalListSchema) }}
      />
      <script
        id="mwd-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        id="mwd-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <SiteHeader />

      <main style={{ backgroundColor: CREAM }}>
        <Breadcrumbs items={BREADCRUMB_ITEMS} />
        {/* ─── 1. HERO ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-6 py-16 md:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
            <div>
              <p className="fj-eyebrow">Manufacturing website design &middot; United States</p>
              <h1
                className="fj-display mt-5 font-bold text-fj-ink"
                style={{ fontSize: 'clamp(2.2rem, 4.8vw, 3.6rem)', lineHeight: 1.06, letterSpacing: '-0.03em' }}
              >
                Manufacturing website design{' '}
                <span style={{ color: ORANGE }}>for US manufacturers</span>
              </h1>
              <p
                className="mt-6 max-w-[545px] font-fj-body font-medium text-fj-neutral-600"
                style={{ fontSize: '1.125rem', lineHeight: 1.6 }}
              >
                FactoryJet is a manufacturing website design agency for US manufacturers, machine shops and
                industrial distributors. Your buyer is an engineer comparing tolerances. They arrive with a
                part, a material, a quantity and a date, and decide fast whether to keep you on the list.{' '}
                <b className="font-bold text-fj-ink">We build the site that answers them, then makes it easy to send you the print.</b>
              </p>
              <HeroInlineForm
                region="us"
                source="services_manufacturing_website_design_hero"
                submitLabel="Get a manufacturing site review"
              />
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href={CALENDLY}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-fj-body text-base font-semibold text-fj-ink transition-all hover:gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ outlineColor: ORANGE }}
                >
                  Talk to the founder
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/ecommerce-for-manufacturers"
                  className="font-fj-body text-[0.9375rem] font-semibold underline underline-offset-4"
                  style={{ color: ORANGE_DARK }}
                >
                  Need a dealer ordering portal instead?
                </Link>
              </div>
            </div>

            {/* Hero card (2026-12-05): the RFQ form drawn in code, replacing the stock
                photo. Every field, file format and routing label is taken from
                RFQ_FIELDS and BUILD_ITEMS 04 on this page; the input lines are
                decorative and aria-hidden, the facts stay as text. */}
            <div className="relative mx-auto w-full max-w-[560px]">
              <div
                className="rounded-[20px] border bg-white p-5 sm:p-7"
                style={{ borderColor: 'rgba(15,15,18,0.10)', boxShadow: '0 24px 48px -28px rgba(20,17,15,0.28)' }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-fj-mono text-[11px] uppercase tracking-[0.12em]" style={{ color: ORANGE_DARK }}>
                    An RFQ form built for prints
                  </span>
                  <span className="font-fj-mono text-[11px] text-fj-neutral-600">6 of the 10 fields we spec</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {[
                    { k: 'Part name or number', v: 'so a repeat job can be found again' },
                    { k: 'Quantity, and what kind', v: 'prototype batch or annual volume' },
                    { k: 'Material and grade', v: 'with a "not decided yet" option' },
                    { k: 'Critical tolerances', v: 'the one or two features that set the price' },
                    { k: 'Target date', v: 'a live programme or a budget exercise' },
                  ].map((row) => (
                    <li key={row.k}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="font-fj-body text-[0.875rem] font-bold text-fj-ink">{row.k}</span>
                        <span className="font-fj-mono text-[11px] text-fj-neutral-600">{row.v}</span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 block h-8 rounded-lg border"
                        style={{ borderColor: 'rgba(15,15,18,0.10)', background: CREAM }}
                      />
                    </li>
                  ))}
                </ul>
                <div
                  className="mt-4 rounded-xl border border-dashed p-4"
                  style={{ borderColor: ORANGE, background: PEACH }}
                >
                  <span className="font-fj-body text-[0.875rem] font-bold text-fj-ink">Drawing or model upload</span>
                  <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Accepted file formats">
                    {['STEP', 'IGES', 'DXF', 'DWG', 'PDF', 'Native CAD'].map((fmt) => (
                      <li
                        key={fmt}
                        className="rounded-md border bg-white px-2 py-0.5 font-fj-mono text-[11px] text-fj-ink"
                        style={{ borderColor: 'rgba(15,15,18,0.12)' }}
                      >
                        {fmt}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-fj-mono text-[11px] text-fj-neutral-600">
                    A size limit big enough for a real assembly
                  </p>
                </div>
                <div className="mt-4 border-t pt-4" style={{ borderColor: 'rgba(15,15,18,0.08)' }}>
                  <span className="font-fj-mono text-[11px] uppercase tracking-[0.12em] text-fj-neutral-600">
                    Routed by who is asking
                  </span>
                  <ul className="mt-2 grid grid-cols-3 gap-2">
                    {['Engineer', 'Buyer', 'Quality'].map((who) => (
                      <li
                        key={who}
                        className="rounded-lg border px-2 py-1.5 text-center font-fj-body text-[0.8125rem] font-semibold text-fj-ink"
                        style={{ borderColor: 'rgba(15,15,18,0.10)', borderLeft: `3px solid ${ORANGE}` }}
                      >
                        {who}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-4 font-fj-body text-[0.75rem] text-fj-neutral-600">
                  Selling online to dealers is a separate build. That lives on our{' '}
                  <Link href="/ecommerce-for-manufacturers" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
                    ecommerce for manufacturers
                  </Link>{' '}
                  page, and we keep the two apart on purpose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 2. ANSWER-FIRST ─────────────────────────────────────────── */}
        <section id="answer-first" className="pb-14 md:pb-16">
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <div
              className="rounded-2xl bg-white p-7 md:p-9"
              style={{ borderLeft: `5px solid ${ORANGE}`, boxShadow: '0 12px 34px rgba(20,18,12,0.06)' }}
            >
              <p className="font-fj-mono text-[11px] uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
                Short answer
              </p>
              <h2
                id="what-is-manufacturing-website-design"
                className="fj-display mt-3 text-[1.35rem] font-bold text-fj-ink"
                style={{ letterSpacing: '-0.02em' }}
              >
                What is manufacturing website design?
              </h2>
              <p className="mt-3 max-w-[900px] font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600">
                <b className="text-fj-ink">
                  Manufacturing website design is building a site for the engineers, buyers and quality
                  managers who decide whether your shop can make their part.
                </b>{' '}
                It presents capabilities as exact engineering tolerances and equipment specs. It captures RFQ packages with attached CAD prints. It delivers spec sheets instantly without requiring a phone call. It proves certifications with verified audit records.
              </p>
              <p className="mt-4 max-w-[900px] font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600">
                Manufacturer website design goes wrong when the site describes the company instead of
                answering the buyer. The capabilities page is one paragraph. The equipment list is a scanned document
                nobody can search. The contact form has no way to attach a drawing. Meanwhile the person
                reading it has three other suppliers open.
              </p>
              <p className="mt-4 max-w-[900px] font-fj-body text-[1.0625rem] leading-[1.7] text-fj-neutral-600">
                One boundary, stated up front. This page is about the marketing and specification site. If
                your dealers need to log in, see contract pricing and place repeat orders, that is a
                different system and it lives on our{' '}
                <Link href="/ecommerce-for-manufacturers" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
                  ecommerce for manufacturers
                </Link>{' '}
                page. Plenty of manufacturers need both eventually, almost nobody in the same build.
              </p>
            </div>
          </div>
        </section>

        {/* ─── 3. WHO IS ACTUALLY READING IT ───────────────────────────── */}
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
              Five readers, one page
            </p>
            <h2
              className="fj-display mt-3.5 max-w-[820px] font-bold text-fj-ink"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
            >
              Nobody reading your site is <span style={{ color: ORANGE }}>a general visitor</span>
            </h2>
            <p className="mt-4 max-w-[700px] font-fj-body font-medium text-fj-neutral-600" style={{ fontSize: '1.0625rem', lineHeight: 1.6 }}>
              Web design for manufacturers starts with who reads the site. Five distinct people land on a
              manufacturing website and they want five different things. Write
              for a vague audience and you satisfy none of them. Most agencies have never sat with a
              sourcing engineer while they shortlist suppliers.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {READERS.map((r) => (
                <div key={r.tag} className="rounded-2xl p-7" style={{ background: r.tint }}>
                  <span className="font-fj-mono text-[0.8125rem] font-bold" style={{ color: r.accent }}>
                    {r.tag}
                  </span>
                  <h3 className="fj-display mb-2 mt-2 text-[1.125rem] font-bold text-fj-ink" style={{ letterSpacing: '-0.015em' }}>
                    {r.title}
                  </h3>
                  <p className="font-fj-body text-[0.9062rem] font-medium leading-[1.6] text-fj-neutral-700">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 4. CAPABILITY PAGES (image + substance) ─────────────────── */}
        <section className="py-14 md:py-20" style={{ background: CREAM }}>
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-6 md:px-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative mx-auto w-full max-w-[520px]">
              <img
                src="/images/us/manufacturing-website-design/shop-floor.webp"
                alt="A machinist in safety glasses loading a machined aluminium part into a CNC lathe in a bright factory bay"
                width={1200}
                height={896}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-2xl border object-cover"
                style={{ borderColor: 'rgba(15,15,18,0.10)', boxShadow: '0 18px 44px rgba(20,18,12,0.09)' }}
              />
            </div>

            <div>
              <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
                The page that decides everything
              </p>
              <h2
                className="fj-display mt-3.5 font-bold text-fj-ink"
                style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
              >
                Put numbers where you would normally put{' '}
                <span style={{ color: ORANGE }}>adjectives</span>
              </h2>
              <p className="mt-4 font-fj-body font-medium text-fj-neutral-700" style={{ fontSize: '1.0625rem', lineHeight: 1.65 }}>
                A capability page saying you deliver precision to the highest standards tells a sourcing
                engineer nothing. They are matching your shop against a drawing. Give them the facts and you
                either win the shortlist slot or save everyone a week. Both beat being ignored.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  {
                    t: 'Processes, named the way people search them',
                    s: 'Five axis machining, Swiss turning, wire EDM, injection moulding, sheet metal fabrication, TIG welding, die casting, progressive stamping',
                  },
                  {
                    t: 'Envelope and capacity',
                    s: 'Machine travel, bar capacity, maximum part size, press tonnage, tank sizes',
                  },
                  {
                    t: 'Tolerances you hold in production',
                    s: 'Not the best number you ever achieved. The band you run at normally, which is what a designer plans against',
                  },
                  {
                    t: 'Materials by grade',
                    s: 'Aluminium 6061 and 7075, stainless 304, 316 and 17-4 PH, Inconel, titanium, PEEK, Delrin. Grades, not the word metals',
                  },
                  {
                    t: 'Quantities you are set up for',
                    s: 'Prototype, low volume, or production releases. Being clear here filters out the enquiries that waste your estimator’s week',
                  },
                  {
                    t: 'Inspection and secondary operations',
                    s: 'Coordinate measuring machines, optical comparators, anodising, passivation, heat treat, plating, powder coat',
                  },
                ].map((item) => (
                  <li key={item.t} className="flex items-start gap-3.5 rounded-2xl bg-white px-5 py-4">
                    <CheckCircle size={20} />
                    <div className="font-fj-body text-[0.9688rem] font-bold text-fj-ink">
                      {item.t}
                      <small className="mt-0.5 block font-fj-body text-[0.8125rem] font-medium text-fj-neutral-600">
                        {item.s}
                      </small>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-fj-body text-[0.9062rem] leading-[1.6] text-fj-neutral-700">
                One more thing worth publishing: a downloadable capability statement, the one page summary
                with your core competencies, industry codes and registrations on it. Government and large
                prime buyers ask for it constantly, and having it ready is the difference between being in
                the file and being forgotten.
              </p>
            </div>
          </div>
        </section>

        {/* ─── 5. LISTICLE: TWELVE THINGS ──────────────────────────────── */}
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
              The build checklist
            </p>
            <h2
              className="fj-display mt-3.5 max-w-[840px] font-bold text-fj-ink"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
            >
              Twelve things a manufacturing website needs that{' '}
              <span style={{ color: ORANGE }}>a normal business site does not</span>
            </h2>
            <p className="mt-4 max-w-[700px] font-fj-body font-medium text-fj-neutral-600" style={{ fontSize: '1.0625rem', lineHeight: 1.6 }}>
              Take this list to whoever is quoting your rebuild, including us. If a proposal covers the first
              two and skips the rest, you are buying a brochure with a factory photograph on it.
            </p>

            <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {BUILD_ITEMS.map((b) => (
                <li
                  key={b.n}
                  className="flex flex-col rounded-2xl border p-6"
                  style={{ borderColor: 'rgba(15,15,18,0.09)', background: CREAM }}
                >
                  <span className="font-fj-mono text-[0.8125rem] font-bold" style={{ color: ORANGE_DARK }}>
                    {b.n}
                  </span>
                  <h3 className="fj-display mt-2 text-[1.075rem] font-bold text-fj-ink" style={{ letterSpacing: '-0.015em' }}>
                    {b.title}
                  </h3>
                  <p className="mt-2.5 font-fj-body text-[0.9062rem] leading-[1.6] text-fj-neutral-600">{b.body}</p>
                </li>
              ))}
            </ol>

            <p className="mt-8 max-w-[860px] font-fj-body text-[0.9375rem] leading-[1.65] text-fj-neutral-700">
              Items eleven and twelve are where our{' '}
              <Link href="/services/web-design" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
                web design
              </Link>{' '}
              and{' '}
              <Link href="/services/ai-seo" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
                AI SEO
              </Link>{' '}
              work meet. Most industrial marketing agencies file a ticket and wait for someone else&rsquo;s
              developer. We build the site, so the fix ships. If you sell software or services to businesses
              rather than parts, our{' '}
              <Link href="/services/b2b-website-design" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
                B2B website design
              </Link>{' '}
              service covers buying committees and procurement review instead.
            </p>
          </div>
        </section>

        {/* ─── 6. RFQ FORMS ────────────────────────────────────────────── */}
        <section className="py-14 md:py-20" style={{ background: CREAM }}>
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
              The form is the product
            </p>
            <h2
              className="fj-display mt-3.5 max-w-[820px] font-bold text-fj-ink"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
            >
              A contact form is not <span style={{ color: ORANGE }}>an RFQ form</span>
            </h2>
            <p className="mt-4 max-w-[760px] font-fj-body font-medium text-fj-neutral-600" style={{ fontSize: '1.0625rem', lineHeight: 1.6 }}>
              Everywhere else in marketing, the rule is fewer fields. Manufacturing is the exception. A buyer
              sending a drawing expects real questions, and a request that arrives without quantity, material
              or date costs your estimator two emails before they can start. Ask properly and quote faster.
            </p>

            <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {RFQ_FIELDS.map((f) => (
                  <div
                    key={f.field}
                    className="rounded-2xl border bg-white p-5"
                    style={{ borderColor: 'rgba(15,15,18,0.09)' }}
                  >
                    <h3 className="font-fj-body text-[0.9375rem] font-bold text-fj-ink">{f.field}</h3>
                    <p className="mt-1.5 font-fj-body text-[0.8438rem] leading-[1.55] text-fj-neutral-700">{f.why}</p>
                  </div>
                ))}
              </div>

              <div>
                <img
                  src="/images/us/manufacturing-website-design/rfq-desk.webp"
                  alt="A procurement engineer at a desk comparing a printed technical drawing with a supplier product page on a laptop, with calipers and a machined bracket on the desk"
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-2xl border object-cover"
                  style={{ borderColor: 'rgba(15,15,18,0.10)', boxShadow: '0 18px 44px rgba(20,18,12,0.09)' }}
                />
                <div className="mt-6 rounded-2xl p-6" style={{ background: PEACH }}>
                  <h3 className="fj-display text-[1.125rem] font-bold text-fj-ink">Three ways RFQ forms break</h3>
                  <ul className="mt-4 space-y-3">
                    {[
                      'The upload limit is too small for a real assembly file, so the enquiry dies at the last step',
                      'Everything routes to one inbox, so an engineering question waits behind a newsletter',
                      'Nobody promises a response time, so the buyer sends the drawing to four other shops',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-3 font-fj-body text-[0.9062rem] font-medium leading-[1.55] text-fj-neutral-700">
                        <CrossCircle size={18} /> {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 7. MID-PAGE CTA ─────────────────────────────────────────── */}
        <section className="py-12 md:py-14" style={{ background: STEEL_SOFT }}>
          <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-6 px-6 md:px-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[680px]">
              <h2
                className="fj-display font-bold text-fj-ink"
                style={{ fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', lineHeight: 1.12, letterSpacing: '-0.02em' }}
              >
                Want to know why your site is not producing requests for quote?
              </h2>
              <p className="mt-3 font-fj-body text-[1rem] leading-[1.6] text-fj-neutral-700">
                Send us the address. We will look at your capability pages, your quote form, how your
                technical documents are published and how you load on a phone, then tell you the three
                things to fix first.
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap items-center gap-4">
              <ModalCTAButton label="Get a site review" region="us" modalVariant="default" btnVariant="primary-light" />
              <Link
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="font-fj-body text-[0.9375rem] font-semibold underline underline-offset-4"
                style={{ color: ORANGE_DARK }}
              >
                Or book a call
              </Link>
            </div>
          </div>
        </section>

        {/* ─── 8. THE SPLIT (no cannibalisation, stated plainly) ───────── */}
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
              Two different builds
            </p>
            <h2
              className="fj-display mt-3.5 max-w-[820px] font-bold text-fj-ink"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
            >
              A marketing site and a dealer portal are{' '}
              <span style={{ color: ORANGE }}>not the same project</span>
            </h2>
            <p className="mt-4 max-w-[760px] font-fj-body font-medium text-fj-neutral-600" style={{ fontSize: '1.0625rem', lineHeight: 1.6 }}>
              Manufacturers ask for a new website and mean one of two very different things: a B2B
              manufacturing website that wins RFQs, or an ordering portal for dealers. Getting it wrong
              is expensive, so here is the split in plain terms. We build both.
            </p>

            <div className="mt-10 overflow-x-auto rounded-2xl border" style={{ borderColor: 'rgba(15,15,18,0.10)' }}>
              <table className="w-full min-w-[760px] border-collapse text-left">
                <caption className="sr-only">
                  A manufacturer marketing and specification website compared against a dealer ordering
                  portal, across audience, action, content, pricing and systems.
                </caption>
                <thead>
                  <tr style={{ background: PEACH }}>
                    <th scope="col" className="p-4 font-fj-body text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-fj-ink">
                      What you are comparing
                    </th>
                    <th scope="col" className="p-4 font-fj-body text-[0.8125rem] font-bold uppercase tracking-[0.06em]" style={{ color: ORANGE_DARK }}>
                      Marketing and spec site
                    </th>
                    <th scope="col" className="p-4 font-fj-body text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-fj-ink">
                      Dealer ordering portal
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {SPLIT_ROWS.map((row, i) => (
                    <tr key={row.label} style={{ background: i % 2 === 1 ? CREAM : '#FFFFFF' }}>
                      <th
                        scope="row"
                        className="border-t p-4 font-fj-body text-[0.875rem] font-bold text-fj-ink"
                        style={{ borderColor: 'rgba(15,15,18,0.08)' }}
                      >
                        {row.label}
                      </th>
                      <td
                        className="border-t p-4 font-fj-body text-[0.875rem] font-medium text-fj-ink"
                        style={{ borderColor: 'rgba(15,15,18,0.08)', background: i % 2 === 1 ? '#F3F8F5' : GREEN_SOFT }}
                      >
                        {row.here}
                      </td>
                      <td className="border-t p-4 font-fj-body text-[0.875rem] text-fj-neutral-700" style={{ borderColor: 'rgba(15,15,18,0.08)' }}>
                        {row.there}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 max-w-[860px] font-fj-body text-[0.9375rem] leading-[1.65] text-fj-neutral-700">
              If the second column is what you actually need, go to{' '}
              <Link href="/ecommerce-for-manufacturers" className="font-semibold underline underline-offset-2" style={{ color: ORANGE_DARK }}>
                ecommerce for manufacturers
              </Link>
              , which covers dealer portals, B2B ecommerce for distributors, contract pricing, bulk ordering,
              EDI and integration with the system that runs your plant. Most manufacturers build the marketing site first and add the
              portal later.
            </p>
          </div>
        </section>

        {/* ─── 9. COMPARISON: WHO ELSE DOES THIS ───────────────────────── */}
        <section className="py-14 md:py-20" style={{ background: CREAM }}>
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
              Who else you are looking at
            </p>
            <h2
              className="fj-display mt-3.5 max-w-[820px] font-bold text-fj-ink"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
            >
              Who else offers <span style={{ color: ORANGE }}>web design for manufacturers</span>
            </h2>
            <p className="mt-4 max-w-[780px] font-fj-body font-medium text-fj-neutral-600" style={{ fontSize: '1.0625rem', lineHeight: 1.6 }}>
              If you are choosing a manufacturing website design company, start with this table. We pulled the live United States results for
              this query in August 2026. Here is who shows up, what each is good at, and where we sit.
              Several of them are strong.
            </p>

            <div className="mt-10 overflow-x-auto rounded-2xl border" style={{ borderColor: 'rgba(15,15,18,0.10)' }}>
              <table className="w-full min-w-[900px] border-collapse text-left">
                <caption className="sr-only">
                  Vendors ranking for manufacturing website design in the United States, with what each is
                  strongest at and who each suits.
                </caption>
                <thead>
                  <tr style={{ background: PEACH }}>
                    <th scope="col" className="p-4 font-fj-body text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-fj-ink">
                      Who
                    </th>
                    <th scope="col" className="p-4 font-fj-body text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-fj-ink">
                      What they are
                    </th>
                    <th scope="col" className="p-4 font-fj-body text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-fj-ink">
                      Strongest at
                    </th>
                    <th scope="col" className="p-4 font-fj-body text-[0.8125rem] font-bold uppercase tracking-[0.06em] text-fj-ink">
                      Best fit if
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {RIVALS.map((r, i) => {
                    const isUs = r.domain.startsWith('factoryjet');
                    return (
                      <tr key={r.domain} style={{ background: isUs ? GREEN_SOFT : i % 2 === 1 ? CREAM : '#FFFFFF' }}>
                        <th
                          scope="row"
                          className="border-t p-4 font-fj-mono text-[0.8125rem] font-bold text-fj-ink"
                          style={{ borderColor: 'rgba(15,15,18,0.08)' }}
                        >
                          {r.domain}
                        </th>
                        <td className="border-t p-4 font-fj-body text-[0.875rem] font-medium text-fj-ink" style={{ borderColor: 'rgba(15,15,18,0.08)' }}>
                          {r.what}
                        </td>
                        <td className="border-t p-4 font-fj-body text-[0.875rem] text-fj-neutral-700" style={{ borderColor: 'rgba(15,15,18,0.08)' }}>
                          {r.strong}
                        </td>
                        <td className="border-t p-4 font-fj-body text-[0.875rem] text-fj-neutral-700" style={{ borderColor: 'rgba(15,15,18,0.08)' }}>
                          {r.fit}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 font-fj-body text-[0.8125rem] text-fj-neutral-600">
              Scroll the table sideways on smaller screens. Positions and descriptions were taken from live
              United States results and the vendors&rsquo; own published pages on August 12, 2026.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-2xl p-7 md:p-8" style={{ background: GREEN_SOFT }}>
                <h3 className="fj-display text-[1.25rem] font-bold text-fj-ink">Where we are strong</h3>
                <ul className="mt-5 space-y-3.5">
                  {[
                    'We build the dealer ordering side too, so phase two does not mean finding a new vendor and re-explaining your business',
                    'Getting named inside AI answer engines is a target we design for, not a side effect we hope for',
                    'We will tell you when the problem is your capability content rather than your website',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3 font-fj-body text-[0.9375rem] font-medium leading-[1.55] text-fj-ink">
                      <CheckCircle size={18} /> {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border p-7 md:p-8" style={{ borderColor: 'rgba(15,15,18,0.12)' }}>
                <h3 className="fj-display text-[1.25rem] font-bold text-fj-ink">Where we honestly stand</h3>
                <ul className="mt-5 space-y-3.5">
                  {[
                    'We are not manufacturing only. If your single criterion is a vendor who works on nothing but machine shops, MFG Empire fits better',
                    'We are not a directory. We cannot put you in front of buyers already browsing a supplier platform',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3 font-fj-body text-[0.9375rem] font-medium leading-[1.55] text-fj-neutral-700">
                      <CrossCircle size={18} /> {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 font-fj-body text-[0.9062rem] leading-[1.6] text-fj-neutral-700">
                  We would rather lose a project to a vendor who suits you better than win one by overstating
                  what we have done.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 10. CITATIONS ───────────────────────────────────────────── */}
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
              Check us against the source
            </p>
            <h2
              className="fj-display mt-3.5 max-w-[780px] font-bold text-fj-ink"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
            >
              Where the claims on this page <span style={{ color: ORANGE }}>come from</span>
            </h2>
            <p className="mt-4 max-w-[740px] font-fj-body font-medium text-fj-neutral-600" style={{ fontSize: '1.0625rem', lineHeight: 1.6 }}>
              Three primary sources sit behind the specific claims above. Open them yourself before you
              hire anybody, including us.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  src: 'Nielsen Norman Group',
                  title: 'What a spec page must state',
                  body:
                    'Their guidelines for business to business product specification pages name five attribute groups to publish, including tolerances and durability, meaning the allowed deviation from listed specs. Vague or incomplete spec pages push users into calling support or leaving entirely.',
                  href: 'https://www.nngroup.com/articles/b2b-specs/',
                },
                {
                  src: 'US Code of Federal Regulations',
                  title: 'What counts as export controlled data',
                  body:
                    'The arms export regulations define technical data to include blueprints, drawings, photographs, plans and documentation required to make a defence article, while explicitly excluding basic marketing information on function or purpose and general system descriptions.',
                  href: 'https://www.ecfr.gov/current/title-22/section-120.33',
                },
                {
                  src: 'Google, web.dev',
                  title: 'The speed threshold you are judged on',
                  body:
                    'Google states that sites should aim for a largest contentful paint of 2.5 seconds or less, measured at the 75th percentile of page loads and split by mobile and desktop.',
                  href: 'https://web.dev/articles/lcp',
                },
              ].map((c) => (
                <div key={c.href} className="flex flex-col rounded-2xl border p-6" style={{ borderColor: 'rgba(15,15,18,0.09)', background: CREAM }}>
                  <span className="font-fj-mono text-[10px] uppercase tracking-[0.1em] text-fj-neutral-600">{c.src}</span>
                  <h3 className="fj-display mt-2 text-[1.075rem] font-bold text-fj-ink" style={{ letterSpacing: '-0.015em' }}>
                    {c.title}
                  </h3>
                  <p className="mt-2.5 flex-1 font-fj-body text-[0.9062rem] leading-[1.6] text-fj-neutral-700">{c.body}</p>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-fj-body text-[0.8125rem] font-bold underline underline-offset-4"
                    style={{ color: ORANGE_DARK }}
                  >
                    Read the source <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              ))}
            </div>

            <p className="mt-8 max-w-[860px] font-fj-body text-[0.9375rem] leading-[1.65] text-fj-neutral-700">
              Search volume and keyword difficulty in our planning for this page come from DataForSEO,
              United States, pulled August 2026. Export control rules change and are enforced against your
              specific situation, so treat the regulation and your export compliance adviser as the
              authority, not a web agency.
            </p>
          </div>
        </section>

        {/* ─── 11. WHO YOU WORK WITH ───────────────────────────────────── */}
        <section className="py-14 md:py-20" style={{ background: STEEL_SOFT }}>
          <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-6 md:px-8 lg:grid-cols-[1.06fr_0.94fr]">
            <div>
              <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: STEEL }}>
                Who you actually work with
              </p>
              <h2
                className="fj-display mt-3.5 font-bold text-fj-ink"
                style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
              >
                Same discipline as the shop floor: <span style={{ color: ORANGE_DARK }}>the details decide it</span>
              </h2>
              <p className="mt-4 font-fj-body font-medium text-fj-neutral-700" style={{ fontSize: '1.0625rem', lineHeight: 1.65 }}>
                A part fails at the feature nobody checked, not in the middle of a clean surface. Websites are
                the same. Manufacturing sites lose on the unglamorous joins: a quote form that cannot take a
                large file, a specification stuck inside a PDF, a certificate page with logos and no
                documents. We work the joins.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  { t: 'Founder led', s: 'Bhavesh Barot scopes the work, does the analysis and stays on the calls' },
                  { t: 'Design, build and search in one team', s: 'Fixes ship rather than queueing behind another vendor' },
                  { t: 'No invented numbers, ever', s: 'No fabricated case studies, no borrowed testimonials, no guaranteed rankings' },
                ].map((item) => (
                  <li key={item.t} className="flex items-start gap-3.5 rounded-2xl bg-white px-5 py-4">
                    <CheckCircle size={20} fill={STEEL} />
                    <div className="font-fj-body text-[0.9688rem] font-bold text-fj-ink">
                      {item.t}
                      <small className="mt-0.5 block font-fj-body text-[0.8125rem] font-medium text-fj-neutral-600">
                        {item.s}
                      </small>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-fj-mono text-[0.78rem] text-fj-neutral-600">
                Reviewed &amp; updated {REVIEWED_DATE} &middot; Bhavesh Barot, Founder, FactoryJet
              </p>
              <div className="mt-6">
                <ModalCTAButton label="Talk to the Founder" region="us" modalVariant="default" btnVariant="primary-light" />
              </div>
            </div>

            <div className="rounded-2xl bg-white p-7 md:p-8">
              <h3 className="fj-display text-[1.25rem] font-bold text-fj-ink">When we are the wrong choice</h3>
              <ul className="mt-5 space-y-3.5">
                {[
                  'You want a one page site with a photograph and a phone number. A freelancer is faster',
                  'You need the dealer ordering portal first and the marketing site is fine. Start on the commerce page',
                  'Nobody on your side can supply tolerances, machine lists or certificates. We cannot invent them',
                  'You want a rebuild with no plan for who answers a request for quote',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 font-fj-body text-[0.9375rem] font-medium leading-[1.55] text-fj-neutral-700">
                    <CrossCircle size={18} /> {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── 12. RELATED SERVICES ────────────────────────────────────── */}
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1180px] px-6 md:px-8">
            <p className="font-fj-mono text-[12px] font-medium uppercase tracking-[0.13em]" style={{ color: ORANGE_DARK }}>
              Where to go next
            </p>
            <h2
              className="fj-display mt-3.5 max-w-[700px] font-bold text-fj-ink"
              style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)', lineHeight: 1.07, letterSpacing: '-0.025em' }}
            >
              Related <span style={{ color: ORANGE }}>services</span>
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  label: 'Ecommerce for manufacturers',
                  href: '/ecommerce-for-manufacturers',
                  desc: 'The other half. Dealer portals, contract pricing, bulk ordering, EDI, punchout and ERP integration.',
                },
                {
                  label: 'Web design',
                  href: '/services/web-design',
                  desc: 'The general service. Same team, same speed standards, outside manufacturing.',
                },
                {
                  label: 'AI search and SEO',
                  href: '/services/ai-seo',
                  desc: 'Ongoing search work, and getting named inside ChatGPT, Perplexity and Google AI Overviews when a sourcing engineer asks who can make a part.',
                },
                {
                  label: 'SEO audit',
                  href: '/services/seo-audit',
                  desc: 'What is broken, before you commit to a rebuild. A prioritised fix list.',
                },
                {
                  label: 'B2B ecommerce',
                  href: '/b2b-ecommerce',
                  desc: 'The wider B2B practice, manufacturing ecommerce included: trade accounts, wholesale ordering and buyer portals across industries.',
                },
                {
                  label: 'Manufacturing AI agents',
                  href: '/services/manufacturing-ai-agents',
                  desc: 'Agents that read RFQs and drawings, draft quotes, and write approved drafts into NetSuite, SAP or Epicor.',
                },
              ].map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="flex min-h-[168px] flex-col rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1"
                  style={{ border: '1px solid rgba(15,15,18,0.10)', background: CREAM }}
                >
                  <h3 className="fj-display text-[1.15rem] font-bold text-fj-ink" style={{ letterSpacing: '-0.015em' }}>
                    {svc.label}
                  </h3>
                  <p className="mt-2 flex-1 font-fj-body text-[0.9062rem] leading-[1.55] text-fj-neutral-600">
                    {svc.desc}
                  </p>
                  <span className="mt-5 font-fj-body text-[0.8125rem] font-bold" style={{ color: ORANGE_DARK }}>
                    Explore &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 13. FAQ ─────────────────────────────────────────────────── */}
        <FAQ
          eyebrow="Manufacturing website design FAQ"
          headline="The questions manufacturers actually search"
          lead="Answers on what a manufacturing website should include, how to publish specs and CAD files, how to present certifications, and what AI can and cannot build for you. If yours is not here, send a short brief and we usually reply within one business day."
          categories={FAQ_CATEGORIES}
          items={FAQ_ITEMS}
        />

        {/* ─── 14. FINAL CTA (the one dark section) ────────────────────── */}
        <FinalCTA
          variant="dark"
          eyebrow="BEFORE THE NEXT QUOTING SEASON"
          headline="Find out why your website is not producing requests for quote"
          sub="Send us your address and we will review it the way a sourcing engineer would. Can we tell what you make, what you can hold to, and how to send you a drawing? We will come back with the three things to fix first."
          primaryCta={{ label: 'Talk to the Founder', modal: true, region: 'us' }}
          secondaryCta={{ label: 'See ecommerce for manufacturers', href: '/ecommerce-for-manufacturers' }}
          objectionHandler="Founder-led. No invented case studies, no guaranteed rankings, and you own the site and the content."
        />
      </main>

      <SiteFooter linkColumns={US_FOOTER_COLUMNS} />
    </>
  );
}
