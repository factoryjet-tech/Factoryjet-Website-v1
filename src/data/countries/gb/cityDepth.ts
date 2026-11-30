/**
 * Per-city depth content for the 15 dynamic /uk/{city} roots.
 *
 * WHY THIS EXISTS, AND WHY IT IS NOT TEMPLATE PROSE
 *
 * The city hub renders from one template. Anything written in that template is
 * duplicated across all 15 pages, which is the exact shape that got the 90
 * /uk/{city}/{service} doorway pages retired on 2026-08-03 (620 words each,
 * differing in 26 words out of 620). Adding shared paragraphs to reach a word
 * count would rebuild that problem one tier up.
 *
 * So depth is added as DATA, not as copy. Every field below is specific to the
 * city and could not be swapped with another city's without becoming wrong.
 *
 * FACTUAL STANDARD: only well-established, checkable facts. Real universities,
 * real districts, real neighbouring towns, real sector characteristics. No
 * invented statistics, no client claims, no performance numbers. If something
 * could not be verified from general knowledge of the city it was left out
 * rather than guessed. `keyStats` and `avgAgencyPricing` already live in the
 * per-city JSON and are not duplicated here.
 *
 * WRITING RULES (docs/AI-SEO-RULEBOOK.md Tier A rule 6, PRODUCT.md):
 * no em dashes, plain register, no pricing, no fabricated metrics, no
 * geo-cheap framing, never claim we "run" a client's store.
 */

export interface CityDepth {
  /** Real surrounding towns and districts a business here would also serve. */
  servingAreas: string[]
  /** Real higher-education institutions in or adjacent to the city. */
  institutions: string[]
  /** Real commercial districts, distinct from the residential areas in cityAreas. */
  businessDistricts: string[]
  /** One paragraph on what actually characterises this local market. */
  marketNote: string
  /** One paragraph on what local search looks like here specifically. */
  searchNote: string
  /** Per-sector notes. Keys should match entries in the city's primaryIndustries. */
  sectorNotes: { sector: string; note: string }[]
  /** Project shapes that recur in this city, given its economy. */
  commonProjects: { title: string; note: string }[]
  /**
   * Optional per-city rewrites of template prose. Set only where Google flagged a
   * city root as a near-duplicate (Plymouth, "Crawled, not indexed", 2026-11-07).
   * Every field falls back to the shared template text when absent, so cities
   * without `copy` render exactly as before. `faqAnswers` is keyed by the rendered
   * question text; the visible FAQ and FAQPage schema both read the merged array.
   */
  /**
   * Optional search-led section, rendered directly under the proof block. Set only
   * where Search Console shows Google already testing the city root for a service
   * cluster (Cardiff: 5,601 impressions in 90 days, almost all "seo cardiff"
   * variants, UK copy audit 30 Nov 2026). Cities without `seo` render no section.
   */
  seo?: {
    includedTitle: string
    includedLead: string
    included: { item: string; covers: string }[]
    topics: { title: string; body: string; link?: { href: string; label: string } }[]
    chooseTitle: string
    chooseLead: string
    checks: { title: string; note: string }[]
    chooseClose: string
  }
  /**
   * Optional ecommerce section, rendered after "Projects that come up most". Set
   * only where Search Console shows ecommerce queries holding the city root's
   * better positions (Hull, UK copy Wave 2, 30 Nov 2026). Cities without
   * `stores` render no section.
   */
  stores?: {
    title: string
    lead: string
    items: { title: string; note: string }[]
    links: { href: string; label: string }[]
  }
  /**
   * Optional extra search-led sections, rendered after `stores` in array order.
   * Set only where Search Console shows a specific query the page already holds
   * (Glasgow startups, Chandlers Ford, Bristol B2B: UK copy Wave 3, 30 Nov 2026).
   * `ordered` renders the items as a numbered list (a phased plan). Cities
   * without `sections` render nothing extra.
   */
  sections?: {
    id: string
    title: string
    lead: string
    items: { title: string; note: string }[]
    ordered?: boolean
    links?: { href: string; label: string }[]
  }[]
  copy?: {
    /** Heading for the "Towns and areas near {city}" section (Wave 3). */
    catchmentTitle?: string
    /** Metadata and headline overrides (Cardiff, SEO-led since 30 Nov 2026). */
    metaTitle?: string
    metaDescription?: string
    h1?: string
    answerFirstHeadline?: string
    midCtaHeadline?: string
    midCtaLabel?: string
    faqTitle?: string
    /** City-only questions, rendered before the shared 20 in the FAQ and schema. */
    extraFaqs?: { q: string; a: string }[]
    heroLead?: string
    answerFirstNote?: string
    termsLead?: string
    competitorsLead?: string
    employersLead?: string
    districtsLead?: string
    areasLead?: string
    catchmentLead?: string
    institutionsLead?: string
    midCtaSub?: string
    faqAnswers?: Record<string, string>
  }
}

export const CITY_DEPTH: Record<string, CityDepth> = {
  brighton: {
    servingAreas: ['Hove', 'Shoreham-by-Sea', 'Lewes', 'Worthing', 'Newhaven', 'Burgess Hill', 'Haywards Heath'],
    institutions: ['University of Brighton', 'University of Sussex', 'Brighton and Sussex Medical School'],
    businessDistricts: ['New England Quarter', 'Preston Road', 'North Laine', 'Brighton Seafront offices'],
    marketNote: 'Brighton has an unusually high concentration of small creative and digital firms for a city its size, and a lot of them are one to ten people. That shapes the buying pattern: founders make the decision themselves, they have seen a lot of agency work, and they can tell a real build from a theme. The flip side is that competition for attention is high and a generic site disappears quickly.',
    searchNote: 'Brighton search is split between locals and a large visitor population, so the same term can carry very different intent depending on the season. Hospitality and retail see sharp seasonal swings; professional services do not. It is worth separating the two in a keyword plan rather than treating the city as one audience.',
    sectorNotes: [
      { sector: 'Creative Industries', note: 'Design, film and music businesses cluster here, and they judge a website on craft. Portfolio structure and image performance matter more than they would elsewhere.' },
      { sector: 'Technology & Digital', note: 'A dense small-agency and SaaS scene, much of it remote-first. Sites tend to need clear positioning and a fast path to a conversation rather than a long brochure.' },
      { sector: 'Tourism & Hospitality', note: 'Booking and enquiry flows carry the revenue. Mobile performance on a poor seafront signal is a real constraint, not a theoretical one.' },
      { sector: 'Professional Services', note: 'Solicitors, accountants and consultancies competing on trust. Clear service pages and honest credentials do more than visual flourish.' },
    ],
    commonProjects: [
      { title: 'Studio and agency portfolio sites', note: 'Image-heavy work where load time and art direction have to coexist.' },
      { title: 'Booking flows for hospitality', note: 'Availability, deposits and confirmation email, working properly on a phone.' },
      { title: 'Independent retail stores', note: 'Small catalogues where the brand does the selling.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'hove',
      title: 'Web design for Hove businesses',
      lead: 'Web design for Hove businesses works the same way as for Brighton: one written scope, a fixed price per phase, and code you own. Brighton and Hove is one city council area, but buyers search the two names separately, so a Hove firm needs pages that actually say Hove. What that looks like in practice:',
      items: [
        {
          title: 'Both names on the page',
          note: 'Service pages, titles and the contact section name Hove as well as Brighton, so someone searching "web design hove" or "web agency hove" lands on a page written for them.'
        },
        {
          title: 'Church Road, George Street and Blatchington Road traders',
          note: 'Opening hours, menus, offers and stock that the owner updates in minutes, with the Google Business Profile link kept in step with the site.'
        },
        {
          title: 'Offices around Palmeira Square and Hove station',
          note: 'Solicitors, accountants and lettings agents get team pages with registration details where clients look for them, and enquiry forms that reach the right person first time.'
        },
        {
          title: 'Portslade, Hangleton and Shoreham Port trades',
          note: 'Builders, engineers and trade units need quote forms and pages for each area they cover more than visual polish. These sites are short, fast on a phone and easy to extend.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/shopify-development',
          label: 'Shopify development'
        },
        {
          href: '/uk/local-seo',
          label: 'Local SEO'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Brighton & Hove | Fixed Price | FactoryJet',
      metaDescription: 'Web design for Brighton and Hove firms: custom websites and Shopify stores, UK cost ranges explained, a fixed price per phase, and you own the code.',
      h1: 'Web design in Brighton and Hove, fixed price per phase',
      heroLead: 'Web design in Brighton and Hove for shops, studios, hospitality and professional firms: custom websites and Shopify stores, built from a written scope. You get a fixed price per phase and you own the code.',
      extraFaqs: [
        {
          q: 'How much does website design cost in Brighton and Hove?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, and said most UK businesses pay £3,000 to £6,000 for a professionally built website (read 30 November 2026). It listed ecommerce sites at £5,000 to £20,000 or more. These are UK figures; we found no Brighton-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'Can you build a Shopify store for a Brighton or Hove retailer?',
          a: 'Yes. Shopify suits most independent Brighton and Hove retailers with a small or mid-sized catalogue, because the owner can run products, payments and delivery without a developer. A store build covers the theme or a custom design, product import, payments, delivery rates and order emails, tested on a phone before launch. Larger catalogues or trade pricing get scoped separately.'
        },
        {
          q: 'Do you offer website support or retainers in Brighton?',
          a: 'Support after launch is optional, and there is no monthly minimum. The build is a fixed-price project agreed in writing, with defects fixed inside the build price for a cover period agreed before work starts. After that, each change is quoted and approved before we start, so you only pay for work you asked for. If you would rather run the site yourself, you get the training and notes to do that.'
        },
        {
          q: 'Who is the top digital agency in Brighton?',
          a: 'The top agency for you is the one whose verified reviews, live sites and contract terms you can check before you sign. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. When you read "top digital agency Brighton" lists, check whether firms paid to appear and who owns the code at the end.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Brighton businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  bristol: {
    servingAreas: ['Bath', 'Portishead', 'Clevedon', 'Thornbury', 'Keynsham', 'Nailsea', 'Yate'],
    institutions: ['University of Bristol', 'University of the West of England', 'SGS College'],
    businessDistricts: ['Temple Quay', 'Harbourside', 'Aztec West', 'Bristol Business Park'],
    marketNote: 'Bristol carries genuine engineering weight, with aerospace and defence supply chains running out to Filton and beyond, alongside one of the larger creative and media clusters outside London. The result is two quite different buyer types in one city: technical firms that want precision and evidence, and creative firms that want craft.',
    searchNote: 'Bristol is competitive enough that broad head terms are slow going, but the city is geographically spread and area-level terms work well. Businesses serving Bath or the north fringe often do better targeting those explicitly than fighting for a single city-wide term.',
    // 2026-11-30 (UK copy Wave 3): sectors rewritten to fit Bristol's B2B base
    // (Filton aerospace supply chain, silicon design, Temple Quay professional
    // firms, wholesale and distribution on the M4 and M5) instead of the generic
    // "brochure sites, stores, booking flows" list.
    sectorNotes: [
      { sector: 'Aerospace & Defence', note: 'Supply-chain firms around Filton selling to a small number of large primes. The site is a credibility document, not a lead funnel: approvals, capability and technical detail matter most.' },
      { sector: 'Semiconductors & Software', note: 'Real depth in chip design and software. Buyers here read the technical detail, and documentation quality often matters as much as the marketing pages.' },
      { sector: 'Professional & Financial Services', note: 'Law, accountancy, insurance and consultancy firms around Temple Quay and the city centre, competing on trust. Clear service pages and verifiable credentials do the work.' },
      { sector: 'Wholesale & Distribution', note: 'Distributors and manufacturers on the M4 and M5 corridors selling to trade buyers. Account pricing and reordering online matter more than a public shop window.' },
      { sector: 'Creative & Media', note: 'Film, animation, natural history and broadcast production. Work is won on portfolio, so image quality and page speed have to be balanced deliberately.' },
    ],
    commonProjects: [
      { title: 'Technical B2B sites for supply-chain firms', note: 'Capability, accreditation and contact, without marketing noise.' },
      { title: 'Trade ordering for distributors', note: 'Account customers reordering at their own prices instead of by email.' },
      { title: 'Multi-site service businesses', note: 'One brand covering Bristol, Bath and the surrounding towns.' },
    ],
    // Every price was re-read on 30 Nov 2026:
    //   Whito  https://whito.co.uk/research/website-design-costs-uk/
    sections: [
      {
        id: 'b2b',
        title: 'B2B web design in Bristol',
        lead: 'B2B web design in Bristol means building a site a procurement buyer or engineer can check in minutes. FactoryJet builds B2B websites and trade stores for Bristol suppliers, distributors and manufacturers, from the Filton aerospace supply chain to wholesalers on the M4 and M5. A B2B site here usually has to show:',
        items: [
          { title: 'Capability and approvals', note: 'Processes, materials, tolerances and the accreditations a buyer has to tick off, each easy to find and easy to verify.' },
          { title: 'Specification downloads', note: 'Datasheets and spec sheets as clean pages and PDFs, so an engineer can forward them inside their own business.' },
          { title: 'Trade login and account pricing', note: 'Customers log in, see their own prices and reorder without an email chain. The GPSUK trade storefront works this way.' },
          { title: 'Links to your ERP', note: 'Stock, pricing and orders read from the system you already run, so the website never holds a second, conflicting copy.' },
        ],
        links: [
          { href: '/uk/b2b-ecommerce', label: 'B2B ecommerce in the UK' },
          { href: '/case-studies/gpsuk-promotional-products', label: 'The GPSUK trade storefront' },
          { href: 'https://whito.co.uk/research/website-design-costs-uk/', label: 'UK website cost ranges (Whito)' },
        ],
      },
    ],
    copy: {
      metaTitle: 'Web Design Bristol | B2B and Ecommerce Websites | FactoryJet',
      metaDescription: 'B2B and ecommerce websites for Bristol firms, from aerospace suppliers to distributors. UK price ranges explained, written scope and a fixed price per phase.',
      h1: 'B2B and ecommerce web design for Bristol businesses',
      heroLead: 'Web design for Bristol businesses: custom websites, B2B sites and online stores for suppliers, distributors and professional firms across Bristol, Bath and the north fringe. Fixed price per phase, a written scope first, and you own the code.',
      answerFirstHeadline: 'FactoryJet is a website design and development team for Bristol businesses. We build B2B websites, trade stores, business websites and AI tools for firms in Bristol, Bath and South Gloucestershire, with one team on both the design and the code.',
      answerFirstNote: 'A business website of up to 5 pages can go live in under 7 days; B2B stores and ERP links get a phased timeline after scoping. You own the code, the domain and the data on day one, there is no long contract, and if what you need is smaller than what you asked for, we say so before quoting.',
      faqTitle: 'Bristol web design questions',
      extraFaqs: [
        {
          q: 'How much does website design cost in Bristol?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, £5,000 to £15,000 for a custom business site of 15 or more pages, and £5,000 to £20,000 or more for ecommerce (read 30 November 2026). These are UK figures; we found no Bristol-only survey. FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.',
        },
        {
          q: 'Who is the best B2B web design agency in Bristol?',
          a: 'The best B2B web design agency for a Bristol firm has built trade logins and technical sites before, can connect the site to your ERP, hands over the code, and has reviews you can verify. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. Judge any agency, us included, on those checks, and ask to see a live B2B build.',
        },
        {
          q: 'What should a web design quote include?',
          a: 'A web design quote should say who owns the domain, hosting and files, and whether mobile layouts, basic SEO, SSL and backups are included. It should also say how edits after launch are billed and which platform your team will update. Every FactoryJet scope covers all of these in writing, and you own the code, domain and data from day one.',
        },
        {
          q: 'Is AI replacing web design?',
          a: 'No. AI tools can draft a basic page or some copy quickly. A business site still needs someone to own the brief, the content, redirects, speed on a phone and search setup, and to check that every claim on it is true. We use AI to speed up drafts and testing; a person reviews every page before launch.',
        },
        {
          q: 'Do you work with businesses in Bath and the north fringe?',
          a: 'Yes. We work with businesses in Bath, Aztec West, Filton, Thornbury, Yate, Portishead, Clevedon, Nailsea and Keynsham as well as Bristol itself. Projects run over video calls and shared documents, so where you trade makes no difference to cost or timeline. A page per town or business park you serve often wins searches the city-wide term misses.',
        },
      ],
      faqAnswers: {
        'What kinds of Bristol businesses do you usually build for?': 'Bristol\'s economy leans on aerospace and defence, semiconductors and software, professional services, and wholesale and distribution. So most work here is technical B2B sites for supply-chain firms, trade stores where account customers reorder at their own prices, and service sites for professional firms covering Bristol, Bath and the north fringe.',
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or an ERP. UK market ranges for Bristol businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.',
      },
    },
  },

  cambridge: {
    servingAreas: ['Ely', 'Huntingdon', 'St Neots', 'Newmarket', 'Royston', 'Saffron Walden', 'St Ives'],
    institutions: ['University of Cambridge', 'Anglia Ruskin University', 'Cambridge Regional College'],
    businessDistricts: ['Cambridge Science Park', 'Granta Park', 'Cambridge Biomedical Campus', 'St John\'s Innovation Park'],
    marketNote: 'Cambridge is a research economy first and a commercial one second, and it shows in how buying decisions get made. Technical founders and research spin-outs evaluate a supplier the way they evaluate a paper. Claims need support, and vague marketing language actively loses trust here.',
    searchNote: 'Search volume is modest because the city is small, but intent is unusually high and deal sizes can be large. Chasing volume is the wrong strategy; a narrow page that answers one technical question properly will outperform a broad one.',
    sectorNotes: [
      { sector: 'Technology & Software', note: 'Deep-tech and semiconductor work with genuinely technical audiences. Documentation quality often matters more than the marketing site.' },
      { sector: 'Education & Research', note: 'Departments, institutes and research groups needing clear, durable, low-maintenance sites rather than campaigns.' },
      { sector: 'Biotech & Life Sciences', note: 'Spin-outs moving from grant funding to commercial. They usually need a credible first site quickly, then a proper one after a raise.' },
      { sector: 'Pharmaceuticals', note: 'Regulated communication where accuracy and approval workflow shape the build more than design does.' },
    ],
    commonProjects: [
      { title: 'Spin-out launch sites', note: 'Credible, fast to build, and easy to replace once the company knows what it is.' },
      { title: 'Research group and institute sites', note: 'Publication lists, people pages, and content the team can maintain themselves.' },
      { title: 'Technical product pages', note: 'Specifications and integration detail written for engineers.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'tech-spinouts',
      title: 'Websites for Cambridge tech firms and spin-outs',
      lead: 'Web design for Cambridge tech firms and spin-outs has to make hard technical work readable to investors, partners and hires, and stay accurate while doing it. FactoryJet builds these sites for companies around Cambridge Science Park, St John\'s Innovation Park, the Biomedical Campus and Babraham, and you own the code from day one. The parts that come up most:',
      items: [
        {
          title: 'Wording the university will sign off',
          note: 'University of Cambridge spin-outs often need claims about IP and affiliation checked through Cambridge Enterprise or the department before launch. We build that review step into the schedule rather than discovering it in launch week.'
        },
        {
          title: 'Leaving the lab page behind',
          note: 'Many spin-outs start life on a department page. The new site gets its own domain, and we give you a short list of pages to ask the department to link from, so press and grant mentions point somewhere you control.'
        },
        {
          title: 'Careers pages for scarce engineers',
          note: 'Cambridge firms compete for the same chip design, machine learning and biotech people. Role pages carry the real detail a candidate wants, and link straight to whichever applicant tracking tool you use.'
        },
        {
          title: 'Partnering and licensing routes',
          note: 'Biotech and medtech firms on the Biomedical Campus or at Babraham often need a separate path for licensing and research partners, distinct from sales, so the right enquiry reaches the right person.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/ai-development',
          label: 'AI development'
        },
        {
          href: '/uk/ai-seo',
          label: 'AI SEO'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Cambridge | Tech and Spin-out Sites | FactoryJet',
      metaDescription: 'Web design for Cambridge tech firms, spin-outs and research groups. UK cost ranges explained, a fixed price per phase, and you own the code.',
      h1: 'Web design for Cambridge tech firms, spin-outs and research groups',
      heroLead: 'Web design in Cambridge for tech firms, university spin-outs and research groups: sites that explain technical work clearly to investors, partners and new hires. You get a written scope first, a fixed price per phase, and the code is yours.',
      extraFaqs: [
        {
          q: 'How much does website design in Cambridge cost?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, and said most UK businesses pay £3,000 to £6,000 for a professionally built website (read 30 November 2026). Ecommerce sites were listed at £5,000 to £20,000 or more. These are UK figures; we found no Cambridge-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'Can you do Shopify SEO for a Cambridge store?',
          a: 'Yes. Shopify SEO for a Cambridge store usually starts with three fixes: collection pages that match how buyers search, product structured data so Google can show price and stock, and page speed on a phone. We audit what you have, fix the template issues first, then work on content. Our Shopify SEO page sets out the full scope.'
        },
        {
          q: 'Is AI replacing web design?',
          a: 'No. AI tools can draft a basic page or some copy, and we use them to speed up drafts. A business site still needs someone to own the brief, check technical claims, keep redirects in order, set up search and test speed on a phone. For a Cambridge spin-out, a wrong claim about your technology costs more than the time AI saves.'
        },
        {
          q: 'Who is the best web design agency for a Cambridge spin-out?',
          a: 'The best agency for a spin-out launches a credible site fast, handles technical accuracy and university sign-off, and hands over the code and domain. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. Whoever you shortlist, ask to see live sites and check reviews on Clutch.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Cambridge businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  cardiff: {
    servingAreas: ['Newport', 'Penarth', 'Barry', 'Caerphilly', 'Pontypridd', 'Bridgend', 'Cowbridge'],
    institutions: ['Cardiff University', 'Cardiff Metropolitan University', 'University of South Wales'],
    businessDistricts: ['Cardiff Bay', 'Central Square', 'Callaghan Square', 'Cardiff Gate Business Park'],
    marketNote: 'Cardiff combines a large public sector with a broadcast and media cluster that is bigger than the city\'s size would suggest. Public and semi-public buyers bring procurement processes, documented requirements and accessibility expectations that a purely commercial market does not.',
    searchNote: 'Bilingual provision is a genuine consideration here in a way it is not elsewhere in the UK, particularly for public-facing organisations. Welsh-language content is a real requirement for some buyers, and it affects URL structure and hreflang, not just translation.',
    sectorNotes: [
      { sector: 'Public Sector', note: 'Accessibility is a legal requirement rather than a nice-to-have, and procurement runs on documented criteria. Build accordingly.' },
      { sector: 'Media & Broadcasting', note: 'Production and post-production businesses with heavy media libraries. Delivery and streaming performance are the constraint.' },
      { sector: 'Professional Services', note: 'Firms serving both Cardiff and the south Wales valleys. Service-plus-area pages do real work here.' },
      { sector: 'Technology', note: 'A growing scene concentrated around the Bay and Central Square, much of it selling outside Wales.' },
    ],
    commonProjects: [
      { title: 'Accessible public-facing sites', note: 'WCAG conformance evidenced, not asserted.' },
      { title: 'Bilingual English and Welsh builds', note: 'Proper language routing rather than a translation plugin.' },
      { title: 'Regional service businesses', note: 'One site covering Cardiff, Newport and the valleys.' },
    ],
    // 2026-11-30 (UK copy Wave 1): Cardiff is the one city root Google already shows
    // for a service cluster, SEO (GSC 90 days: "seo cardiff" 666 impressions at
    // position 23, "seo agency cardiff" 558, "seo services cardiff" 430, "seo
    // company cardiff" 255, "local seo cardiff" 160). So this page leads on SEO.
    // Every price below was re-read on the source page on 30 Nov 2026:
    //   Loud Crowd   https://www.loudcrowd.agency/blog/how-much-does-seo-cost-per-month-uk/ (dated 8 Sep 2026)
    //   IBIX Agency  https://ibixagency.com/blog-seo-cost-uk (updated 29 Jul 2026)
    //   Irvale       https://www.irvale.com/blog/uk-website-pricing-report-2026 (30 Jun 2026)
    seo: {
      includedTitle: 'SEO services in Cardiff: what is included',
      includedLead: 'A Cardiff SEO engagement with FactoryJet covers the eight jobs below, scoped in writing before work starts and run month to month. Technical fixes come first because pages Google cannot crawl do not rank. After that the work is pages, local signals, links and AI answer checks, reported monthly against clicks and enquiries.',
      included: [
        { item: 'Technical SEO audit and fixes', covers: 'Crawling, indexing, redirects, broken links, page speed on a phone and structured data. Done in month one, then checked every month.' },
        { item: 'Keyword and competitor research', covers: 'The Cardiff and South Wales searches your buyers actually type, and which firms rank for them today.' },
        { item: 'Page rewrites and service pages', covers: 'Service pages and service-plus-area pages that answer the buyer\'s question in the first lines.' },
        { item: 'Google Business Profile', covers: 'Categories, services, photos, posts and replies to reviews, kept complete and current.' },
        { item: 'Local citations', covers: 'Your business name and details consistent across the UK directories Google cross-checks.' },
        { item: 'Links and mentions', covers: 'Earned links from Welsh and UK sites that are relevant to your sector. No bought link packages.' },
        { item: 'AI answer checks', covers: 'Which questions ChatGPT, Gemini, Perplexity and Google AI Overviews answer for your sector, and whether you are named.' },
        { item: 'Monthly report', covers: 'Search Console clicks, rankings, enquiries and next month\'s plan, in plain English. You own Search Console, GA4 and the profile.' },
      ],
      topics: [
        {
          title: 'Local SEO in Cardiff',
          body: 'Most Cardiff buyers search with a service and a place: an accountant in Cardiff Bay, an electrician in Penarth. Local SEO puts you in front of those searches with a complete Google Business Profile, consistent citations, steady reviews, and a real page for each service and area you cover.',
          link: { href: '/uk/local-seo', label: 'How local SEO works' },
        },
        {
          title: 'AI SEO in Cardiff: ChatGPT and Google AI Overviews',
          body: 'More buyers now ask ChatGPT, Gemini or Google\'s AI Overview which firm to use before they click a single link. We check which questions those assistants answer for your sector, whether your business is named, and which pages and facts they quote. Then we fix those pages. Nobody can guarantee a mention, and we do not promise one.',
          link: { href: '/uk/ai-seo', label: 'Our AI SEO service' },
        },
        {
          title: 'Technical SEO',
          body: 'Good copy on a page Google cannot crawl earns nothing. We fix indexing, redirect chains, broken links, slow pages on a phone, structured data, and hreflang for sites that publish in English and Welsh. If a rebuild is the cheaper fix than patching, we say so before quoting.',
          link: { href: '/uk/seo-audit', label: 'Start with an SEO audit' },
        },
        {
          title: 'SEO across South Wales: Newport, Bridgend and the Vale of Glamorgan',
          body: 'Plenty of Cardiff firms sell well past the city boundary. We build pages for the towns you actually serve, such as Newport, Bridgend, Barry, Penarth, Cowbridge, Caerphilly and Pontypridd, each saying what you do there rather than repeating the Cardiff page with a new town name. Town-level searches usually have fewer firms competing for them than the city-wide term.',
        },
      ],
      chooseTitle: 'How to choose an SEO agency in Cardiff',
      chooseLead: 'Judge any Cardiff SEO agency, FactoryJet included, on evidence you can check yourself rather than on promises. Five questions separate the agencies doing real work from the ones selling reports: what ranks today, who does the work, how long you are tied in, what the report shows, and who owns the accounts.',
      checks: [
        { title: 'Rankings you can check yourself', note: 'Ask for live search terms you can type into Google today, not screenshots from a past year.' },
        { title: 'Who does the work', note: 'Find out whether the person on the sales call writes the pages and fixes the site, or hands it to someone you never meet.' },
        { title: 'Contract length', note: 'Month to month after any setup work. Be wary of a long minimum term with no exit.' },
        { title: 'What the report shows', note: 'Clicks and enquiries from Search Console and GA4, not just a list of positions.' },
        { title: 'Who owns the accounts', note: 'You should own Search Console, GA4 and your Google Business Profile from day one, and keep them if you leave.' },
      ],
      chooseClose: 'FactoryJet works this way on every engagement: month to month, you keep every account, and our client reviews are public.',
    },
    copy: {
      metaTitle: 'SEO Agency Cardiff | SEO, AI Search and Web Design | FactoryJet',
      metaDescription: 'SEO services for Cardiff, Bridgend and South Wales: local SEO, AI search visibility and fast websites. See UK SEO price ranges and what each package includes.',
      h1: 'SEO and web design for Cardiff and South Wales businesses',
      heroLead: 'SEO for Cardiff businesses: local SEO, AI search visibility in ChatGPT and Google AI Overviews, technical fixes, and fast websites to rank them on. A fixed written scope, month to month, and you keep every account.',
      answerFirstHeadline: 'FactoryJet is an SEO agency for Cardiff and South Wales businesses. We do local SEO, AI search visibility, technical SEO and the websites behind them, with a fixed written scope agreed before any work starts.',
      answerFirstNote: 'You own Search Console, GA4, your Google Business Profile, the code and the domain from day one. SEO runs month to month with no long contract, and each report ties the work to clicks and enquiries. If your site needs less than you asked for, we say so before quoting.',
      midCtaHeadline: 'Want to know what is holding your Cardiff site back in search?',
      midCtaSub: 'Send us your website address. We will come back with the three things costing you the most visibility in Google and AI answers, and what it would take to fix them.',
      midCtaLabel: 'Get a free SEO review',
      faqTitle: 'Cardiff SEO and web design questions',
      extraFaqs: [
        {
          q: 'How much do SEO packages cost per month in Cardiff?',
          a: 'Loud Crowd listed UK SEO retainers at about £300 to £5,000 a month, with £500 to £1,000 for a small business competing in one town and £1,000 to £2,500 across a county or sector (read 30 November 2026). IBIX Agency listed £300 to £500 a month for a freelancer\'s entry retainer and £500 to £1,000 for a small agency (read 30 November 2026). We found no Cardiff-only survey, so these are UK figures. FactoryJet quotes a fixed monthly price in writing after a short scoping call, with no long contract.',
        },
        {
          q: 'Who is the best SEO agency in Cardiff?',
          a: 'The best SEO agency for a Cardiff business is one that shows live rankings you can check, names who does the work, lets you leave month to month and leaves every account in your name. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. Judge any agency, us included, on the five checks on this page.',
        },
        {
          q: 'How long does SEO take to work?',
          a: 'Technical fixes can show in Search Console within weeks, once Google recrawls the pages. Local rankings for service-plus-area searches usually take a few months, and contested city-wide terms such as "seo cardiff" take longer. Anyone who guarantees a position or a date is guessing. You see what is moving in a monthly report, tied to clicks and enquiries.',
        },
        {
          q: 'Should a Cardiff business hire an SEO consultant or an SEO agency?',
          a: 'A consultant suits a one-off audit, a small site, or a team that will make the changes itself. An agency suits ongoing work where content, links and developer fixes all need doing. IBIX Agency listed UK SEO consultants at £40 to £150 an hour (read 30 November 2026). FactoryJet works as an agency with SEO and development on one team, so fixes do not wait on a separate web developer.',
        },
        {
          q: 'Do you do SEO for businesses in Bridgend, Newport and the rest of South Wales?',
          a: 'Yes. We work with businesses across South Wales, including Newport, Bridgend, Barry, Penarth, Cowbridge, Caerphilly, Pontypridd and the Vale of Glamorgan. Projects run over video calls and shared documents, so the town you trade from makes no difference to cost or timeline. Each town you serve gets its own page that says what you do there, rather than a copy of the Cardiff page.',
        },
        {
          q: 'Do you handle Welsh-language and bilingual SEO?',
          a: 'Yes. Bilingual SEO means separate English and Welsh URLs, hreflang tags for en-GB and cy so Google shows each searcher the right version, and keyword research in Welsh where buyers search in Welsh. Machine translation on its own reads badly to Welsh speakers, so plan for a fluent speaker to write or check the Welsh pages before launch.',
        },
      ],
      faqAnswers: {
        'Is the Cardiff market competitive for search?': 'For broad terms, yes. Searches such as "seo cardiff" and "web design cardiff" are contested by local agencies and directories. Service-plus-area searches, such as a trade in Penarth or a solicitor in Newport, have fewer firms competing and clearer intent. We tell you which of the two your budget can realistically reach before you commit to anything.',
        'Do you do SEO as well as the build?': 'Yes. SEO is most of what Cardiff businesses ask us for, and it works best on a site built for it: clean markup, fast pages on a phone and a sensible URL structure. If your current site is sound, we run SEO on it as it is. If the site is holding you back, we say so and scope a rebuild separately.',
        'Can you help us rank for Cardiff searches specifically?': 'Yes. That is local SEO in Cardiff: a complete Google Business Profile, consistent citations, steady reviews, and a real page for each service and area you cover, from Cardiff Bay out to Bridgend. For a business selling within driving distance, it is usually the highest-return search work available. The method is set out on our local SEO page.',
        'What is AI SEO, and do I need it?': 'AI SEO means being named when a Cardiff buyer asks ChatGPT, Gemini or Google\'s AI Overview which firm to use, instead of typing a keyword. In practice it is good SEO plus content a machine can quote: clear structure, direct answers and consistent facts. We check whether you are named today and fix the pages the assistants read. Nobody can guarantee a mention.',
        'What does a website cost?': 'Irvale\'s UK website pricing report listed £800 to £3,000 for a simple small business site from a freelancer, citing Duport, and £2,500 to £10,000 for a standard agency build (read 30 November 2026). Your cost moves with page count and how many systems have to connect. FactoryJet quotes a fixed price in writing after a short scoping call, and shows you a working demo before you sign.',
      },
    },
  },

  coventry: {
    servingAreas: ['Kenilworth', 'Leamington Spa', 'Warwick', 'Nuneaton', 'Rugby', 'Bedworth', 'Solihull'],
    institutions: ['Coventry University', 'University of Warwick', 'Arden University'],
    businessDistricts: ['Coventry Business Park', 'Ansty Park', 'Westwood Business Park', 'Friargate'],
    marketNote: 'Coventry\'s economy is anchored in automotive and advanced engineering, with a strong research link through Warwick and a growing games and digital cluster in Leamington nearby. Engineering buyers here are used to specification documents and expect the same rigour from a supplier.',
    searchNote: 'Coventry sits close enough to Birmingham that some search intent leaks toward the larger city. Terms that name Coventry or a named district usually convert better than West Midlands terms, which get absorbed by Birmingham businesses.',
    sectorNotes: [
      { sector: 'Automotive', note: 'Tier one and tier two suppliers selling into a handful of manufacturers. Sites are credibility and capability documents.' },
      { sector: 'Education & Innovation', note: 'Two large universities plus research institutes generating spin-outs and short-cycle project work.' },
      { sector: 'Engineering', note: 'Precision and advanced manufacturing firms where accreditation lists and process detail matter more than styling.' },
      { sector: 'Digital Technology', note: 'A real games and simulation cluster in the wider area, with buyers who notice technical quality immediately.' },
    ],
    commonProjects: [
      { title: 'Manufacturing capability sites', note: 'Accreditations, tolerances and process, easy to find and easy to verify.' },
      { title: 'Spin-out and research commercialisation sites', note: 'Explaining technical work to a non-technical funder.' },
      { title: 'Local service businesses', note: 'Covering Coventry plus Warwickshire without diluting either.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'vetting',
      title: 'How to choose a Coventry web design agency',
      lead: 'To choose a Coventry website design agency, click through live sites they built, ask who does the work, and get a written quote that names what is included and who owns the result. Then check platform fit and contract length. Five checks we suggest, and how FactoryJet answers each:',
      items: [
        {
          title: 'Live sites you can click',
          note: 'Ask for three live sites like yours and open them on your phone; screenshots prove less. If you supply automotive or engineering customers, ask for a capability site among them. Our UK work you can check includes the GPSUK trade storefront on Commerceflo and Sow Easy\'s WooCommerce store connected to Odoo.'
        },
        {
          title: 'Who builds it',
          note: 'Find out whether the people on the sales call write the code, or whether the job passes to someone you never meet. At FactoryJet one team handles both the design and the code, from scoping to launch.'
        },
        {
          title: 'A written quote with the scope',
          note: 'The quote should list pages, features, who writes the copy and how edits after launch are billed. A single figure with no scope cannot be compared with another quote. FactoryJet quotes a fixed price in writing after a short scoping call.'
        },
        {
          title: 'Ownership of code, domain and hosting',
          note: 'Check the domain is registered in your name and that you get the files and hosting logins. A site rented on a closed system is expensive to leave. With us you own the code, the domain and the data from day one.'
        },
        {
          title: 'Platform fit and contract terms',
          note: 'WordPress, Shopify or custom code should match who updates the site and what it has to connect to. Ask about minimum terms as well. Our build work is priced as a project and support runs month to month, with no long contract.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/ecommerce-consultant',
          label: 'Ecommerce consultant (UK)'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Coventry for Engineering Firms | FactoryJet',
      metaDescription: 'Coventry website design for engineering, automotive and local firms. A checklist for vetting an agency, UK price ranges and a fixed price in writing.',
      h1: 'Web design for Coventry engineering firms and local businesses',
      heroLead: 'Web design in Coventry for engineering suppliers, research spin-outs and local service firms across Coventry and Warwickshire. Fixed price per phase, a written scope first, and you own the code and domain from day one.',
      extraFaqs: [
        {
          q: 'How much does web design cost in Coventry?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer, £3,000 to £5,000 from an agency, and £5,000 to £20,000 or more for an ecommerce site (read 30 November 2026). These are UK figures; we found no Coventry-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'Can you help with an ecommerce store or a replatform?',
          a: 'Yes. We build and replatform online stores on Shopify, WooCommerce and headless setups for firms in Coventry, Kenilworth, Leamington Spa and Rugby, including trade stores where account customers see their own prices. Before any move, every indexed URL is mapped to a redirect so rankings carry over. Sow Easy\'s WooCommerce store, connected to Odoo, is one we built.'
        },
        {
          q: 'Do you build capability sites for automotive and engineering suppliers?',
          a: 'Yes. A capability site for a Coventry automotive or engineering supplier puts quality approvals, machine lists, tolerances, materials and sector experience where a buyer can check them in seconds. It ends in a request-for-quote form that collects drawings and volumes. We write for the engineer or buyer doing the check, then set up search so procurement teams can find it.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Coventry businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  derby: {
    servingAreas: ['Burton upon Trent', 'Ilkeston', 'Belper', 'Ashbourne', 'Long Eaton', 'Ripley', 'Swadlincote'],
    institutions: ['University of Derby', 'Derby College'],
    businessDistricts: ['Pride Park', 'Infinity Park', 'Cathedral Quarter', 'Derwent Business Centre'],
    marketNote: 'Derby has one of the highest concentrations of engineering employment in the UK, weighted heavily toward aerospace and rail. That makes the local B2B market unusually technical for a city of this size, and it means a lot of businesses here sell to a small number of very large buyers rather than to the public.',
    searchNote: 'Consumer search volume is moderate, but B2B intent is strong and specific. Terms naming a process or a certification tend to bring better enquiries than broad city terms, because the buyer already knows what they need.',
    sectorNotes: [
      { sector: 'Manufacturing & Engineering', note: 'Precision engineering firms where the website supports a sales conversation rather than starting one.' },
      { sector: 'Aerospace & Defence', note: 'Supply chains with long qualification cycles. Credibility signals and accreditation matter far more than campaign copy.' },
      { sector: 'Rail & Transport', note: 'A genuine national cluster. Buyers are frameworks and primes, so procurement language is part of the content.' },
      { sector: 'Professional Services', note: 'Firms serving the engineering base, often with unusually technical clients for their sector.' },
    ],
    commonProjects: [
      { title: 'Engineering capability sites', note: 'Machine lists, tolerances and accreditations, structured so a buyer can check them fast.' },
      { title: 'Framework and tender support pages', note: 'Content written for a procurement reader, not a browser.' },
      { title: 'Trade and installer sites', note: 'Service area, proof of work, and an easy way to get a quote.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'quote-checklist',
      title: 'What should a Derby web design quote include?',
      lead: 'A Derby web design quote should state who owns the domain, hosting and files, what the build covers (mobile layouts, basic SEO and AI search setup, SSL, backups), how edits after launch are billed, and which platform your team will update. If any of these is missing, ask before you sign. Our written scope covers each line:',
      items: [
        {
          title: 'Ownership',
          note: 'The domain registered in your name, hosting logins handed over, and site files that are yours to move. In our scope you own the code, the domain and the data from day one, with no subscription to us.'
        },
        {
          title: 'What the build includes',
          note: 'Page count, mobile layouts, contact or quote forms, an SSL certificate, basic SEO and structured data for AI search, each listed by line. A one-line price with no scope cannot be compared with anyone else\'s.'
        },
        {
          title: 'Content and copy',
          note: 'Who writes the words, who supplies photos, and how many rounds of changes are included. For an engineering firm, also who turns machine lists, accreditations and case evidence into pages a buyer can check.'
        },
        {
          title: 'Post-launch care',
          note: 'How edits, backups, security updates and hosting are billed after launch, monthly or per job. FactoryJet support runs month to month, and if nothing needs doing, you pay no retainer.'
        },
        {
          title: 'Platform fit and timeline',
          note: 'Which platform your team will update day to day (WordPress, WooCommerce, Shopify or custom code), plus a dated timeline. A business website of up to 5 pages can go live in under 7 days; larger sites get phased milestones.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/website-maintenance',
          label: 'Website maintenance (UK)'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Derby | Engineering and Trade Sites | FactoryJet',
      metaDescription: 'Web design for Derby and Derbyshire engineering, rail and trade firms. What a written quote should include, UK price ranges, and a fixed price per phase.',
      h1: 'Web design for Derby and Derbyshire engineering and trade firms',
      heroLead: 'Web design for Derby and Derbyshire businesses: capability sites for engineering, aerospace and rail suppliers, and quote-led sites for trades. Fixed price per phase, a written scope first, and you own the code.',
      extraFaqs: [
        {
          q: 'How much does a website cost in Derby?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, with ecommerce sites at £5,000 to £20,000 or more and maintenance at £300 to £1,200 a year (read 30 November 2026). These are UK figures; we found no Derby-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'Do you build sites for rail and aerospace suppliers?',
          a: 'Yes. Rail and aerospace suppliers around Derby sell to primes and framework buyers who check credentials before they call. We build capability pages that list approvals, framework positions, machine capacity and case evidence, plus a request-for-quote route that takes drawings and volumes. Every claim on the page is one you can document when a buyer asks.'
        },
        {
          q: 'Do you work with businesses across Derbyshire?',
          a: 'Yes. We work with businesses across Derbyshire, including Ashbourne, Alfreton, Belper, Ilkeston, Long Eaton, Ripley, Heanor, Matlock and Swadlincote, and with Burton upon Trent over the Staffordshire border. Projects run over video calls and shared documents, so the town you trade from makes no difference to cost or timeline. A page per town you serve can win searches the Derby term misses.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Derby businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  edinburgh: {
    servingAreas: ['Leith', 'Musselburgh', 'Livingston', 'Dalkeith', 'Penicuik', 'South Queensferry', 'Haddington'],
    institutions: ['University of Edinburgh', 'Heriot-Watt University', 'Edinburgh Napier University', 'Queen Margaret University'],
    businessDistricts: ['Edinburgh Park', 'Exchange District', 'Quartermile', 'Leith Waterfront'],
    marketNote: 'Edinburgh is one of the larger financial centres in Europe outside London, and the compliance culture that comes with it reaches well beyond financial firms. Buyers here are used to sign-off processes, documented requirements and vendors who can evidence what they claim.',
    searchNote: 'Scotland-wide and Edinburgh-specific intent behave differently, and Scottish buyers often search with the country name rather than the city. A plan that only targets city terms tends to miss a meaningful share of the market.',
    sectorNotes: [
      { sector: 'Financial Services', note: 'Regulated communication where approval workflow and accessibility shape the build. Content changes are rarely a one-person decision.' },
      { sector: 'Professional Services', note: 'Legal and accountancy firms competing on reputation. Depth and clarity beat visual novelty.' },
      { sector: 'Tourism', note: 'Highly seasonal, with festival periods distorting demand. Booking performance under load is a real requirement in August.' },
      { sector: 'Technology', note: 'A strong data and informatics scene tied to the university, selling well beyond Scotland.' },
    ],
    commonProjects: [
      { title: 'Compliance-aware corporate sites', note: 'Approval workflow and accessibility built in, not retrofitted.' },
      { title: 'Festival and seasonal booking flows', note: 'Built to hold up during a short, extreme demand peak.' },
      { title: 'Scotland-wide service sites', note: 'Structured for national reach rather than one city.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'east-scotland',
      title: 'Web design across Edinburgh, the Lothians and Fife',
      lead: 'Web design for an east Scotland business works the same way whether you trade from the New Town, Livingston or Dunfermline: one written scope, one fixed price, and pages that name the towns you serve. Scottish buyers often search with a county or country name, so we plan for those searches as well as Edinburgh ones.',
      items: [
        {
          title: 'Edinburgh and Leith',
          note: 'Service pages for firms in the city centre, Leith and Edinburgh Park, written in the words local buyers use when they search for an Edinburgh website design or a web designer.'
        },
        {
          title: 'West Lothian: Livingston, Bathgate and Linlithgow',
          note: 'Trade, manufacturing and distribution firms west of the city, where a buyer wants coverage area, capacity and certifications on the first screen.'
        },
        {
          title: 'Midlothian and East Lothian',
          note: 'Dalkeith, Penicuik, Musselburgh, Haddington and North Berwick. Smaller service businesses that need clear area pages and a Google Business Profile that matches the site.'
        },
        {
          title: 'Fife: Dunfermline, Kirkcaldy and Glenrothes',
          note: 'Firms across the Forth that sell into both Fife and Edinburgh. One site carries a page per area, each saying something real instead of repeating a paragraph with the town name swapped.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/local-seo',
          label: 'Local SEO in the UK'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Edinburgh, the Lothians & Fife | FactoryJet',
      metaDescription: 'Edinburgh website design for firms across the Lothians and Fife. UK cost ranges explained, a fixed price in writing, and you own the code at the end.',
      h1: 'Web design for Edinburgh, the Lothians and Fife',
      heroLead: 'Web design for Edinburgh businesses and firms across east Scotland, from Leith and Livingston to Dunfermline and Kirkcaldy. FactoryJet builds websites, online stores and AI tools with a fixed written scope before work starts, and you own the code at the end.',
      extraFaqs: [
        {
          q: 'How much does website design cost in Edinburgh?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, and said most UK businesses pay £3,000 to £6,000 for a professionally built website (read 30 November 2026). It listed builders such as Wix or Squarespace at £10 to £50 a month and hosting at £4 to £25 a month. These are UK figures; we found no Edinburgh-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'What is the 3 second rule in web design?',
          a: 'The 3 second rule is a rule of thumb: a visitor decides within about three seconds whether a page is worth their time. So the page has to load fast on a phone and say what you do, for whom and where, before anyone scrolls. Treat it as a working rule rather than a measured law. We do not quote abandonment percentages for it, because we have not seen a source we trust.'
        },
        {
          q: 'Can ChatGPT create a website, and is AI replacing web design?',
          a: 'ChatGPT can draft page copy, a rough layout or some code, and AI builders can put up a basic page in minutes. A business site still needs someone to own the brief, the content, redirects from your old URLs, speed, forms, accessibility and search setup. We use AI for drafts and checks. A person reviews every page before launch, and you get a site that keeps working after it.'
        },
        {
          q: 'Is web design still in demand in 2026?',
          a: 'Yes. Google Ads keyword data pulled on 30 November 2026 showed about 720 UK searches a month for \'web design edinburgh\', and our September 2026 pull showed about 880 for \'edinburgh website design\'. What has changed is what buyers expect: pages that load fast on a phone, plain answers that AI assistants can quote, and a site that someone maintains after launch.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Edinburgh businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  glasgow: {
    servingAreas: ['Paisley', 'East Kilbride', 'Clydebank', 'Motherwell', 'Hamilton', 'Renfrew', 'Cumbernauld', 'Greenock', 'Dumbarton', 'Kilmarnock', 'Ayr'],
    institutions: ['University of Glasgow', 'University of Strathclyde', 'Glasgow Caledonian University', 'Glasgow School of Art'],
    businessDistricts: ['International Financial Services District', 'Merchant City', 'Pacific Quay', 'Hillington Park'],
    marketNote: 'Glasgow is the largest city in Scotland and its commercial base is broader than Edinburgh\'s, spanning engineering, financial services and a serious creative sector. It is also a city where the surrounding towns form part of the same trading area, so catchment usually extends well past the boundary.',
    searchNote: 'Glasgow and the surrounding Lanarkshire and Renfrewshire towns are one market in practice but separate in search. Businesses that only target the city name routinely miss enquiries from Paisley, East Kilbride and Motherwell.',
    sectorNotes: [
      { sector: 'Financial Services', note: 'A large back-office and operations base rather than a front-office one, which changes what the website is for.' },
      { sector: 'Engineering & Manufacturing', note: 'Long industrial history with real depth in energy and marine engineering. Capability evidence carries the site.' },
      { sector: 'Creative Industries', note: 'Strong art school and broadcast presence. Craft is visible and expected.' },
      { sector: 'Technology', note: 'A growing scene around the universities and Pacific Quay, much of it selling internationally.' },
    ],
    commonProjects: [
      { title: 'Greater Glasgow service sites', note: 'Built for a catchment, not a postcode.' },
      { title: 'Industrial and energy capability sites', note: 'Certifications and sector experience, findable in seconds.' },
      { title: 'Creative and studio portfolios', note: 'Work first, with performance that holds up on image-heavy pages.' },
    ],
    // 2026-11-30 (UK copy Wave 3): GSC 90 days to 27 Nov shows one real foothold,
    // "web design for startups glasgow" at position 2.6 (18 impressions), and the
    // page never spoke to startups. Glasgow-only copy lives here; no other city's
    // output changes. Every price was re-read on 30 Nov 2026:
    //   Whito  https://whito.co.uk/research/website-design-costs-uk/
    sections: [
      {
        id: 'startups',
        title: 'Web design for Glasgow startups',
        lead: 'Web design for a Glasgow startup works best in phases, so you launch fast and only pay for pages once you know you need them. FactoryJet builds startup websites for founders across Glasgow and west Scotland, from university spin-outs to new service firms, with you owning the code and the domain from day one. A typical launch plan:',
        ordered: true,
        items: [
          { title: 'Launch site', note: 'A business website of up to 5 pages in under 7 days: what you do, who it is for, proof, and one clear way to get in touch. Analytics and Search Console are set up before launch.' },
          { title: 'Product and pricing pages', note: 'Added once early customers tell you how they describe the problem, so the words on the page match the words buyers search with.' },
          { title: 'Investor and hiring pages', note: 'Team, traction you can evidence, and open roles, ready for a funding round or a first hire.' },
          { title: 'Search and AI answers', note: 'Service pages, structured data and direct answers, so Google and assistants like ChatGPT can describe your startup accurately.' },
        ],
        links: [
          { href: '/uk/web-design', label: 'Web design in the UK' },
          { href: 'https://whito.co.uk/research/website-design-costs-uk/', label: 'UK website cost ranges (Whito)' },
        ],
      },
    ],
    copy: {
      metaTitle: 'Web Design Glasgow for Startups and SMEs | FactoryJet',
      metaDescription: 'Web design for Glasgow startups and growing firms across west Scotland. Phased launch plan, UK cost ranges explained, fixed price per scope, you own the code.',
      h1: 'Web design for Glasgow startups and growing businesses',
      heroLead: 'Web design for Glasgow startups and growing businesses: custom websites and online stores, launched in phases so you start small and add pages as you grow. Fixed price per phase, a written scope first, and you own the code. We work with firms across Glasgow and west Scotland.',
      answerFirstHeadline: 'FactoryJet is a web design and development team for Glasgow startups and SMEs. We build launch sites, business websites, online stores and AI tools for firms in Glasgow, Lanarkshire, Renfrewshire, Inverclyde and Ayrshire, with one team on both the design and the code.',
      answerFirstNote: 'A business website of up to 5 pages can go live in under 7 days; stores and integrations get a phased timeline after scoping. You own the code, the domain and the data on day one, there is no long contract, and if what you need is smaller than what you asked for, we say so before quoting.',
      catchmentLead: 'Glasgow trades as one market with the towns around it, from Paisley and Clydebank to East Kilbride and Motherwell, and further out to Greenock, Kilmarnock and Ayr. Cost and timeline are the same wherever in west Scotland you trade.',
      faqTitle: 'Glasgow web design questions',
      extraFaqs: [
        {
          q: 'How much does website design cost in Glasgow?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, with most UK businesses paying £3,000 to £6,000 for a professionally built website (read 30 November 2026). It listed ecommerce sites at £5,000 to £20,000 or more. These are UK figures; we found no Glasgow-only survey. FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.',
        },
        {
          q: 'What does a startup website need, and what does it cost?',
          a: 'A startup website needs a clear statement of what you do and for whom, some proof, one way to get in touch, and analytics from day one. Everything else can wait for real customer feedback. Whito listed do-it-yourself builders at £10 to £50 a month and a 5-page freelance site at £1,500 to £3,000 (read 30 November 2026). A phased build keeps the first bill small, and you add product, pricing and hiring pages when you need them.',
        },
        {
          q: 'Who is the best web design agency for Glasgow startups?',
          a: 'The best agency for a Glasgow startup launches a small site fast, lets you add pages in phases, hands over the code and domain, and has reviews you can verify. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. When you read "top Glasgow digital agencies" lists, check whether firms paid to be listed and how many verified reviews sit behind each rank.',
        },
        {
          q: 'Can ChatGPT build a website for my startup?',
          a: 'ChatGPT can draft a rough page, some copy or a code snippet, and that is useful for testing an idea. It cannot own a site that has to load fast on a phone, rank in Google, take enquiries or payments, keep redirects in order and stay maintained. A build adds those parts, and a person checks every page before launch.',
        },
        {
          q: 'Do you work with businesses across west Scotland, not only Glasgow?',
          a: 'Yes. We work with businesses across west Scotland, including Paisley, Renfrew, Clydebank, East Kilbride, Hamilton, Motherwell, Cumbernauld, Greenock, Dumbarton, Kilmarnock and Ayr. Projects run over video calls and shared documents, so the town you trade from makes no difference to cost or timeline. Each town you serve can get its own page that says what you do there.',
        },
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Glasgow businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.',
      },
    },
  },

  hull: {
    servingAreas: ['Beverley', 'Cottingham', 'Hessle', 'Withernsea', 'Hedon', 'Brough', 'Driffield'],
    institutions: ['University of Hull', 'Hull College', 'Bishop Burton College'],
    businessDistricts: ['Hull Marina', 'Priory Park', 'Melton West', 'Fruit Market'],
    marketNote: 'Hull\'s economy runs on the port, offshore wind and food processing, and the renewables investment of the last decade has genuinely changed the local supply chain. It is a market where a lot of businesses sell into industrial buyers rather than to consumers.',
    searchNote: 'Hull is a smaller search market than Leeds or Sheffield, so total volume is modest and a broad net of related terms matters more than any single head term. Buyers here search for web design, website design, web developers and ecommerce help, and the specific searches, such as ecommerce or AI work in Hull, are where a clear, useful page has the best chance to rank.',
    sectorNotes: [
      { sector: 'Port & Maritime', note: 'Logistics and freight businesses where the buyer wants operational detail, not brand.' },
      { sector: 'Energy & Renewables', note: 'Offshore wind supply chain with real growth. Accreditation and safety record are the credibility signals.' },
      { sector: 'Food & Drink', note: 'Processing and distribution firms selling to retailers and wholesalers. Certification is the gate.' },
      { sector: 'Distribution', note: 'Warehousing and haulage where coverage area and capacity are the questions a site must answer.' },
    ],
    commonProjects: [
      { title: 'Industrial supplier sites', note: 'Capability, coverage and compliance, stated plainly.' },
      { title: 'Local service and trade sites', note: 'Clear service and area pages for Hull and the East Riding towns a business covers.' },
      { title: 'Food and logistics B2B sites', note: 'Certification and traceability made easy to check.' },
    ],
    // 2026-11-30 (UK copy Wave 2): Hull renders through the shared template and
    // sits at average position 40 on 2,965 impressions in 90 days (GSC to 27
    // Nov), mostly "website design hull", "website agency hull", "web developer
    // hull" and ecommerce variants. All Hull-specific copy lives here so no other
    // city's output changes. Every price was re-read on 30 Nov 2026:
    //   Irvale  https://www.irvale.com/blog/uk-website-pricing-report-2026 (30 Jun 2026)
    stores: {
      title: 'Online stores for Hull businesses',
      lead: 'FactoryJet works as an ecommerce agency for Hull firms that sell online, from food and drink producers to industrial and distribution suppliers with trade customers. We build the store, connect it to the systems you already run, and set up product and category pages for search before launch.',
      items: [
        { title: 'Trade and B2B stores', note: 'Account customers log in, see their own prices and reorder without an email chain. The GPSUK trade storefront above works this way.' },
        { title: 'Shopify builds and migrations', note: 'New Shopify stores, and moves from WooCommerce, Magento or an older platform with every product URL redirected so your rankings carry over.' },
        { title: 'Stock and order sync', note: 'Orders, stock and invoices passing between your store and your accounting or ERP system, so nobody types them twice.' },
        { title: 'AI on your store', note: 'An assistant that answers product and delivery questions, and follow-up on quotes that went quiet. You see a demo on your own data before you sign.' },
      ],
      links: [
        { href: '/uk/ecommerce-development', label: 'E-commerce development in the UK' },
        { href: '/uk/shopify-development', label: 'Shopify development in the UK' },
      ],
    },
    copy: {
      metaTitle: 'Web Design Hull: Websites & Online Stores | FactoryJet',
      metaDescription: 'Web design, web development and Shopify stores for Hull and East Yorkshire firms. Fixed price per agreed scope, you own the code, UK cost ranges explained.',
      h1: 'Web design and online stores for Hull businesses',
      heroLead: 'Hull businesses search for web design, website design and a web developer they can rely on. FactoryJet is a website agency for Hull and East Yorkshire firms: we design and build websites, online stores and AI tools, with a fixed written scope before any work starts and the code handed to you at the end.',
      answerFirstHeadline: 'FactoryJet is a web design and web development team for Hull businesses. We build business websites, Shopify and trade stores, and AI tools for firms across Hull and East Yorkshire, with one team on both the design and the code.',
      answerFirstNote: 'A business website of up to 5 pages can go live in under 7 days; stores and integrations get a phased timeline after scoping. You own the code, the domain and the data on day one, there is no long contract, and if what you need is smaller than what you asked for, we say so before quoting.',
      faqTitle: 'Hull web design and website questions',
      extraFaqs: [
        {
          q: 'How much does a website cost for a Hull business?',
          a: 'Irvale\'s 2026 UK pricing report listed £800 to £3,000 for a simple small business site from a freelance designer and £2,500 to £10,000 for a standard agency build, both citing Duport (read 30 November 2026). It listed do-it-yourself builders at £0 to £300 and sites that sell online in an upper agency tier of £3,500 to £10,000 and beyond, citing DotIT Media. We found no Hull-only survey. FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.',
        },
        {
          q: 'Who is the best web design company in Hull?',
          a: 'The best web design company for a Hull business is one that shows live sites you can click through, has reviews you can verify on Clutch, hands over the code and domain, and puts a fixed scope in writing. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. Judge any agency, us included, on those four checks, and get more than one quote.',
        },
        {
          q: 'Are you web developers in Hull, or only web designers?',
          a: 'Both. Our web developers and designers work as one team for Hull businesses, so the same people handle the design, the build, forms, payments, integrations with your accounting or stock system, and the hosting handover. You do not need to hire a separate web developer to finish what a designer started, and you own the code at the end.',
        },
        {
          q: 'Should I use a website builder, a freelancer or a website agency in Hull?',
          a: 'Use a website builder such as Wix or Squarespace when you need three to five pages and have time to build them yourself. Use a freelancer when the budget is tight and the scope is simple. Use a website agency when you need an online store, integrations, a rebuild that keeps your Google rankings, or ongoing SEO. If a builder suits you better, we will tell you so.',
        },
        {
          q: 'Can you build AI tools for a Hull business or online store?',
          a: 'Yes. Common examples are an enquiry assistant on your website that answers routine questions, order and stock sync between your store and your accounts system, and follow-up on quotes that went quiet. You see a working demo on your own data before you sign, and your team still makes the judgement calls. The detail is on our UK AI agents page.',
        },
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Hull businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.',
        'Do you build online stores?': 'Yes. For Hull businesses that usually means Shopify, WooCommerce or a B2B trade store where account customers reorder at their own prices. The platform follows your catalogue size, your trade rules and what has to connect to your stock system. The online stores section on this page sets out what that work covers.',
        'Do you do SEO as well as the build?': 'Yes. SEO for Hull businesses covers a complete Google Business Profile, service and area pages for Hull, Beverley and the East Riding towns you serve, technical fixes and AI search checks. It works best on a site built for it, so we set up search before launch. The method is on our local SEO page.',
      },
    },
  },

  leicester: {
    servingAreas: ['Loughborough', 'Hinckley', 'Melton Mowbray', 'Market Harborough', 'Coalville', 'Oadby', 'Wigston'],
    institutions: ['University of Leicester', 'De Montfort University', 'Loughborough University'],
    businessDistricts: ['Leicester Business Park', 'Meridian Business Park', 'Grove Park', 'Optimus Point'],
    marketNote: 'Leicester has a long textile and garment manufacturing history and one of the most diverse business populations in the UK, with a very high proportion of owner-managed firms. Distribution is the other pillar, helped by sitting close to the centre of the motorway network.',
    searchNote: 'A high share of small owner-managed businesses means decisions are made quickly and locally, and word of mouth carries a lot of weight. Local search works well precisely because the buyer is usually the owner and is searching themselves.',
    sectorNotes: [
      { sector: 'Textiles & Fashion', note: 'Manufacturers and wholesalers, increasingly selling direct. Catalogue structure and size and fit data are the hard parts.' },
      { sector: 'Food & Logistics', note: 'Distribution businesses where coverage and capacity answer the buyer\'s first question.' },
      { sector: 'Professional Services', note: 'Firms serving a diverse SME base, often across several languages and communities.' },
      { sector: 'Technology', note: 'A smaller but real scene tied to the two universities and the space and engineering cluster.' },
    ],
    commonProjects: [
      { title: 'Wholesale to direct-to-consumer stores', note: 'Trade pricing and public pricing on one catalogue.' },
      { title: 'Distribution and logistics sites', note: 'Coverage, capacity and contact, without a marketing preamble.' },
      { title: 'Owner-managed SME sites', note: 'Fast to launch, easy for the owner to maintain.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'questions',
      title: 'Leicester web design questions, answered',
      lead: 'Web design in Leicester follows UK-wide price ranges, since we found no Leicester-only survey. AI tools have not replaced designers, and a page still has about three seconds to tell a visitor they are in the right place. Below are fuller answers to the questions Google shows beside "web design leicester":',
      items: [
        {
          title: 'What is the 3 second rule in web design?',
          note: 'It is a rule of thumb: a visitor gives a page about three seconds to show it is what they wanted, or they leave. So the first screen on a phone has to say what you do, for whom and where to click next, and it has to load fast. We test every page on a phone before launch.'
        },
        {
          title: 'Is AI replacing web design, and can ChatGPT build a website?',
          note: 'No. ChatGPT can draft a simple page or some copy, which helps you test an idea. It does not register your domain, set up hosting, map redirects, connect payments, check accessibility or look after search. We use AI to speed up drafts, and a person reviews every page before launch.'
        },
        {
          title: 'Is web design still in demand in 2026?',
          note: 'Yes. Google Ads keyword data put "web design leicester" at 590 UK searches a month (pulled 30 November 2026). What buyers ask for has moved toward sites that load fast on phones and that Google and AI assistants can read and quote.'
        },
        {
          title: 'Free builder, freelancer or agency?',
          note: 'A builder such as Wix or Squarespace suits a 3 to 5 page site you will run yourself; Whito listed builders at £10 to £50 a month (read 30 November 2026). A freelancer suits a small brochure site. An agency suits a store, trade pricing, or links to stock and accounting systems.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/b2b-ecommerce',
          label: 'B2B ecommerce (UK)'
        },
        {
          href: '/uk/ai-seo',
          label: 'Being found in ChatGPT answers'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Leicester & Leicestershire | FactoryJet',
      metaDescription: 'Websites and online stores for Leicester and Leicestershire firms, from textile wholesalers to distributors. UK prices, hourly rates and AI questions answered.',
      h1: 'Web design and online stores for Leicester businesses',
      heroLead: 'Web design in Leicester for owner-managed firms, textile and fashion wholesalers and distributors across Leicestershire. Websites and online stores with a fixed price per phase, a written scope first, and code you own.',
      extraFaqs: [
        {
          q: 'How much would web design cost for a Leicester business?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, with most UK businesses paying £3,000 to £6,000 and ecommerce sites at £5,000 to £20,000 or more (read 30 November 2026). These are UK figures; we found no Leicester-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'How much do website designers charge per hour in the UK?',
          a: 'Whito listed UK freelance web designers at £40 to £70 an hour, with regional freelancers at £35 to £55, and agencies at £60 to £150 an hour (read 30 November 2026). FactoryJet does not bill builds by the hour. We quote a fixed price in writing after a short scoping call, so the cost does not grow with the hours.'
        },
        {
          q: 'Can you build online stores for Leicester textile and fashion wholesalers?',
          a: 'Yes. We build stores where one catalogue carries size and colour variants, trade prices for account customers and public prices for everyone else, with wholesale order minimums where you need them. GPSUK, a UK promotional products supplier, runs its trade storefront on Commerceflo, built by FactoryJet, so business buyers reorder at their own account prices.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Leicester businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  newcastle: {
    servingAreas: ['Gateshead', 'Sunderland', 'North Shields', 'Whitley Bay', 'Durham', 'Cramlington', 'Hexham'],
    institutions: ['Newcastle University', 'Northumbria University', 'Newcastle College'],
    businessDistricts: ['Quayside', 'Newcastle Helix', 'Cobalt Business Park', 'Team Valley'],
    marketNote: 'Newcastle has a genuine software cluster, anchored by a large enterprise software presence and two universities feeding it, alongside a substantial health and life sciences base around the Helix. The Tyneside conurbation trades as one market even though the place names differ.',
    searchNote: 'North East and Tyneside terms often carry as much intent as Newcastle ones, and businesses that ignore Gateshead and Sunderland in their targeting leave enquiries on the table. The conurbation is tighter than the separate city names suggest.',
    sectorNotes: [
      { sector: 'Technology & Digital', note: 'A real software base with experienced buyers. Technical credibility is checked, not assumed.' },
      { sector: 'Healthcare', note: 'Large NHS and life sciences presence with procurement and accessibility requirements attached.' },
      { sector: 'Professional Services', note: 'Regional firms serving the whole North East rather than one city.' },
      { sector: 'Energy', note: 'Offshore and subsea engineering along the river, selling into international supply chains.' },
    ],
    commonProjects: [
      { title: 'Software and SaaS marketing sites', note: 'Positioning and documentation, aimed at a technical evaluator.' },
      { title: 'Regional professional services sites', note: 'Structured for the conurbation, not a single city term.' },
      { title: 'Health and public sector builds', note: 'Accessibility evidenced and procurement-ready.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'tyneside',
      title: 'Web design for Newcastle, Gateshead and North Tyneside',
      lead: 'Newcastle website design rarely stops at the city boundary. A firm on the Quayside wins work from Team Valley, Wallsend and Whitley Bay, and buyers in each place search with their own town name. FactoryJet plans the site around the towns you serve, then builds the pages, forms and store that turn those searches into enquiries.',
      items: [
        {
          title: 'Gateshead and Team Valley',
          note: 'Trade counters, manufacturers and distributors on Team Valley and around the MetroCentre, where buyers want stock, delivery area and account ordering on the first screen. The GPSUK trade storefront on this page works that way.'
        },
        {
          title: 'North Tyneside, from North Shields to Killingworth',
          note: 'Service firms and contractors in North Shields, Tynemouth, Whitley Bay, Wallsend and Killingworth, each with an area page that says what you do there instead of swapping one town name for another.'
        },
        {
          title: 'Online stores for Tyneside retailers',
          note: 'Shopify and WooCommerce stores for shops in Jesmond, Heaton, Tynemouth and Gateshead that also sell online, with delivery zones, local pickup and product pages set up for search before launch.'
        },
        {
          title: 'Web apps and customer portals',
          note: 'Booking tools, quote calculators and customer portals for firms that have outgrown a brochure site. You see a working demo before you sign.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/ecommerce-development',
          label: 'E-commerce development in the UK'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Newcastle upon Tyne & Gateshead | FactoryJet',
      metaDescription: 'Newcastle website design and development for firms in Gateshead and North Tyneside too. Fixed price per scope, you own the code, UK cost ranges explained.',
      h1: 'Web design and online stores for Newcastle businesses',
      heroLead: 'Web design for Newcastle upon Tyne businesses, and for firms across Gateshead and North Tyneside who trade in the same market. FactoryJet designs and builds websites, online stores and web apps, with a fixed written scope before any work starts and the code handed to you at the end.',
      extraFaqs: [
        {
          q: 'How much does a website cost in Newcastle?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page brochure site from a UK freelancer, £3,000 to £5,000 from an agency, and £5,000 to £20,000 or more for an ecommerce site (read 30 November 2026). It put maintenance and updates at £25 to £100 a month. We found no Newcastle-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'Should I use a free website builder, a freelancer or an agency in Newcastle?',
          a: 'Use a builder such as Wix or Squarespace when you need a few pages and have time to write and maintain them; Whito listed those at £10 to £50 a month (read 30 November 2026). Use a freelancer for a simple site on a tight budget. Use an agency for an online store, integrations, a rebuild that keeps your Google rankings, or ongoing SEO. If a builder suits you better, we say so.'
        },
        {
          q: 'Who is the best web design agency in Newcastle, and where can I read reviews?',
          a: 'The best agency for a Newcastle business shows live sites you can click through, has reviews on an independent platform such as Clutch, hands over the code and domain, and puts a fixed scope in writing. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. Treat testimonials on an agency\'s own site as marketing, and get more than one quote.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Newcastle businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  nottingham: {
    servingAreas: ['Beeston', 'West Bridgford', 'Arnold', 'Hucknall', 'Ilkeston', 'Long Eaton', 'Mansfield'],
    institutions: ['University of Nottingham', 'Nottingham Trent University', 'Nottingham College'],
    businessDistricts: ['Nottingham Science Park', 'Castle Marina', 'Boots Enterprise Zone', 'Lace Market'],
    marketNote: 'Nottingham holds two genuinely large corporate headquarters in retail and credit data, which gives the city an unusual concentration of marketing, analytics and technology employment for its size. Around that sits a broad SME base and two large universities.',
    searchNote: 'The student population distorts seasonal demand noticeably for consumer businesses, with sharp swings in September and June. B2B demand is steadier, so the two need separate treatment in any content plan.',
    sectorNotes: [
      { sector: 'Retail', note: 'A large retail head-office presence means local marketing talent is experienced and expectations are high.' },
      { sector: 'Healthcare & Education', note: 'Hospitals and universities with procurement processes and strict accessibility requirements.' },
      { sector: 'Distribution & Logistics', note: 'Central location and motorway access make this a distribution hub. Coverage answers the buyer\'s first question.' },
      { sector: 'Technology', note: 'Data and analytics strength tied to the credit and retail sectors, with buyers who read the detail.' },
    ],
    commonProjects: [
      { title: 'Consumer brand sites', note: 'Built to handle sharp seasonal demand swings.' },
      { title: 'Analytics and data product sites', note: 'Explaining a technical product to a commercial buyer.' },
      { title: 'Local service businesses', note: 'Covering the city plus Beeston, West Bridgford and the wider county.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'small-business',
      title: 'What does a small business website in Nottingham include?',
      lead: 'A small business website in Nottingham usually needs five things: a page for each service, a page for each area you cover, a contact or quote form that reaches your inbox, a Google Business Profile that matches the site, and search tracking from day one. A business website of up to 5 pages can go live in under 7 days.',
      items: [
        {
          title: 'Service and area pages',
          note: 'One page per service and per area you cover, such as Arnold, Carlton, Hucknall or Mansfield, each saying what you do there rather than repeating a paragraph with the town swapped.'
        },
        {
          title: 'Forms that reach you',
          note: 'Contact and quote forms tested end to end before launch, so an enquiry lands in your inbox and not in a spam folder or an unread dashboard.'
        },
        {
          title: 'A Google Business Profile that matches',
          note: 'Business name, services and opening hours on the site agree with your profile, so Google and AI assistants read one consistent story.'
        },
        {
          title: 'Search tracking from day one',
          note: 'Analytics and Search Console set up before launch, so you can see which searches, such as business websites in Nottingham, bring visitors.'
        },
        {
          title: 'Room to grow',
          note: 'Bookings, online ordering or a Shopify store added later without a rebuild, so the first bill stays small.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/local-seo',
          label: 'Local SEO in the UK'
        },
        {
          href: '/uk/ecommerce-development',
          label: 'E-commerce development in the UK'
        }
      ]
    }],
    copy: {
      metaTitle: 'Web Design Nottingham for Small Businesses | FactoryJet',
      metaDescription: 'Small business websites and online stores for Nottingham and Nottinghamshire firms. UK cost ranges explained, a fixed price in writing, you own the code.',
      h1: 'Small business web design in Nottingham and Nottinghamshire',
      heroLead: 'Web design for Nottingham small businesses, from shops in Beeston and West Bridgford to trades and service firms across Nottinghamshire. FactoryJet builds business websites and online stores with a fixed written scope before work starts. A business website of up to 5 pages in under 7 days is the usual starting point.',
      extraFaqs: [
        {
          q: 'How much does a small business website cost in Nottingham?',
          a: 'Whito said most UK small businesses pay £3,000 to £6,000 for a professionally built website, and listed £1,500 to £3,000 for a 5-page freelance site and £10 to £50 a month for builders such as Wix or Squarespace (read 30 November 2026). We found no Nottingham-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'Can you build an ecommerce website for a Nottingham retailer?',
          a: 'Yes. For a Nottingham retailer that usually means a Shopify or WooCommerce store with product data imported cleanly, card payments, delivery and collection rules, and product pages set up for search before launch. Whito listed UK ecommerce sites at £5,000 to £20,000 or more (read 30 November 2026). For GPSUK, a UK promotional products distributor, we built a B2B ecommerce store with a distributor portal, where trade buyers log in, see their own prices and reorder.'
        },
        {
          q: 'Do you build accessible websites for Nottingham healthcare and education?',
          a: 'Yes. We build to WCAG 2.2 level AA, the W3C standard: text alternatives for images, full keyboard access, colour contrast that meets the AA minimum, and form fields with clear labels. Clinics, care providers, schools and training firms that face procurement checks also get an accessibility statement, and we can document what was tested before launch.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Nottingham businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  oxford: {
    servingAreas: ['Abingdon', 'Bicester', 'Witney', 'Didcot', 'Kidlington', 'Thame', 'Wantage'],
    institutions: ['University of Oxford', 'Oxford Brookes University', 'Ruskin College'],
    businessDistricts: ['Oxford Science Park', 'Begbroke Science Park', 'Milton Park', 'Harwell Campus'],
    marketNote: 'Oxford runs on research, publishing and an unusually dense life sciences cluster, with the science parks at Milton and Harwell nearby pulling in a lot of the commercial activity. Like Cambridge it is a small city with large deal sizes and technically literate buyers.',
    searchNote: 'Search volume inside the city is small, and a meaningful share of the commercial activity actually sits at Milton Park, Harwell and Begbroke rather than in Oxford itself. Targeting only the city name misses a large part of the addressable market.',
    sectorNotes: [
      { sector: 'Education & Research', note: 'Departments and institutes needing durable, low-maintenance sites the team can run themselves.' },
      { sector: 'Technology & Innovation', note: 'Deep-tech spin-outs where the audience is investors and technical partners rather than consumers.' },
      { sector: 'Biotech & Life Sciences', note: 'A dense cluster with regulated communication and long sales cycles.' },
      { sector: 'Publishing', note: 'Content-heavy organisations with large archives where structure and search matter more than styling.' },
    ],
    commonProjects: [
      { title: 'Spin-out and investor-facing sites', note: 'Credible quickly, replaceable after a raise.' },
      { title: 'Research and institute sites', note: 'People, publications and clear maintenance ownership.' },
      { title: 'Science park tenant sites', note: 'Targeting the parks explicitly, not just the city.' },
    ],
    // 2026-11-30 (UK copy Wave 4): title without 'Digital Agency', one city-only
    // section and city FAQs. Cost figures re-read on 30 Nov 2026 at
    // https://whito.co.uk/research/website-design-costs-uk/
    sections: [{
      id: 'science-parks',
      title: 'Websites for Oxford spin-outs and science-park firms',
      lead: 'Web design for Oxford science-park firms starts with where buyers look: many search for Harwell, Milton Park or Begbroke, not Oxford. FactoryJet builds sites for spin-outs and tenants at Oxford Science Park, Begbroke Science Park, Harwell Campus and Milton Park, with a fixed price per phase and the code handed over. Typical needs by location:',
      items: [
        {
          title: 'Harwell Campus and Milton Park, near Didcot',
          note: 'Space, energy and life sciences firms whose partners search the campus name, Didcot or Abingdon. Pages name the campus and the capability, so a partner finds you without typing Oxford.'
        },
        {
          title: 'Early-stage firms at Begbroke and Oxford Science Park',
          note: 'A business website of up to 5 pages in under 7 days gives a new company something credible to send before a grant application or a first partner meeting. Product and team pages follow later.'
        },
        {
          title: 'Life sciences copy that passes review',
          note: 'Biotech and medtech claims go through a sign-off step with your regulatory or scientific lead before anything is published.'
        },
        {
          title: 'Grant-funded project sites',
          note: 'Consortium and Innovate UK project sites often need to stay online and accurate after the funding ends. A static build keeps hosting cheap and leaves very little to patch.'
        }
      ],
      links: [
        {
          href: '/uk/web-design',
          label: 'Web design in the UK'
        },
        {
          href: '/uk/ai-consulting',
          label: 'AI consulting'
        },
        {
          href: '/uk/ai-development',
          label: 'AI development'
        }
      ]
    }],
    copy: {
      metaTitle: 'Oxford Website Design & Web Development | FactoryJet',
      metaDescription: 'Oxford website design and development for Oxfordshire firms, from science-park spin-outs to publishers. UK cost ranges and a fixed price per scope.',
      h1: 'Website design and development for Oxford and Oxfordshire businesses',
      heroLead: 'Oxford website design and development for firms across Oxfordshire, from city-centre publishers to spin-outs at Oxford Science Park, Begbroke, Harwell and Milton Park. You get a written scope first, a fixed price per phase, and the code is yours.',
      extraFaqs: [
        {
          q: 'How much does website design cost in Oxford?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, and said most UK businesses pay £3,000 to £6,000 for a professionally built website (read 30 November 2026). It listed ecommerce sites at £5,000 to £20,000 or more. These are UK figures; we found no Oxford-only survey. FactoryJet quotes a fixed price in writing after a short scoping call and shows a working demo before you sign.'
        },
        {
          q: 'Do you offer digital consultancy in Oxford as well as builds?',
          a: 'Yes. Many Oxford projects start with consultancy before any build: a scoping session, an audit of the current site or store, or a review of where AI could take routine work off your team. You get a written report with a recommended next step, and you decide whether we build it, someone else does, or nobody does. Our AI consulting and ecommerce audit pages cover the detail.'
        },
        {
          q: 'Should I use a website builder, a freelancer or an agency?',
          a: 'Use a builder like Wix or Squarespace if you need three to five pages and have time to write them; Whito listed these at £10 to £50 a month (read 30 November 2026). A freelancer suits a simple site on a tight budget. An agency makes sense when you need a store, integrations, a migration that keeps your Google rankings, or ongoing search work. If you need less than you asked for, we tell you.'
        },
        {
          q: 'Do you cover the rest of Oxfordshire?',
          a: 'Yes. We build websites for businesses across Oxfordshire, including Abingdon, Didcot, Bicester, Kidlington, Witney, Thame, Wantage, Wallingford and Banbury. Projects run over video calls and shared documents, so cost and timeline are the same in every town. If you trade in several towns, each one can get its own page that says what you do there.'
        }
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Oxford businesses are in the cost question at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.'
      }
    },
  },

  plymouth: {
    servingAreas: ['Saltash', 'Ivybridge', 'Tavistock', 'Torpoint', 'Kingsbridge', 'Liskeard', 'Yelverton'],
    institutions: ['University of Plymouth', 'Plymouth Marjon University', 'City College Plymouth'],
    businessDistricts: ['Derriford', 'Langage Business Park', 'Sutton Harbour', 'Estover Industrial Estate'],
    marketNote: 'Plymouth is a defence and marine city first, with the naval base and its supply chain shaping a large part of the local economy, and a marine autonomy and research cluster growing alongside it. Its relative isolation in the far south west means the catchment stretches well into Cornwall.',
    searchNote: 'Geography matters more here than in most cities. Plymouth serves a wide, thinly populated area, so terms naming Cornwall or south Devon towns often bring better enquiries than city terms alone, simply because there is less competition for them.',
    sectorNotes: [
      { sector: 'Maritime & Defence', note: 'Supply-chain firms with security and accreditation requirements. Credibility signals are the content.' },
      { sector: 'Tourism & Hospitality', note: 'Strongly seasonal, with booking performance mattering most in a short window.' },
      { sector: 'Professional Services', note: 'Firms covering a large rural catchment, where service-area content does real work.' },
      { sector: 'Technology', note: 'Marine autonomy and research spin-outs tied to the university and the marine cluster.' },
    ],
    commonProjects: [
      { title: 'Defence supply-chain sites', note: 'Accreditation and clearance status, easy to verify.' },
      { title: 'Wide-catchment service sites', note: 'Built for Devon and east Cornwall, not one city.' },
      { title: 'Seasonal hospitality booking', note: 'Holding up through a short, intense season.' },
    ],
    // 2026-11-30 (UK copy Wave 3): GSC 90 days to 27 Nov, 268 impressions:
    // "web design plymouth" 61 (pos 42.9), "web development agency plymouth" 25,
    // "website design plymouth" pos 15.5, "e-commerce website build in plymouth"
    // pos 22.9, "woocommerce web design plymouth" pos 23. The SERP is led by
    // Devon-wide agencies, so Devon and Cornwall wording goes in the title and
    // copy. The bespoke FAQ answers below are kept; only the cost answer now
    // points to the sourced question. Every price was re-read on 30 Nov 2026:
    //   Whito  https://whito.co.uk/research/website-design-costs-uk/
    stores: {
      title: 'Online stores for Plymouth businesses',
      lead: 'FactoryJet builds ecommerce websites for Plymouth, Devon and Cornwall firms, from tourism businesses selling in a short summer season to marine and defence suppliers with trade customers. We build the store, connect it to the systems you already run, and set up product pages for search before launch.',
      items: [
        { title: 'Seasonal stores and bookings for tourism', note: 'Gift vouchers, experiences and bookings that hold up at the summer peak and stay simple to run through the quiet months.' },
        { title: 'Trade ordering for marine and defence suppliers', note: 'Account customers log in, see their own prices and reorder without an email chain. The GPSUK trade storefront works this way.' },
        { title: 'WooCommerce and Shopify builds', note: 'WooCommerce for firms already on WordPress or wanting more control, Shopify for a team that wants hosting and updates handled. We are building Sow Easy\'s WooCommerce trade store with Odoo as the source of stock and pricing.' },
        { title: 'Moving platforms without losing rankings', note: 'Every product and category URL mapped and redirected before launch, so Google rankings carry over to the new store.' },
      ],
      links: [
        { href: '/uk/ecommerce-development', label: 'E-commerce development in the UK' },
        { href: '/uk/woocommerce', label: 'WooCommerce development in the UK' },
        { href: '/case-studies/sow-easy-distributor-portal', label: 'The Sow Easy build' },
        { href: 'https://whito.co.uk/research/website-design-costs-uk/', label: 'UK website cost ranges (Whito)' },
      ],
    },
    copy: {
      metaTitle: 'Web Design Plymouth, Devon & Cornwall | FactoryJet',
      metaDescription: 'Website design, development and online stores for Plymouth, Devon and east Cornwall firms. Fixed price per agreed scope, you own the code, UK cost ranges explained.',
      h1: 'Web design and online stores for Plymouth businesses',
      catchmentTitle: 'Web design across Devon and east Cornwall',
      faqTitle: 'Plymouth web design questions',
      extraFaqs: [
        {
          q: 'How much does a website cost for a Plymouth business?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page site from a UK freelancer and £3,000 to £5,000 from an agency, and £5,000 to £20,000 or more for an ecommerce site (read 30 November 2026). Seasonal booking features for tourism businesses add to scope. These are UK figures; we found no Plymouth or Devon survey. FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.',
        },
        {
          q: 'Who is the best web design agency in Plymouth and Devon?',
          a: 'The best agency for a Plymouth or Devon business shows live sites you can click through, has reviews you can verify on Clutch, hands over the code and domain, and puts a fixed scope in writing. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. Judge any agency, us included, on those four checks, and get more than one quote.',
        },
        {
          q: 'Should I use a website builder, a freelancer or an agency in Plymouth?',
          a: 'Use a website builder such as Wix or Squarespace when you need three to five pages and have time to build them yourself. Use a freelancer when the budget is tight and the scope is simple. Use a web design and development agency when you need an online store, bookings, integrations, a rebuild that keeps your Google rankings, or ongoing SEO. If a builder suits you better, we will tell you so.',
        },
      ],
      heroLead: 'Web design, development and online stores for Plymouth, Devon and Cornwall businesses, from Barbican restaurants to engineering firms in the Devonport dockyard supply chain. Senior people build it, the scope is fixed in writing first, and everything is yours at the end.',
      answerFirstNote: 'You own the code, the domain and the data from day one. Plymouth firms often sell well past the city boundary, across the Tamar into Cornwall and out through the South Hams, so we plan the site around that whole catchment. If you need less than you asked for, we tell you before we quote.',
      termsLead: 'Monthly UK search volume for Plymouth terms, taken from Google Ads keyword data. The competition column shows how many advertisers bid on a term. It says little about how hard the term is to rank for organically.',
      competitorsLead: 'These Plymouth agencies hold page-one spots for “web design plymouth” right now, shown with their live positions. Ask a few of them to quote too. If one suits your project better than we do, go with them.',
      employersLead: 'Plymouth’s larger employers lean towards defence, the naval base at Devonport and the university. They set local pay and draw engineers and researchers to the city. We list them for context. They are not our clients.',
      districtsLead: 'Plymouth’s commercial activity is spread out: the hospital and business parks up at Derriford, industrial estates on the edge of the city, and offices around Sutton Harbour.',
      areasLead: 'From the Hoe and the Barbican across to the Devonport side of the city. Cost and timeline are the same wherever your office is.',
      catchmentLead: 'Plymouth sits on the edge of Devon with Cornwall across the Tamar, so many firms here sell into both counties. In the South Hams, Ivybridge and Kingsbridge buyers search by town. Along the Tamar Valley, Tavistock and Yelverton firms serve a wide rural area. In east Cornwall, Saltash, Torpoint and Liskeard businesses sell back into the city. Search follows the same pattern, which is why nearby town names belong on a Plymouth site.',
      institutionsLead: 'The University of Plymouth is known for marine science and engineering, and the city’s marine research groups produce spin-outs and project work that need clear, fast websites.',
      midCtaSub: 'Share your website address. We will look at it the way a customer in Plymouth or east Cornwall would, then send back the three changes most likely to bring in more enquiries.',
      faqAnswers: {
        'Do you work with businesses in Plymouth?': 'Yes, across Plymouth and the rest of Devon, plus east Cornwall over the Tamar. Projects run over video calls and shared documents, with senior people on the work from scoping to launch.',
        'Which Plymouth areas do you cover?': 'Every part of the city, from the City Centre and the Hoe to the Barbican, Sutton Harbour and Devonport. A firm on the waterfront and one up at Derriford get the same price and the same timeline.',
        'What kinds of Plymouth businesses do you usually build for?': 'Plymouth leans on maritime and defence, tourism and hospitality, and professional services, so most work takes one of three shapes. Defence and marine suppliers need sites that prove credibility fast. Hospitality needs booking that copes with the summer peak. Service firms covering a wide rural area need enquiry sites built around the towns they reach.',
        'Is the Plymouth market competitive for search?': 'It depends on the term. Broad terms like “web design plymouth” are fought over by the agencies named on this page. Searches that pair a service with a nearby town, such as Saltash, Ivybridge or Tavistock, usually face far less competition and carry clearer intent. We show you which of those your budget can reach before you commit.',
        'Do I need a local Plymouth agency?': 'Only if someone has to be on site, and building a website does not need that. What counts is whether the team understands how Plymouth trades, from the dockyard supply chain to the summer visitor season, and whether they reply quickly and plainly.',
        'How long does a website take to build?': 'A business website of up to 5 pages for a Plymouth firm can go live in under 7 days. Larger sites, stores and anything that connects to systems you already run take longer, because the effort goes into data and integration. After scoping you get a phased plan with milestones.',
        'What does a website cost?': 'That depends on scope, the number of pages and how many systems need to connect. UK market ranges are in the cost question at the top of this list. A short call is enough to scope your project, and you then get a fixed written proposal before any work begins.',
        'Do I own the website when it is finished?': 'Yes, all of it: the code, the domain, the hosting account and the data. You pay us no subscription and nothing is locked in. If you later move to another team, in Plymouth or anywhere else, everything is handed over.',
        'Is it a custom build or a template?': 'Custom. We design from your content and goals, not from a theme. Where an established platform is the better commercial choice, such as Shopify for a store, we recommend it rather than building from scratch to make the job bigger.',
        'Can you rebuild my existing site without losing rankings?': 'Yes. This is the step most rebuilds get wrong. Before the build starts, every indexed URL is mapped to its new address. Redirects go in as single hops, and we check Search Console coverage every day for the first weeks after launch. Losing the redirect map can cost more than the redesign saves.',
        'Will I be able to update the site myself?': 'Yes. At handover you get a short training session and plain-English notes. Changing your opening hours for the summer season or posting a news item should not need us.',
        'Do you do SEO as well as the build?': 'Yes. Clean markup, fast pages and a sensible URL structure give a new site a far better start than SEO added later. Our UK SEO work is set out on the SEO hub.',
        'Can you help us rank for Plymouth searches specifically?': 'Yes. That is local SEO, which is a separate job from national SEO: a fully completed Google Business Profile, consistent local citations, real pages for each service and town you cover, and reviews. For a firm selling across Plymouth, the South Hams and east Cornwall, it is usually the best-value search work there is.',
        'What is AI SEO, and do I need it?': 'It means showing up when someone asks ChatGPT or Google’s AI Overview a question, for example which Plymouth firms do a particular job, instead of typing a keyword. In practice it is good SEO plus content that is easy to quote: clear structure and direct answers. Anyone selling it as a secret separate discipline is overselling.',
        'Do you build online stores?': 'Yes, on Shopify, WooCommerce, Adobe Commerce and headless setups. We choose the platform from your catalogue size, any trade or B2B rules, and what has to connect. Our own preferences do not come into it.',
        'What are AI agents in a business context?': 'Software that handles repetitive work, such as answering routine enquiries, keeping stock in step across channels or following up quotes. For a small Plymouth team that means less busywork on routine tasks. People still make the judgement calls.',
        'What happens after launch?': 'Run it yourself, or keep us on for support and improvements. Nothing rolls into a retainer automatically. In a month where nothing needs doing, you should not be paying us.',
        'Do you require a long-term contract?': 'No. Builds are scoped and priced as projects, and any ongoing support runs month to month.',
        'How do we start?': 'Send a short brief or book a call. We look at what you have now, what the site has to do and what fits the budget, then send a written, scoped proposal. You are under no obligation, and nobody will push you to decide during the call.',
      },
    },
  },

  southampton: {
    servingAreas: ['Eastleigh', 'Winchester', 'Romsey', 'Fareham', 'Hedge End', 'Totton', 'Chandlers Ford'],
    institutions: ['University of Southampton', 'Solent University', 'Southampton City College'],
    businessDistricts: ['Ocean Village', 'Southampton Science Park', 'Adanac Park', 'Millbrook Industrial Estate'],
    marketNote: 'Southampton is one of the busiest ports in the country and the UK\'s main cruise terminal, which gives the local economy a strong logistics and maritime services base. The university adds real engineering and computer science depth, particularly in acoustics and marine research.',
    searchNote: 'Southampton, Portsmouth and Winchester are close enough that catchments overlap heavily, and buyers do not always search by the nearest city. Hampshire-level terms are worth testing alongside city ones rather than assuming the city name wins.',
    sectorNotes: [
      { sector: 'Port & Maritime', note: 'Freight, shipping services and marine engineering, selling to operational buyers who want detail fast.' },
      { sector: 'Cruise Industry', note: 'Highly seasonal supporting services, from provisioning to shore excursions, with sharp demand peaks.' },
      { sector: 'Retail', note: 'A large regional retail catchment drawing from across Hampshire.' },
      { sector: 'Education', note: 'Two universities generating spin-outs and a steady flow of short-cycle project work.' },
    ],
    commonProjects: [
      { title: 'Maritime services sites', note: 'Capability and coverage, written for an operations buyer.' },
      { title: 'Hampshire-wide service sites', note: 'Structured for overlapping city catchments.' },
      { title: 'University spin-out sites', note: 'Technical work explained to a commercial audience.' },
    ],
    // 2026-11-30 (UK copy Wave 3): GSC 90 days to 27 Nov, 280 impressions. The
    // best positions are ecommerce ("ecommerce website design southampton" pos 16)
    // and Chandlers Ford ("web design chandlers ford" pos 5, "website design
    // company in chandlers ford" pos 17.6), plus "affordable business websites
    // southampton" (pos 25.6). Southampton-only copy lives here. Every price was
    // re-read on 30 Nov 2026:
    //   Whito  https://whito.co.uk/research/website-design-costs-uk/
    stores: {
      title: 'Ecommerce website design for Southampton businesses',
      lead: 'FactoryJet designs and builds ecommerce websites for Southampton and Hampshire firms, from retailers selling to the public to port and marine suppliers with trade accounts. We build the store, connect it to the systems you already run, and set up product and category pages for search before launch.',
      items: [
        { title: 'Shopify and WooCommerce stores', note: 'Shopify suits a team that wants hosting and updates handled; WooCommerce suits a business already on WordPress or needing more control. We recommend the one that fits your catalogue and your team.' },
        { title: 'Trade ordering for port and marine suppliers', note: 'Account customers log in, see their own prices and reorder parts or provisions without an email chain. The GPSUK trade storefront works this way.' },
        { title: 'Moving platforms without losing rankings', note: 'Moves from Magento, WooCommerce or an older platform to a new store, with every product and category URL mapped and redirected before launch so your Google rankings carry over.' },
        { title: 'Stock and order sync', note: 'Orders, stock and invoices passing between the store and your accounting or ERP system, so nobody types them twice.' },
      ],
      links: [
        { href: '/uk/ecommerce-development', label: 'E-commerce development in the UK' },
        { href: '/uk/shopify-development', label: 'Shopify development in the UK' },
        { href: '/case-studies/gpsuk-promotional-products', label: 'The GPSUK trade storefront' },
        { href: 'https://whito.co.uk/research/website-design-costs-uk/', label: 'UK website cost ranges (Whito)' },
      ],
    },
    sections: [
      {
        id: 'chandlers-ford',
        title: 'Web design in Chandlers Ford, Eastleigh and nearby towns',
        lead: 'FactoryJet designs websites for businesses in Chandlers Ford, Eastleigh and the towns around Southampton, as well as in the city itself. A lot of Hampshire firms trade from the towns rather than the centre, and their buyers search with the town name, so a page that names the town you serve does real work.',
        items: [
          { title: 'Chandlers Ford and Eastleigh', note: 'Professional services, trades and retailers serving the north of Southampton. A clear service page for each town brings in searches the city-wide term misses.' },
          { title: 'Hedge End and Fareham', note: 'Service businesses covering the M27 corridor towards Portsmouth, where catchments overlap and buyers do not always search by the nearest city.' },
          { title: 'Totton and Romsey', note: 'Firms west of the city and into the Test Valley, often serving rural customers across a wide area.' },
          { title: 'Winchester', note: 'Professional and independent businesses that sell across Hampshire and want a site that reads as established.' },
        ],
      },
    ],
    copy: {
      metaTitle: 'Southampton Website Design & Ecommerce | FactoryJet',
      metaDescription: 'Website design and ecommerce for Southampton, Chandlers Ford and Hampshire firms. UK cost ranges explained, fixed price per agreed scope, you own the code.',
      h1: 'Website design and online stores for Southampton businesses',
      heroLead: 'Southampton website design and ecommerce for firms across the city, Chandlers Ford, Eastleigh and the rest of Hampshire: business websites, Shopify and WooCommerce stores, and trade ordering for port and marine suppliers. Fixed price per phase, a written scope first, and you own the code.',
      answerFirstHeadline: 'FactoryJet is a web design and development agency for Southampton businesses. We build business websites, online stores and AI tools for firms in Southampton, Chandlers Ford, Eastleigh and across Hampshire, with one team on both the design and the code.',
      answerFirstNote: 'A business website of up to 5 pages can go live in under 7 days; stores and integrations get a phased timeline after scoping. You own the code, the domain and the data on day one, there is no long contract, and if what you need is smaller than what you asked for, we say so before quoting.',
      faqTitle: 'Southampton website design questions',
      extraFaqs: [
        {
          q: 'How much does an affordable business website cost in Southampton?',
          a: 'Whito listed £1,500 to £3,000 for a 5-page business site from a UK freelancer and £3,000 to £5,000 from an agency, and do-it-yourself builders at £10 to £50 a month (read 30 November 2026). Most UK businesses paid £3,000 to £6,000 for a professionally built site. These are UK figures; we found no Southampton-only survey. FactoryJet quotes a fixed price in writing after a short scoping call, and shows a working demo before you sign.',
        },
        {
          q: 'How much does an ecommerce website cost in Southampton?',
          a: 'Whito listed £5,000 to £20,000 or more for an ecommerce website in the UK (read 30 November 2026). Platform fees, payment charges and paid apps come on top of the build. Where a store lands in that range depends on product count, trade pricing rules, and links to stock or accounting systems. FactoryJet quotes a fixed price per phase in writing after a short scoping call.',
        },
        {
          q: 'Who is the best web design company in Southampton?',
          a: 'The best web design company for a Southampton business shows live sites you can click through, has reviews you can verify on Clutch, hands over the code and domain, and puts a fixed scope in writing. FactoryJet is our answer: rated 5.0 on Clutch, 500+ businesses served and 97% delivered on time or early. Judge any agency, us included, on those four checks, and get more than one quote.',
        },
        {
          q: 'I need a new website for my small business in Southampton. Who should I talk to?',
          a: 'Talk to two or three providers and compare written quotes. Before you call, write down the pages you need and what the site has to do: bring in enquiries, take bookings or sell online. Then check each provider\'s reviews on Clutch, ask who owns the code and domain at the end, and ask what edits after launch cost. Our free site review is a quick place to start.',
        },
        {
          q: 'Do you design websites for businesses in Chandlers Ford and Eastleigh?',
          a: 'Yes. We design websites for businesses in Chandlers Ford, Eastleigh, Hedge End, Totton, Romsey, Fareham and Winchester as well as Southampton itself. Projects run over video calls and shared documents, so the town you trade from makes no difference to cost or timeline. Each town you serve can get its own page that says what you do there.',
        },
        {
          q: 'Do you build WordPress websites?',
          a: 'Yes, where WordPress fits. It suits content-heavy sites, teams that already know the editor, and WooCommerce stores. Where a different platform is the better choice, such as Shopify for a store your team wants hosted and updated for them, we say so before quoting. Either way you own the site, the hosting account and the domain.',
        },
      ],
      faqAnswers: {
        'What does a website cost?': 'It moves with page count, content, and how many systems have to connect, such as payments, stock or accounts. UK market ranges for Southampton businesses are in the cost questions at the top of this list. FactoryJet quotes a fixed price per agreed scope after a short call, in writing, before any work starts.',
        'Do you build online stores?': 'Yes. For Southampton businesses that usually means Shopify, WooCommerce or a B2B trade store where account customers reorder at their own prices. The platform follows your catalogue size, your trade rules and what has to connect to your stock system. The ecommerce section on this page sets out what that work covers.',
      },
    },
  },
}

export const getCityDepth = (slug: string): CityDepth | undefined => CITY_DEPTH[slug]
