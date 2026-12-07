/**
 * ClutchRatingLink: "Rated 5.0 on Clutch" linked to the Clutch profile.
 *
 * Bhavesh, 29 Nov 2026: wherever the site states our own figures (500+
 * businesses, 97% on time, 4.9 average), show Clutch's own rating beside them
 * so a third party backs the claim. Values live once in src/data/organization.ts.
 *
 * Static, no client code, so it can sit inside server or client components.
 * Pass `prefix` to control the joining text (default " · ").
 */
import { CLUTCH_PROFILE_URL, CLUTCH_RATING, CLUTCH_RATING_LABEL, CLUTCH_RATING_INLINE } from '@/data/organization';

export default function ClutchRatingLink({
  className = 'underline underline-offset-2',
  prefix = ' · ',
  inline = false,
  showReviewCount = true,
}: {
  className?: string;
  prefix?: string;
  /** true: lowercase mid-sentence wording, e.g. inside brackets in prose. */
  inline?: boolean;
  /** Canada omits the count while retaining the verified rating. */
  showReviewCount?: boolean;
}) {
  return (
    <>
      {prefix}
      <a href={CLUTCH_PROFILE_URL} target="_blank" rel="noopener" className={className}>
        {showReviewCount ? (inline ? CLUTCH_RATING_INLINE : CLUTCH_RATING_LABEL) : `${inline ? 'rated' : 'Rated'} ${CLUTCH_RATING} on Clutch`}
      </a>
    </>
  );
}
