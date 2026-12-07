import React from 'react';
import type { BlogPost } from '../data.types';

/*
 * 2026-09-28 lead-gen pass. Every number in this post was re-checked that day against the
 * source it is attributed to (links in the Sources list at the bottom):
 *   - JPMorgan Chase Institute: 17.7% (Dec 2025), 5.2% (Jan 2023), 1.7% (Jan 2019).
 *   - US Census Bureau story, May 2026: 17% to 20% (Dec 14 2025 to May 3 2026); 32% at 100-249
 *     employees; under 20% at four or fewer employees.
 *   - Federal Reserve FEDS Note, Apr 3 2026: about 18% of firms by year-end 2025.
 *   - SBA Office of Advocacy, Sep 2025: 6.3% small vs 11.1% large (factor 1.8), small up to 8.8%;
 *     nearly 82% of firms under five employees cite "not applicable"; 6.7% lack of knowledge,
 *     6.3% privacy.
 *   - Thryv press release, Jul 2025 (540 interviews, May 2025): 39% to 55%; 47% to 68% at 10-100
 *     employees; 63% daily; 62% / 55% / 46% top uses; 58% save 20+ hours a month.
 * The earlier version carried a "77% see no use case" figure and a barrier list (62%, 60%, 38%,
 * 34%, 37%) that the cited SBA report does not contain, plus ROI figures (80%+, 16%, 25-35%, 20%,
 * 93%, 62%, median of 5 tools) with no source on the page. Those are gone. Do not re-add a number
 * without adding the source that states it.
 *
 * 2026-12-07 re-check (batch 16). All sources above fetched again that day. Corrections:
 *   - JPMorgan Chase Institute (published Apr 14 2026, 4.6 million firms with Chase Business
 *     Banking accounts): 17.7% is a cumulative "adopter" share, firms that had EVER paid for an AI
 *     service by the end of 2025. Copy now says "had paid", not "were paying in December 2025".
 *     Also used: employer 26.1% vs nonemployer 15.3% (Dec 2025); 2025 cohort hit 10% in six months
 *     vs 77 months for 2019; marketing AI paid by 2.72% and generative AI by 12.03% of firms (2025).
 *   - Census: question wording broadened in November 2025 to AI use "in any business function";
 *     national rate 19.8%, Information 39.7%, Finance and Insurance 33.9%, Retail about 14%, 37% at
 *     250+ employees (as of May 3 2026).
 *   - SBA barrier figures come from the Census AI supplement asked Dec 2023 to Feb 2024.
 *   - Added: U.S. Chamber of Commerce Empowering Small Business 2025 (Teneo, 3,870 firms under 250
 *     staff, June 6 to 26 2025): 58% use AI, 40% in 2024, 23% in 2023; 44% gen AI chatbot, 20% AI
 *     coding, 16% image tools. 2026 edition (3,732 firms, July 23 to Aug 6 2026): 66%; 41% chatbot,
 *     27% predictive, 26% coding, 24% agentic, 22% image.
 *   - Federal Reserve: BTOS surveys 1.2 million businesses, about 20,000 responses per survey;
 *     adoption grew 68% in the year to September 2025.
 */

const LINK = 'text-[#B23E13] underline hover:text-[#8F3210]';

export const post: BlogPost = {
  id: '219',
  slug: 'ai-adoption-us-small-businesses-2026',
  title: 'US Small Business AI Adoption Statistics (2025 Data): 17.7% Have Paid for AI',
  excerpt:
    'Short answer: 17.7% of US small businesses had paid for an AI service by the end of 2025, up from 5.2% in January 2023 (JPMorgan Chase Institute, based on real payments). The US Census Bureau puts AI use at 17% to 20% of businesses. Owner surveys that count any use go higher: the U.S. Chamber of Commerce found 58% in 2025.',
  category: 'Emerging Tech',
  author: 'Bhavesh Barot',
  date: 'Jun 8, 2026',
  dateModified: 'Dec 7, 2026',
  readTime: '9 min read',
  imageUrl: '/blog-images/ai-adoption-us-small-businesses-2026.webp',
  meta: {
    title: 'Small Business AI Adoption Statistics 2025 (US) | FactoryJet',
    description:
      'Small business AI adoption statistics: 17.7% of US small firms had paid for AI by end of 2025 (JPMorgan Chase). Census, SBA and US Chamber surveys compared.',
  },
  quickAnswer:
    "17.7% of US small businesses had paid for an AI service by the end of 2025, up from 5.2% in January 2023 (JPMorgan Chase Institute payment data). The Census Bureau's survey puts AI use at 17% to 20% of US businesses. Owner surveys that count any use run higher: the U.S. Chamber of Commerce found 58% in 2025.",
  keyTakeaways: [
    '17.7% of US small businesses had paid for an AI service by the end of 2025, up from 5.2% in January 2023 and 1.7% in January 2019 (JPMorgan Chase Institute, based on actual payments by 4.6 million small businesses).',
    'The US Census Bureau found 17% to 20% of US businesses used AI between December 2025 and May 2026 (19.8% as of May 3, 2026). It was 32% for firms with 100 to 249 employees and under 20% for firms with four or fewer.',
    'The Federal Reserve estimates about 18% of US firms had adopted AI by the end of 2025.',
    'Owner surveys that count any use run higher: the U.S. Chamber of Commerce found 58% of small businesses used AI in its June 2025 survey and 66% in 2026, and Thryv found 55% in May 2025, up from 39% in 2024.',
    'The top reason small firms skip AI is that it does not seem to fit: nearly 82% of businesses with fewer than five employees gave that reason for not planning to use it (SBA Office of Advocacy, reading Census questions asked from December 2023 to February 2024).',
    'Small firms are catching up. On the SBA measure, small business AI use rose from 6.3% to 8.8% in six months of 2025 while large-firm growth slowed.',
  ],
  faqs: [
    {
      q: 'What percentage of US small businesses use AI in 2027?',
      a: 'It depends on what you count. 17.7% of US small businesses had paid for an AI service by the end of 2025, per JPMorgan Chase Institute payment data. The US Census Bureau found 17% to 20% of businesses used AI from December 2025 to May 2026, and the Federal Reserve puts it at about 18% of firms at the end of 2025. Owner surveys that count any use go higher: the U.S. Chamber of Commerce found 66% in its 2026 survey.',
    },
    {
      q: 'What percentage of businesses are currently using AI?',
      a: "About one in five US businesses of any size. In the Census Bureau's Business Trends and Outlook Survey, 19.8% of businesses said they used AI in the two weeks up to May 3, 2026, and 20% to 23% expected to within six months. Use ran higher in the Information sector (39.7%) and in Finance and Insurance (33.9%), and lower in Retail Trade (about 14%).",
    },
    {
      q: 'What is the small business AI adoption rate for 2024 and 2025?',
      a: 'Every source shows a rise from 2024 to 2025. The U.S. Chamber of Commerce survey went from 40% of small businesses using AI in 2024 to 58% in 2025. Thryv went from 39% to 55%. On payment data, the share of small businesses that had ever paid for AI reached 17.7% by the end of 2025 (JPMorgan Chase Institute). The Federal Reserve found Census-measured adoption grew 68% in the year to September 2025.',
    },
    {
      q: 'What is the small business AI adoption rate trend?',
      a: 'It is climbing fast. JPMorgan Chase Institute data shows the share of small businesses that had paid for AI went from 1.7% in January 2019 to 5.2% in January 2023, then to 17.7% by the end of 2025. Most of that jump came after 2023. New businesses move fastest: firms that opened in 2025 reached 10% adoption within six months, while firms that opened in 2019 took 77 months.',
    },
    {
      q: 'Why do AI adoption statistics for small businesses disagree so much?',
      a: 'They measure different things. JPMorgan Chase counts businesses that actually paid for an AI service, so free tools are left out. The Census Bureau asks whether a business used AI in any business function in the last two weeks (before November 2025 it asked only about producing goods or services). Owner surveys like the U.S. Chamber of Commerce and Thryv ask whether owners use AI at all, which includes trying a free chatbot once. Paid use is the best sign that AI is part of how a business runs.',
    },
    {
      q: 'What did the U.S. Chamber of Commerce small business AI adoption 2025 report find?',
      a: 'The U.S. Chamber of Commerce report "Empowering Small Business" for 2025, run with Teneo Research, surveyed 3,870 US small businesses with fewer than 250 employees from June 6 to 26, 2025. It found 58% used AI, up from 40% in 2024 and 23% in 2023. The most used type was a generative AI chatbot (44%), then AI coding tools (20%) and image creation tools (16%). The 2026 edition, collected July 23 to August 6, 2026, put the figure at 66%.',
    },
    {
      q: 'Is there an SBA small business AI adoption survey for 2025?',
      a: 'Not a separate survey. The SBA Office of Advocacy published "AI in Business: Small Firms Closing In" on September 24, 2025, using Census Business Trends and Outlook Survey data from September 2023 to August 2025. It found small businesses (under 250 employees) at 8.8% AI use, up from 6.3% six months earlier, against 11.1% for large firms. Its question counted AI used to produce goods or services, which is one reason its figures sit below other sources.',
    },
    {
      q: 'What does the JPMorgan Chase Institute report on AI use by small businesses show?',
      a: '"Understanding the use of AI among small businesses", published April 14, 2026, tracked payments to more than 500 AI tools by 4.6 million small businesses with Chase business bank accounts from 2019 to 2025. 17.7% had paid for AI by the end of 2025. Employer firms were ahead: 26.1% against 15.3% of businesses with no employees in December 2025. Free tools are not counted, so the report says it may understate real use.',
    },
    {
      q: 'What are the biggest barriers to AI adoption for small businesses?',
      a: 'Relevance, by a wide margin. The SBA Office of Advocacy, reading Census questions asked from December 2023 to February 2024, found nearly 82% of businesses with fewer than five employees said AI was not applicable to their business when asked why they were not planning to use it. The next reasons were far behind: lack of knowledge about AI (6.7%) and privacy concerns (6.3%). As businesses get bigger, more complex concerns such as cost and security move up.',
    },
    {
      q: 'Are small businesses catching up to large companies in AI adoption?',
      a: 'Yes. The SBA Office of Advocacy reported that in early 2025, 6.3% of small businesses (under 250 employees) used AI against 11.1% of large ones, a factor of 1.8. Six months later the small business share had risen to 8.8% while large-firm growth slowed. The SBA estimated small firms may be only about a year behind.',
    },
    {
      q: 'Does company size change AI adoption?',
      a: 'Yes. In the Census Bureau data, 37% of firms with 250 or more employees used AI, and 32% of firms with 100 to 249 employees did in the period ending May 3, 2026, while fewer than 20% of firms with four or fewer employees did. JPMorgan Chase payment data shows a split by staff too: 26.1% of employer firms had paid for AI by December 2025, against 15.3% of businesses with no employees. Older SBA data showed a U shape, with firms under five employees ahead of other small businesses.',
    },
    {
      q: 'Which industries have the highest AI adoption?',
      a: 'Knowledge work leads. As of May 3, 2026, the Census Bureau measured AI use at 39.7% in the Information sector and 33.9% in Finance and Insurance, against a national rate of 19.8%. Retail Trade was lower, at about 14%. The JPMorgan Chase Institute payment data points the same way: information, professional services and educational services led small business adoption, while labor-intensive industries lagged.',
    },
    {
      q: 'How are small businesses actually using AI?',
      a: 'In Thryv\'s 2025 survey of 540 small business decision makers, the top uses were data analysis (62%), content generation (55%) and customer engagement tools like chatbots (46%). 63% said they use AI daily and 58% said it saves them more than 20 hours a month. Treat these as self-reported numbers from owners who already use AI.',
    },
    {
      q: 'How many small businesses use AI agents?',
      a: "About one in four, by owners' own account. The U.S. Chamber of Commerce 2026 survey of 3,732 small businesses found 24% used an agentic AI tool, meaning software that carries out a task with several steps on its own. That sits behind generative AI chatbots (41%), predictive AI tools (27%) and AI coding tools (26%), and ahead of image creation tools (22%).",
    },
    {
      q: 'How many small businesses use AI marketing tools?',
      a: "It depends on whether you count paid tools. In JPMorgan Chase Institute payment data, about 3% of small businesses paid for a marketing AI service in 2025, while 12% paid for generative AI tools, which many use for marketing copy. In Thryv's May 2025 owner survey, 55% of AI users said they used it for content generation, second only to data analysis (62%).",
    },
    {
      q: 'What is the most credible source for small business AI adoption data?',
      a: "The US Census Bureau Business Trends and Outlook Survey and the JPMorgan Chase Institute. Census samples 1.2 million businesses on a rolling basis and got about 20,000 responses per survey in late 2025. JPMorgan Chase looks at real payments to AI providers, so it does not rely on what owners remember. The Federal Reserve's April 2026 note calls the Census survey the best source for the share of US businesses using AI. Owner surveys are useful for direction, not for the exact level.",
    },
    {
      q: 'Is it too late for a small business to start using AI?',
      a: 'No. On the payment data, about 82% of US small businesses had never paid for an AI service by the end of 2025. The businesses that pull ahead pick one or two jobs that eat the most hours every week, like answering the same customer questions or following up on leads, and put AI on those first.',
    },
    {
      q: "What's the difference between AI chatbots and AI agents for small businesses?",
      a: "A chatbot answers questions from a knowledge base. It responds but does not act. An AI agent can finish a task with several steps: follow up with a lead, update a CRM record, send a quote or book an appointment. Agents do more, but they need to be connected to your systems and tested properly, which is the part most small businesses need help with.",
    },
    {
      q: 'How do I know which AI project to start with?',
      a: 'List your three most time-consuming repetitive tasks and how many hours each takes a week. Pick the one where a mistake is cheap to fix and the volume is high, such as order status questions, lead follow-up or product descriptions. Start there, measure hours saved for a month, then decide on the next one.',
    },
    {
      q: 'Are AI tools safe for small businesses to use?',
      a: 'The main risks are data privacy (feeding customer or private data into a third-party AI system), wrong answers, and relying on it too much. Read each tool\'s data usage policy before you give it customer data, check AI-written content before it goes out, and keep a person in the loop for anything high-stakes, like refunds, pricing or legal wording.',
    },
    {
      q: 'How much does it cost to add AI to a small business?',
      a: 'Off-the-shelf AI tools are sold as monthly subscriptions, and many have free tiers. A custom AI agent connected to your own store, CRM or inbox is a build project. FactoryJet quotes the build and ongoing support as fixed prices in writing after scoping, and keeps managing the servers, AI models, APIs and maintenance after launch. Our AI agent cost guide covers market ranges for the build itself.',
    },
    {
      q: 'Is there a government source for AI adoption data?',
      a: 'Yes. The US Census Bureau\'s Business Trends and Outlook Survey (BTOS) tracks AI use every two weeks and got about 20,000 responses per survey in late 2025. The Federal Reserve published "Monitoring AI Adoption in the US Economy" in April 2026. The SBA Office of Advocacy published "AI in Business: Small Firms Closing In" in September 2025. All three are free to read.',
    },
    {
      q: 'How do I get started with AI for my website or online store?',
      a: 'Start with the job that costs you the most hours: customer questions, order status, lead follow-up or product content. FactoryJet designs and builds custom AI agents for those jobs, connects them to your store, CRM or inbox, and stays on to support them after launch. You own what we build. Book a 30-minute call and we will tell you which job to automate first.',
    },
  ],
  content: (
    <>
      <p className="text-sm text-gray-500 mb-6">
        Updated December 7, 2026. Every statistic below names its source and the year its data was collected. Figures were last re-checked against those sources on December 7, 2026.
      </p>

      <div className="bg-amber-50 border border-amber-200 p-5 rounded-lg mb-8">
        <p className="font-semibold text-amber-900 mb-1">The short answer</p>
        <p className="text-amber-900">
          <strong>17.7% of US small businesses had paid for an AI service by the end of 2025</strong>,
          up from 5.2% in January 2023 (JPMorgan Chase Institute). The US Census Bureau puts AI use at
          17% to 20% of US businesses, and the Federal Reserve says about 18%. The 55% and 58% figures
          you may have seen come from owner surveys (Thryv and the U.S. Chamber of Commerce) that
          count any use at all. So roughly four out of five small businesses have not made AI part
          of how they run yet.
        </p>
      </div>

      <div className="not-prose my-8 rounded-2xl border border-[#E5DFD7] bg-[#FAFAF7] p-5 md:p-6">
        <p className="text-base text-slate-800 leading-relaxed">
          <strong>Want to be in the 17.7%, without guessing?</strong> We build custom AI agents for
          small businesses: customer support, lead follow-up and order questions, connected to the
          tools you already use.{' '}
          <a href="/services/ai-agent-development" className="font-semibold text-[#B23E13] underline">
            See AI agent development
          </a>{' '}
          or{' '}
          <a href="/services/ai-automation" className="font-semibold text-[#B23E13] underline">
            AI automation services
          </a>
          .
        </p>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Small Business AI Adoption Rate: 2024 and 2025 Statistics
      </h2>
      <p className="mb-4">
        The key numbers in one place. Each row names the publisher and the period the data was
        collected. The sections below explain why they differ.
      </p>
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full border-collapse border border-gray-300 text-sm">
          <thead className="bg-gray-100 text-gray-900">
            <tr>
              <th className="p-3 border text-left">Statistic</th>
              <th className="p-3 border text-left">Figure</th>
              <th className="p-3 border text-left">Source and period</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border">Small businesses that had paid for AI</td>
              <td className="p-3 border font-semibold">17.7%</td>
              <td className="p-3 border">JPMorgan Chase Institute, end of 2025</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border">Same measure, three years earlier</td>
              <td className="p-3 border font-semibold">5.2% (Jan 2023), 1.7% (Jan 2019)</td>
              <td className="p-3 border">JPMorgan Chase Institute</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border">US businesses using AI</td>
              <td className="p-3 border font-semibold">17% to 20% (19.8% on May 3, 2026)</td>
              <td className="p-3 border">US Census Bureau BTOS, Dec 14 2025 to May 3 2026</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border">Firms with 100 to 249 employees using AI</td>
              <td className="p-3 border font-semibold">32%</td>
              <td className="p-3 border">US Census Bureau, May 2026</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border">Firms with 4 or fewer employees using AI</td>
              <td className="p-3 border font-semibold">Under 20%</td>
              <td className="p-3 border">US Census Bureau, May 2026</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border">US firms that had adopted AI</td>
              <td className="p-3 border font-semibold">About 18%</td>
              <td className="p-3 border">Federal Reserve FEDS Note, end of 2025</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border">Small vs large firms using AI</td>
              <td className="p-3 border font-semibold">6.3% to 8.8% vs 11.1%</td>
              <td className="p-3 border">SBA Office of Advocacy, 2025</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border">Firms under 5 employees saying AI is not applicable</td>
              <td className="p-3 border font-semibold">Nearly 82%</td>
              <td className="p-3 border">SBA Office of Advocacy, 2025</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border">Owners who say they use AI at all</td>
              <td className="p-3 border font-semibold">55% (39% in 2024)</td>
              <td className="p-3 border">Thryv survey of 540 owners, May 2025</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border">Small businesses using AI (owner survey)</td>
              <td className="p-3 border font-semibold">58% (40% in 2024, 23% in 2023)</td>
              <td className="p-3 border">U.S. Chamber of Commerce, 3,870 firms, June 2025</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border">Same survey, next edition</td>
              <td className="p-3 border font-semibold">66%</td>
              <td className="p-3 border">U.S. Chamber of Commerce, 3,732 firms, July to Aug 2026</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border">AI users saving more than 20 hours a month</td>
              <td className="p-3 border font-semibold">58%</td>
              <td className="p-3 border">Thryv survey, 2025 (self-reported)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-4 text-sm text-gray-700">
        Sources are linked in the list at the bottom of this page.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Why You See 17.7%, 55% and 58%</h2>
      <p className="mb-4">
        You have probably seen the headline &ldquo;55% of small businesses now use AI.&rdquo; That
        number is real, but it measures something different from what most people assume.
      </p>
      <p className="mb-4">
        <strong>The 55% figure</strong> comes from{' '}
        <a
          href="https://investor.thryv.com/news/news-details/2025/AI-Adoption-Among-Small-Businesses-Surges-41-in-2025-According-to-New-Survey-from-Thryv/"
          className={LINK}
          target="_blank"
          rel="noopener noreferrer"
        >
          Thryv&apos;s 2025 survey
        </a>{' '}
        of 540 small business decision makers, up from 39% in 2024. It counts owners who say they
        use AI in some way. That includes someone who used ChatGPT once to draft an email.
      </p>
      <p className="mb-4">
        <strong>The 17.7% figure</strong> comes from the JPMorgan Chase Institute&apos;s analysis of{' '}
        <em>actual payments</em> small businesses made to AI providers through December 2025. It is
        payment data, not a survey. A business that pays for an AI tool every month is using it for
        real work.
      </p>
      <p className="mb-4">
        Neither number is wrong. The gap between them, about 37 percentage points, is the gap
        between trying AI and running part of the business on it. That gap is the most useful thing
        in this whole data set.
      </p>

      <figure
        className="not-prose my-8 rounded-2xl border border-[#E5DFD7] bg-white p-5 md:p-6"
        aria-labelledby="ai-adoption-scale-title"
      >
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B23E13] mb-1">
          Same question, five measures
        </p>
        <p id="ai-adoption-scale-title" className="text-lg font-bold text-slate-900 mb-4">
          AI use among US businesses, by how each source counts it
        </p>
        <ul className="space-y-4">
          {[
            { label: 'Had paid for an AI service', source: 'JPMorgan Chase Institute, end of 2025', value: 17.7 },
            { label: 'Firms that had adopted AI', source: 'Federal Reserve, from Census data, end of 2025', value: 18 },
            { label: 'Used AI in the last two weeks', source: 'US Census Bureau BTOS, May 3, 2026', value: 19.8 },
            { label: 'Owners who say they use AI', source: 'Thryv, May 2025', value: 55 },
            { label: 'Owners who say they use AI', source: 'U.S. Chamber of Commerce, June 2025', value: 58 },
          ].map((row) => (
            <li key={row.source}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-sm font-semibold text-slate-900">{row.label}</span>
                <span className="font-mono text-sm font-bold text-slate-900">{row.value}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full rounded-full bg-[#F1ECE6]" aria-hidden="true">
                <div
                  className="h-2 rounded-full bg-[#F05A28]"
                  style={{ width: `${row.value}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-slate-600">{row.source}</p>
            </li>
          ))}
        </ul>
        <figcaption className="mt-4 border-t border-[#E5DFD7] pt-3 text-xs text-slate-600">
          The first three count paid or measured use and land near 18%. The last two ask owners
          whether they use AI at all, which includes trying a free chatbot.
        </figcaption>
      </figure>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Government Data Shows 17% to 20% of US Businesses Use AI
      </h2>
      <p className="mb-4">
        The US Census Bureau&apos;s Business Trends and Outlook Survey asks businesses about AI every
        two weeks. From December 14, 2025 to May 3, 2026, the numbers held steady:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>
          <strong>17% to 20%</strong> of US businesses reported using AI
        </li>
        <li>
          Firms with <strong>4 or fewer employees</strong>: less than 20% reported AI use
        </li>
        <li>
          Firms with <strong>100 to 249 employees</strong>: 32% reported AI use
        </li>
      </ul>
      <p className="mb-4">
        The Federal Reserve&apos;s April 2026 note lands in the same place: about 18% of firms had
        adopted AI by the end of 2025. JPMorgan Chase makes the same check in its own report: its
        17.7% sits next to a Census reading of 17.8% for the same period. When the government data
        and the payment data agree this closely, you can trust the level.
      </p>
      <p className="mb-4">
        One change to know about: in November 2025 the Census Bureau widened its question from AI
        used &ldquo;in producing goods or services&rdquo; to AI used &ldquo;in any business
        function.&rdquo; Figures from before and after that date are not a like-for-like series.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Official 2025 Small Business AI Adoption Surveys in the United States
      </h2>
      <p className="mb-4">
        Six reports carry most of the numbers quoted about US small businesses and AI. Here is who
        ran each one, when the data was collected and what it found.
      </p>
      <h3 className="text-xl font-bold mt-6 mb-3">US Census Bureau: Business Trends and Outlook Survey</h3>
      <p className="mb-4">
        The government&apos;s own measure. The survey samples 1.2 million businesses on a rolling
        basis and got about 20,000 responses per survey in late 2025, according to the Federal
        Reserve. From December 14, 2025 to May 3, 2026, 17% to 20% of US businesses said they used
        AI, and 37% of firms with 250 or more employees did.
      </p>
      <h3 className="text-xl font-bold mt-6 mb-3">SBA Office of Advocacy: AI in Business, Small Firms Closing In</h3>
      <p className="mb-4">
        The SBA small business AI adoption report most people mean is this one, published September
        24, 2025. It is an analysis of Census survey data from September 2023 to August 2025, not a
        separate SBA survey. It found 8.8% of small businesses (under 250 employees) using AI to
        produce goods or services, against 11.1% of large firms.
      </p>
      <h3 className="text-xl font-bold mt-6 mb-3">
        U.S. Chamber of Commerce: Empowering Small Business 2025 Report
      </h3>
      <p className="mb-4">
        The U.S. Chamber of Commerce and Teneo Research surveyed 3,870 small businesses with fewer
        than 250 employees online from June 6 to 26, 2025. 58% said they used AI, up from 40% in
        2024 and 23% in 2023. The 2026 edition, collected July 23 to August 6, 2026 from 3,732
        businesses, put it at 66%. These are owners reporting any use, so they run well above the
        Census figure.
      </p>
      <h3 className="text-xl font-bold mt-6 mb-3">
        JPMorgan Chase Institute: Understanding AI Use by Small Businesses
      </h3>
      <p className="mb-4">
        Published April 14, 2026, this report tracks payments to more than 500 AI tools by 4.6
        million small businesses with Chase business bank accounts from 2019 to 2025. It is the
        source of the 17.7% figure. Free tools are not counted, so the report itself says it may
        understate real use.
      </p>
      <h3 className="text-xl font-bold mt-6 mb-3">Federal Reserve and Thryv</h3>
      <p className="mb-4">
        The Federal Reserve&apos;s FEDS Note of April 3, 2026 compares three surveys and puts US firm
        adoption at about 18% at the end of 2025. Thryv, a small business software company,
        surveyed 540 owners of firms with 1 to 100 employees from May 4 to 14, 2025 and found 55%
        using AI.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">What Each Source Actually Measures</h2>
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full border-collapse border border-gray-300 text-sm">
          <thead className="bg-gray-100 text-gray-900">
            <tr>
              <th className="p-3 border text-left">Source</th>
              <th className="p-3 border text-left">What it counts</th>
              <th className="p-3 border text-left">Latest figure</th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="p-3 border font-semibold">JPMorgan Chase Institute</td>
              <td className="p-3 border">Small businesses paying an AI provider</td>
              <td className="p-3 border">17.7% (Dec 2025), up from 5.2% (Jan 2023)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border font-semibold">US Census Bureau (BTOS)</td>
              <td className="p-3 border">Businesses using AI, asked every two weeks</td>
              <td className="p-3 border">17% to 20% (Dec 2025 to May 2026)</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border font-semibold">Federal Reserve</td>
              <td className="p-3 border">Firms that have adopted AI, from Census survey data</td>
              <td className="p-3 border">About 18% (end of 2025)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border font-semibold">SBA Office of Advocacy</td>
              <td className="p-3 border">Small (under 250 staff) vs large firms, from Census data</td>
              <td className="p-3 border">8.8% small vs 11.1% large (2025)</td>
            </tr>
            <tr className="bg-white">
              <td className="p-3 border font-semibold">Thryv survey</td>
              <td className="p-3 border">Owners who say they use AI at all</td>
              <td className="p-3 border">55% (2025), up from 39% (2024)</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="p-3 border font-semibold">U.S. Chamber of Commerce</td>
              <td className="p-3 border">Small business owners who say they use AI</td>
              <td className="p-3 border">58% (June 2025), 66% (2026)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mb-4">
        The SBA figure is lower than the Census headline because it uses an older, stricter Census
        question and a different time window. The direction is the same in every source: up, and
        faster since 2023.
      </p>

      <div className="not-prose my-10 rounded-2xl border border-[#E5DFD7] bg-[#FAFAF7] p-6 md:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B23E13] mb-2">
          From trying AI to running on it
        </p>
        <p className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
          Pick one job. We build the AI agent that does it.
        </p>
        <p className="text-slate-700 text-base leading-relaxed mb-5">
          Most small businesses do not need an AI strategy deck. They need one agent that answers
          customer questions, follows up on every lead, or handles order status, connected to their
          store, CRM or inbox. We design it, build it, test it on your real data, and stay on to
          support it. You own what we build.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/services/ai-agent-development"
            className="inline-flex items-center rounded-lg bg-[#B23E13] px-5 py-3 font-semibold text-white hover:bg-[#8F3210]"
          >
            See AI agent development
          </a>
          <a
            href="https://calendly.com/bhavesh-factoryjet/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-slate-50"
          >
            Book a 30-minute call
          </a>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Small Business AI Adoption Challenges: Why Most Small Firms Still Skip AI
      </h2>
      <p className="mb-4">
        The biggest reason is fit. When the SBA Office of Advocacy looked at Census answers from
        December 2023 to February 2024 on why businesses were not planning to use AI,{' '}
        <strong>
          nearly 82% of businesses with fewer than five employees said AI was not applicable to
          their business
        </strong>
        . The next reasons were far behind: lack of knowledge about AI (6.7%) and privacy concerns
        (6.3%). As businesses get bigger, fewer say &ldquo;not applicable&rdquo; and more complex
        concerns, like cost and security, move up.
      </p>
      <p className="mb-4">
        The SBA offered one reading: AI companies may design their products for larger businesses,
        so small firms feel AI is not relevant to them.
      </p>
      <p className="mb-4">
        The AI tools that get the most press, like chat assistants, image generators and code
        assistants, are built for office workers and software teams. A plumber in{' '}
        <a href="/tampa/web-design" className={LINK}>
          Tampa
        </a>
        , a boutique owner in{' '}
        <a href="/nashville/seo" className={LINK}>
          Nashville
        </a>
        , or a food distributor in{' '}
        <a href="/charlotte/seo" className={LINK}>
          Charlotte
        </a>{' '}
        does not immediately see where ChatGPT fits into their Tuesday.
      </p>
      <p className="mb-4">
        The businesses that make AI stick do not start with a general tool. They start with one
        specific job: answering the customer service queue, writing product descriptions, or
        following up with leads at 2am. At FactoryJet, we build that job into the websites and{' '}
        <a href="/services/ecommerce-development" className={LINK}>
          online stores
        </a>{' '}
        we deliver, so the AI part works on day one.
      </p>
      <p className="mb-4">
        If you want a small business AI consultant to help pick that first job, our{' '}
        <a href="/services/ai-consulting" className={LINK}>
          AI consulting service
        </a>{' '}
        starts there. If you would rather see the steps yourself, our guide on{' '}
        <a href="/blog/how-to-build-an-ai-agent-2026" className={LINK}>
          how to build an AI agent
        </a>{' '}
        walks through them in order.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Top Use Cases: How Small Businesses That Use AI Actually Use It
      </h2>
      <p className="mb-4">
        Thryv&apos;s 2025 survey asked owners who use AI what they use it for. These are
        self-reported, so read them as direction, not precise measurement:
      </p>
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li>
          <strong>Data analysis:</strong> 62%
        </li>
        <li>
          <strong>Content generation:</strong> 55%
        </li>
        <li>
          <strong>Customer engagement tools like chatbots:</strong> 46%
        </li>
        <li>
          <strong>Use AI daily:</strong> 63%
        </li>
        <li>
          <strong>Save more than 20 hours a month:</strong> 58%
        </li>
      </ul>
      <p className="mb-4">
        Twenty hours a month is half a work week. That is the real prize, and it comes from putting
        AI on repeat work, not from trying a new tool every week.
      </p>
      <p className="mb-4">
        The U.S. Chamber of Commerce asked which kinds of AI tools small businesses use. In June
        2025 the answers were generative AI chatbots (44%), AI coding tools (20%) and image creation
        tools (16%). By the 2026 survey the list had grown: chatbots 41%, predictive AI tools 27%,
        AI coding tools 26%, agentic AI tools that carry out tasks with several steps 24%, and image
        tools 22%.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">
        Small Firms Are Catching Up. The Window Is Still Open.
      </h2>
      <p className="mb-4">
        In early 2025, large businesses used AI at 1.8 times the rate of small ones: 11.1% against
        6.3%, on the SBA&apos;s measure. Six months later the small business share had climbed to
        8.8% while large-firm growth slowed. The SBA estimated small firms may be only about a year
        behind.
      </p>
      <p className="mb-4">
        The businesses that will look back on 2026 as a turning point are the ones that moved from
        &ldquo;we tried it a few times&rdquo; to &ldquo;AI handles this job for us.&rdquo; That
        comes from picking the three or four tasks your team does by hand every week and putting AI
        on those.
      </p>
      <p className="mb-4">
        If you run an online store: AI answers to customer and order questions, AI-written product
        descriptions, and AI product recommendations are the usual starting points. If you run a
        service business: AI lead follow-up, AI appointment booking and AI help with marketing
        content tend to pay back fastest. For local service businesses in competitive markets, like
        HVAC, plumbing or home services in{' '}
        <a href="/cleveland/seo" className={LINK}>
          Northeast Ohio
        </a>
        , there is a newer reason it matters too. Buyers increasingly ask ChatGPT or Perplexity for
        a recommendation before they ever open Google, and you can{' '}
        <a href="/ai-visibility-checker" className={LINK}>
          check whether those tools name your business
        </a>{' '}
        in about a minute.
      </p>
      <p className="mb-4">
        The 17.7% who are already there started earlier than the other 82.3%, and the JPMorgan
        Chase data shows each new year of firms adopting faster than the last.
      </p>

      <div className="not-prose my-10 rounded-2xl border border-[#E5DFD7] bg-white p-6 md:p-8">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B23E13] mb-2">
          Talk to the founder
        </p>
        <p className="text-xl md:text-2xl font-bold text-slate-900 mb-3">
          Not sure which job to hand to AI first?
        </p>
        <p className="text-slate-700 text-base leading-relaxed mb-5">
          Bring your busiest week. On a 30-minute call with Bhavesh, we will look at where your hours
          go and tell you honestly which job is worth automating first, which is not, and what it
          takes to build. You get a written scope before any work starts. If you want to know what
          drives the cost first, read our{' '}
          <a href="/blog/what-is-an-ai-agent-cost-2026" className="font-semibold text-[#B23E13] underline">
            AI agent cost guide
          </a>
          .
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://calendly.com/bhavesh-factoryjet/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-[#B23E13] px-5 py-3 font-semibold text-white hover:bg-[#8F3210]"
          >
            Book a 30-minute call
          </a>
          <a
            href="/services/ai-automation"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-900 hover:bg-slate-50"
          >
            See AI automation services
          </a>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4">Sources</h2>
      <ul className="list-disc pl-6 space-y-2 text-sm text-gray-700">
        <li>
          <a
            href="https://www.census.gov/library/stories/2026/05/ai-use-businesses.html"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            US Census Bureau, AI Use at U.S. Businesses (May 2026)
          </a>
        </li>
        <li>
          <a
            href="https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/understanding-ai-use-by-small-businesses"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            JPMorgan Chase Institute, Understanding the Use of AI Among Small Businesses (April 2026)
          </a>
        </li>
        <li>
          <a
            href="https://www.federalreserve.gov/econres/notes/feds-notes/monitoring-ai-adoption-in-the-u-s-economy-20260403.html"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            Federal Reserve, Monitoring AI Adoption in the US Economy (April 2026)
          </a>
        </li>
        <li>
          <a
            href="https://advocacy.sba.gov/wp-content/uploads/2025/09/Research-Spotlight-AI-in-Business-Small-Firms-Closing-In_-092425.pdf"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            SBA Office of Advocacy, AI in Business: Small Firms Closing In (September 2025)
          </a>
        </li>
        <li>
          <a
            href="https://investor.thryv.com/news/news-details/2025/AI-Adoption-Among-Small-Businesses-Surges-41-in-2025-According-to-New-Survey-from-Thryv/"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            Thryv, AI Adoption Among Small Businesses Surges 41% in 2025 (July 2025)
          </a>
        </li>
        <li>
          <a
            href="https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/12/ai-adoption-by-small-and-medium-sized-enterprises_9c48eae6/426399c1-en.pdf"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            OECD, AI Adoption by Small and Medium-Sized Enterprises (December 2025), further reading
          </a>
        </li>
        <li>
          <a
            href="https://www.uschamber.com/assets/documents/Empowering-Small-Business-Report-2025.pdf"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            U.S. Chamber of Commerce, Empowering Small Business: The Impact of Technology on U.S. Small Business (2025)
          </a>
        </li>
        <li>
          <a
            href="https://www.uschamber.com/technology/2026-empowering-small-business-report"
            className={LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            U.S. Chamber of Commerce, 2026 Empowering Small Business Report
          </a>
        </li>
      </ul>
    </>
  ),
};
