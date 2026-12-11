import React from 'react';
import Link from 'next/link';
import { BlogPost, FAQItem } from '../data.types';
import { blogDateISO } from '../dates';
import type { RelatedService } from '../relatedLinks';
import { ReadingProgress } from './ReadingProgress';
import { StickyCallToAction } from './StickyCallToAction';
import { ShareButton } from './ShareButton';
import { BlogHeroImage } from './BlogHeroImage';
import BlogLeadCapture from '@/components/BlogLeadCapture';
import { blogLeadOffer } from '../leadOffer';
import { BlogMidPageCTA, scanPostContent, withMidPageCTA } from './BlogMidPageCTA';
import './BlogPostPage.css';
import './VisualQA.css';
import './IndiaAgencyGuide.css';
import { getAuthorByName } from '@/data/authors';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Twitter,
  Linkedin,
  Lightbulb,
  ChevronDown,
  ArrowUpRight,
  Award,
} from 'lucide-react';

interface BlogPostPageProps {
  post: BlogPost;
  /** Sibling posts to link to. Computed in the route so this stays presentational. */
  relatedPosts?: BlogPost[];
  /** Money pages this topic should feed. Computed in the route. */
  relatedServices?: RelatedService[];
}

/** Native table scrolling keeps each source table unchanged and keyboard reachable. */
function keyboardReadableTables(content: React.ReactNode): React.ReactNode {
  return React.Children.map(content, (child) => {
    if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return child;
    const children = child.props.children === undefined ? undefined : keyboardReadableTables(child.props.children);
    if (child.type === 'table') {
      return React.cloneElement(child as React.ReactElement<React.HTMLAttributes<HTMLTableElement>>, { tabIndex: 0 }, children);
    }
    return children === undefined ? child : React.cloneElement(child, undefined, children);
  });
}

const KeyTakeaways = ({ items }: { items: string[] }) => (
  <div className="bg-[#FFF3EE]/50 border-l-4 border-[#F05A28] p-4 md:p-6 my-6 md:my-8 rounded-r-xl">
    <div className="flex items-center gap-2 mb-3 md:mb-4">
      <Lightbulb className="w-4 h-4 md:w-5 md:h-5 text-[#F05A28] fill-current" />
      <h2 className="font-display font-bold text-base md:text-lg text-gray-900">Key Takeaways</h2>
    </div>
    <ul className="space-y-2 md:space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2 md:gap-3 text-gray-700 text-sm md:text-base">
          <span className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#FFF3EE] text-[#F05A28] text-xs font-bold flex items-center justify-center mt-0.5">
            {idx + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const FAQAccordion = ({ faqs }: { faqs: FAQItem[] }) => (
  <div className="mt-12 md:mt-16 bg-slate-50 rounded-xl md:rounded-2xl p-5 md:p-8 border border-gray-100" id="faqs">
    <h2 className="font-display font-bold text-xl md:text-2xl mb-4 md:mb-6 text-gray-900">Frequently Asked Questions</h2>
    <div className="space-y-3 md:space-y-4">
      {faqs.map((faq, idx) => (
        <details key={idx} className="bg-white rounded-lg md:rounded-xl border border-gray-200 overflow-hidden group" open={idx === 0}>
          <summary className="w-full flex items-center justify-between p-4 md:p-5 text-left cursor-pointer hover:bg-gray-50 transition-colors list-none">
            <span className="font-semibold text-sm md:text-base text-gray-900 group-open:text-[#B23E13]">
              {faq.q}
            </span>
            <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-open:text-[#B23E13] group-open:rotate-180 transition-transform flex-shrink-0 ml-2" />
          </summary>
          <div className="p-4 md:p-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-100/50 text-sm md:text-base">
            {faq.a}
          </div>
        </details>
      ))}
    </div>
  </div>
);

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  post,
  relatedPosts = [],
  relatedServices = [],
}) => {
  // One offer per post, matched to its topic and market (see ../leadOffer.ts).
  const leadOffer = blogLeadOffer(post);
  // A post with its own `cta` always gets that topic CTA. Otherwise, a post that already renders
  // its own CTA between 20% and 80% of the text keeps it alone.
  const content = post.cta
    ? withMidPageCTA(post.content, <BlogMidPageCTA offer={leadOffer} topic={post.cta} />)
    : scanPostContent(post.content).hasOwnMidCta
      ? post.content
      : withMidPageCTA(post.content, <BlogMidPageCTA offer={leadOffer} />);
  const phoneLead = (
    <BlogLeadCapture slug={post.slug} offer={leadOffer} id="blog-lead-form" className="blog-lead-phone" />
  );
  return (
    <div className={`blog-post min-h-screen bg-[#FAFAF7] relative${post.slug === 'best-ai-seo-agencies-india' ? ' blog-india-guide' : ''}`}>
      <ReadingProgress />
      <StickyCallToAction />

      {/* Navigation */}
      {/* <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between">
          <Link
            href="/blog"
            className="flex items-center text-gray-600 hover:text-[#F05A28] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 mr-1.5 md:mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium text-sm md:text-base">Back to Articles</span>
          </Link>

          <div className="hidden sm:flex items-center gap-3 md:gap-4">
             <span className="text-xs md:text-sm text-gray-500">Share:</span>
             <div className="flex gap-1 md:gap-2">
               <button className="p-1.5 md:p-2 text-gray-400 hover:text-[#F05A28] hover:bg-[#FFF3EE] rounded-full transition-all">
                 <Twitter className="w-3.5 h-3.5 md:w-4 md:h-4" />
               </button>
               <button className="p-1.5 md:p-2 text-gray-400 hover:text-[#F05A28] hover:bg-[#FFF3EE] rounded-full transition-all">
                 <Linkedin className="w-3.5 h-3.5 md:w-4 md:h-4" />
               </button>
             </div>
          </div>
        </div>
      </nav> */}

      {/* Hero Header */}
      <header className="bg-white border-b border-gray-100 pt-8 pb-10 md:pt-16 md:pb-20">
        <div className="blog-hero-grid max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <div className="blog-hero-meta flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-4 md:mb-6">
            <span className="px-2.5 md:px-3 py-0.5 md:py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-[#FFF3EE] text-[#B23E13]">
              {post.category}
            </span>
            <span className="flex items-center text-xs md:text-sm text-gray-500">
              <Clock className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-1.5" />
              {post.readTime}
            </span>
            <span className="flex items-center text-xs md:text-sm text-gray-500">
              <Calendar className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-1.5" />
              <time dateTime={blogDateISO(post.date)}>Published {post.date}</time>
            </span>
            {post.dateModified && blogDateISO(post.dateModified) !== blogDateISO(post.date) && (
              <time className="text-xs md:text-sm text-gray-500" dateTime={blogDateISO(post.dateModified)}>
                Updated {post.dateModified}
              </time>
            )}
          </div>

          <h1
            data-long-title={post.title.length > 90 || undefined}
            data-very-long-title={post.title.length > 120 || undefined}
            className="font-fj-display font-extrabold tracking-[-0.03em] text-[32px] md:text-[42px] lg:text-[50px] xl:text-[56px] text-slate-900 leading-[1.08] [text-wrap:balance] mb-6 md:mb-8"
          >
            {post.title}
          </h1>

          {post.quickAnswer && (
            <p data-speakable className="blog-quick-answer font-fj-body text-[17px] md:text-[19px] leading-[1.55] text-slate-700 mb-6 md:mb-8">
              {post.quickAnswer}
            </p>
          )}

          {/* Phones only (VisualQA.css): one small button that jumps to the full form,
              which now sits after the short answer instead of filling the first screen.
              ChatGPT landing fix 1, 30 Nov 2026. */}
          <a href="#blog-lead-form" className="blog-hero-jump">
            {leadOffer.button}
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M5 2v6M2 5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          {(() => {
            const authorProfile = getAuthorByName(post.author);
            return (
              <Link
                prefetch={false}
                href={authorProfile ? `/author/${authorProfile.slug}` : '/blog'}
                className="blog-hero-author inline-flex items-center justify-center gap-3 md:gap-4 group/author"
              >
                <div className="relative">
                  <img
                    src={authorProfile?.avatar || authorProfile?.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=F05A28&color=fff`}
                    alt={`${post.author} - Author`}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white shadow-sm"
                  />
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 md:w-3 md:h-3 bg-green-500 border-2 border-white rounded-full" aria-hidden="true"></div>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 text-sm md:text-lg leading-tight group-hover/author:text-[#F05A28] transition-colors">{post.author}</p>
                  <p className="text-xs md:text-sm text-gray-500">{authorProfile?.jobTitle || 'Senior Tech Journalist'}</p>
                </div>
              </Link>
            );
          })()}
          {/* Tablet and desktop keep the form in the hero; hidden on phones in VisualQA.css.
              id: in-post links use #blog-lead-form-top on tablet and desktop, because the
              #blog-lead-form copy below is display:none from 768px up. */}
          <div className="blog-hero-lead" id="blog-lead-form-top" style={{ scrollMarginTop: 96 }}>
            <BlogLeadCapture slug={post.slug} offer={leadOffer} />
          </div>
        </div>
      </header>

      {/* Main Image */}
      <div data-hero-top={["how-long-to-implement-an-ai-agent-2026", "ai-agent-shopify-plus-returns-refunds-2026", "best-magento-to-shopify-plus-migration-agencies-2026", "best-ai-agent-companies-healthcare-practices-2026", "best-headless-commerce-agencies-nextjs-2026", "best-tiktok-shop-agencies-us-2026", "ai-mvp-development-cost-2026", "ai-agency-vs-in-house-vs-freelancer-2026", "questions-to-ask-ai-development-company-2026", "ai-agent-development-contract-checklist-2026", "why-ai-agent-projects-fail-2026", "copilot-studio-vs-custom-ai-agents-2026", "enterprise-ai-agent-cost-2026", "agentic-ai-in-manufacturing-use-cases-2026", "ai-agents-for-procurement-supply-chain-2026", "ai-agents-for-finance-accounting-teams-2026", "ai-readiness-assessment-checklist-mid-sized-companies-2026", "ai-agents-for-customer-service-mid-sized-companies-2026", "custom-mcp-server-erp-crm-mid-sized-companies-2026", "enterprise-ai-agents-mid-sized-companies-buy-or-build-2026", "agentforce-pricing-vs-custom-ai-agent-2026", "ai-agent-security-risks-controls-2026", "ai-agent-governance-policy-mid-sized-companies-2026", "agentic-ai-architecture-mid-sized-companies-2026", "ai-proof-of-concept-to-production-2026", "best-bigcommerce-agencies-2026", "best-shopify-plus-agencies-usa-2026", "best-ai-agent-development-companies-for-manufacturers-2026", "best-ai-automation-agencies-usa-2026", "ai-chatbot-cost-2026", "shopify-plus-migration-cost-2026", "intercom-fin-vs-zendesk-ai-vs-custom-ai-agent-2026", "ai-consultant-cost-2026", "ai-voice-agents-vs-human-answering-services-cost-comparison-2026", "best-ai-automation-agencies-uk-2026", "best-shopify-plus-agencies-uk-2026", "best-shopify-agencies-uk-2026", "best-ai-development-companies-uk-2026", "best-ai-agent-development-companies-uk-2026", "best-ai-consultancies-uk-2026", "best-ai-consultancies-australia-2026", "hire-ai-developers-australia-cost-2026"].includes(post.slug) || undefined} className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 md:-mt-12 mb-10 md:mb-16 relative z-10">
        <div
          className="rounded-xl md:rounded-2xl overflow-hidden shadow-2xl ring-1 ring-gray-900/5 aspect-[16/9] md:aspect-[21/9] bg-gray-100"
        >
          <BlogHeroImage
            src={post.imageUrl}
            alt={post.imageAlt || post.title}
            fit={post.imageFit}
          />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        {/* REDESIGNED LAYOUT: 8 cols content + 4 cols sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-16">

          {/* Main Content Area (Wider) */}
          <article className="lg:col-span-8">
            <div className="bg-white rounded-xl md:rounded-2xl p-5 md:p-8 lg:p-12 shadow-sm border border-gray-100">

              {/* Introduction/Excerpt */}
              {!post.hideExcerptOnPage && (
                <p className="text-base md:text-xl lg:text-2xl text-gray-600 leading-relaxed mb-8 md:mb-10 font-fj-body border-l-4 border-jetOrange pl-4 md:pl-6 py-2 bg-gray-50/50 rounded-r-lg">
                  "{post.excerpt}"
                </p>
              )}

              {/* AEO: Key Takeaways Module */}
              {post.keyTakeaways && (
                <div id="takeaways">
                  <KeyTakeaways items={post.keyTakeaways} />
                </div>
              )}

              {/* Phone copy of the hero form, right after the short answer (same
                  `blog_<slug>` source; shown only below 768px in VisualQA.css). */}
              {post.keyTakeaways && phoneLead}

              {/* Main Content Body */}
              <div id="content" className="blog-prose prose prose-slate prose-sm md:prose-base lg:prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-gray-900 prose-a:text-[#F05A28] prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl prose-img:shadow-lg prose-p:leading-relaxed prose-li:text-gray-700">
                {keyboardReadableTables(content)}
              </div>

              {/* Posts without Key Takeaways get the phone form at the end of the text. */}
              {!post.keyTakeaways && phoneLead}


              {/* AEO: FAQ Module */}
              {post.faqs && <FAQAccordion faqs={post.faqs} />}

              {/* Author Attribution Box (E-E-A-T) */}
              {(() => {
                const authorProfile = getAuthorByName(post.author);
                if (!authorProfile) return null;
                return (
                  <div className="mt-12 md:mt-16 bg-gradient-to-br from-[#FAFAF7] to-[#FFF3EE]/30 rounded-xl md:rounded-2xl p-5 md:p-8 border border-gray-100" id="author">
                    <div className="flex items-start gap-4 md:gap-5">
                      <Link prefetch={false} href={`/author/${authorProfile.slug}`} className="flex-shrink-0">
                        <img
                          src={authorProfile.avatar || authorProfile.image}
                          alt={`${authorProfile.name} - ${authorProfile.jobTitle}`}
                          width={80}
                          height={80}
                          className="w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl ring-2 ring-white shadow-lg"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Written by</span>
                        </div>
                        <Link prefetch={false} href={`/author/${authorProfile.slug}`} className="group/name">
                          <h3 className="font-display font-bold text-lg md:text-xl text-gray-900 group-hover/name:text-[#F05A28] transition-colors">
                            {authorProfile.name}
                          </h3>
                        </Link>
                        <p className="text-[#F05A28] text-xs md:text-sm font-semibold mb-2">
                          {authorProfile.jobTitle}
                        </p>
                        <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-3">
                          {authorProfile.shortBio}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            prefetch={false}
                            href={`/author/${authorProfile.slug}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#B23E13] text-white text-xs font-semibold hover:bg-[#9A3510] transition-colors"
                          >
                            View Profile <ArrowUpRight className="w-3 h-3" />
                          </Link>
                          {authorProfile.linkedin && (
                            <a
                              href={authorProfile.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0077B5]/10 text-[#0077B5] text-xs font-semibold hover:bg-[#0077B5] hover:text-white transition-colors"
                            >
                              <Linkedin className="w-3 h-3" /> LinkedIn
                            </a>
                          )}
                          <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-orange-50 text-[#B23E13] text-xs font-semibold border border-orange-100">
                            <Award className="w-3 h-3" /> {authorProfile.yearsExperience} yrs exp.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Internal linking: sibling posts + the money pages this topic feeds.
                  Added 2026-07-26 after a link audit found 72 of 102 posts had zero
                  inbound in-content links and the template emitted none outbound. */}
              {relatedServices.length > 0 && (
                <section className="mt-12 md:mt-16" id="related-services" aria-labelledby="related-services-heading">
                  <h2
                    id="related-services-heading"
                    className="font-display font-bold text-xl md:text-2xl text-gray-900 mb-4 md:mb-5"
                  >
                    How we help with this
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {relatedServices.map((svc) => (
                      <Link
                        key={svc.href}
                        href={svc.href}
                        className="group/svc block rounded-xl md:rounded-2xl border border-gray-200 bg-white p-4 md:p-5 hover:border-[#F05A28]/40 hover:shadow-md transition-all"
                      >
                        <span className="flex items-center gap-1.5 font-display font-bold text-base md:text-lg text-gray-900 group-hover/svc:text-[#B23E13] transition-colors">
                          {svc.label}
                          <ArrowUpRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                        </span>
                        <span className="mt-1.5 block text-gray-700 text-xs md:text-sm leading-relaxed">
                          {svc.blurb}
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {relatedPosts.length > 0 && (
                <section className="mt-10 md:mt-14" id="related-reading" aria-labelledby="related-reading-heading">
                  <h2
                    id="related-reading-heading"
                    className="font-display font-bold text-xl md:text-2xl text-gray-900 mb-4 md:mb-5"
                  >
                    Related reading
                  </h2>
                  <ul className="space-y-3">
                    {relatedPosts.map((rp) => (
                      <li key={rp.slug}>
                        <Link
                          href={`/blog/${rp.slug}`}
                          className="group/rp flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:border-[#F05A28]/40 hover:shadow-md transition-all"
                        >
                          <img
                            src={rp.imageUrl}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            width={72}
                            height={72}
                            className="hidden sm:block w-[72px] h-[72px] rounded-lg object-cover flex-shrink-0"
                          />
                          <span className="min-w-0">
                            <span className="block font-display font-bold text-sm md:text-base text-gray-900 group-hover/rp:text-[#B23E13] transition-colors">
                              {rp.title}
                            </span>
                            <span className="mt-1 block text-gray-700 text-xs md:text-sm leading-relaxed line-clamp-2">
                              {rp.excerpt}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

            </div>
          </article>

          {/* Right Sidebar: Consolidated (CTA + ToC) */}
          <aside className="lg:col-span-4 space-y-6 md:space-y-8">
            <div className="lg:sticky lg:top-24 space-y-6 md:space-y-8">
              
              {/* Lead form beside the article for the whole read (desktop only;
                  hidden below lg in BlogPostPage.css because the same form
                  already sits at the end of the article). */}
              <BlogLeadCapture slug={post.slug} offer={leadOffer} placement="sidebar" />

            </div>
          </aside>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-4 md:gap-6">
                <ShareButton title={post.title} slug={post.slug} />
                <div className="h-6 md:h-8 w-px bg-gray-200" aria-hidden="true"></div>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://factoryjet.com/blog/${post.slug}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Twitter"
                  className="p-2 md:p-3 bg-gray-50 rounded-full hover:bg-[#FFF3EE] hover:text-[#F05A28] transition-colors cursor-pointer"
                >
                  <Twitter className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://factoryjet.com/blog/${post.slug}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="p-2 md:p-3 bg-gray-50 rounded-full hover:bg-[#FFF3EE] hover:text-[#F05A28] transition-colors cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
                </a>
            </div>
            {/* The copyright line that sat here duplicated SiteFooter's (31 Oct QA). */}
        </div>
      </footer>
    </div>
  );
};