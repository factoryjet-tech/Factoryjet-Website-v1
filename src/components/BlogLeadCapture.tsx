/**
 * BlogLeadCapture: the lead form shown on blog posts, at the end of the article
 * and (on desktop) in the sticky sidebar beside it.
 *
 * Server component. The form itself is HeroInlineForm, so blog leads go through
 * the same pipeline as every other inline form: submitLead() -> /api/notify-lead
 * (Firestore + email + ERPNext), the conversion is counted on this page, then the
 * step-2 details modal, then /thank-you?...&counted=1.
 *
 * 2026-10-04: the offer now matches the post (see Blog/leadOffer.ts) and carries
 * the service and the post's market, the sidebar holds the form itself instead of
 * a link to /contact, and the old "most sites ship in about 7 days" line is gone
 * (true only for websites of up to five pages).
 *
 * source = `blog_<slug>` at the end of the article (unchanged, so old and new
 * leads compare) and `blog_<slug>_side` in the sidebar.
 *
 * 2026-11-30 (ChatGPT landing fixes 1, 2, 4): optional `id` so the phone jump
 * button can link to the in-article copy; a proof line (confirmed figures plus
 * the Clutch rating from organization.ts) under the button; reply promise is
 * one business day and says what the reply contains.
 */

import HeroInlineForm from '@/components/HeroInlineForm';
import ClutchRatingLink from '@/components/v2/ClutchRatingLink';
import type { BlogLeadOffer } from '@/lib/legacy-pages/Blog/leadOffer';

export interface BlogLeadCaptureProps {
  /** Post slug, used to attribute the lead. */
  slug: string;
  offer: BlogLeadOffer;
  placement?: 'article' | 'sidebar';
  /** Anchor target, e.g. for the phone "jump to form" button. */
  id?: string;
  /** Extra class on the section, e.g. to show a copy only on phones. */
  className?: string;
}

const TRUST = 'Bhavesh, our founder, reads every request and replies within one business day with next steps and, after a short call, a fixed price in writing.';

export default function BlogLeadCapture({ slug, offer, placement = 'article', id, className }: BlogLeadCaptureProps) {
  const side = placement === 'sidebar';
  // A styled <p>, not a heading: the lead card was the first H2 on every post,
  // ahead of the real content (31 Oct QA, finding A1/A3).
  const Heading = 'p';
  return (
    <section
      id={id}
      className={[side ? 'blog-lead blog-lead-side' : 'blog-lead', className].filter(Boolean).join(' ')}
      aria-label={offer.heading}
    >
      <p className="blog-lead-eyebrow">{offer.eyebrow}</p>
      <Heading className="blog-lead-heading">{offer.heading}</Heading>
      <p className="blog-lead-body">{offer.body}</p>
      <HeroInlineForm
        region={offer.region}
        source={side ? `blog_${slug}_side` : `blog_${slug}`}
        service={offer.service}
        submitLabel={offer.button}
        trustText={TRUST}
      />
      <p className="blog-lead-proof">
        500+ businesses served · 97% on-time delivery
        <ClutchRatingLink />
      </p>
    </section>
  );
}
