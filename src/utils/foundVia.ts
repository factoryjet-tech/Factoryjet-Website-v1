/**
 * "How did you find us?" (approved 9 Dec 2026). One optional question on the
 * lead forms, so a lead that arrives with no referrer still says which channel
 * sent it: 21 of 34 form leads in November 2026 had a "Direct or unknown" source.
 *
 * The answer is one of these fixed strings, never free text, so it is safe to
 * push to GA4. The list must match FOUND_VIA_OPTIONS in
 * functions/api/notify-lead.js, which drops any other value
 * (tests/lead-found-via.test.mjs checks the two lists match).
 * No imports on purpose: the test loads this file in Node.
 */
export const FOUND_VIA_LABEL = 'How did you find us? (optional)';

export const FOUND_VIA_OPTIONS = [
  'ChatGPT',
  'Claude',
  'Perplexity',
  'Gemini or Google AI',
  'Google search',
  'LinkedIn',
  'YouTube',
  'Reddit',
  'Referral or word of mouth',
  'Email from FactoryJet',
  'Other',
] as const;

export type FoundVia = (typeof FOUND_VIA_OPTIONS)[number];

/** The value to send, or '' when it is empty or not one of the options. */
export function cleanFoundVia(value: unknown): FoundVia | '' {
  return (FOUND_VIA_OPTIONS as readonly unknown[]).includes(value) ? (value as FoundVia) : '';
}

/** `{ foundVia }` when a listed option was picked, else `{}`, so a form that
 *  does not ask (or a visitor who skips it) posts the same payload as before. */
export function foundViaPayload(value: unknown): { foundVia?: FoundVia } {
  const v = cleanFoundVia(value);
  return v ? { foundVia: v } : {};
}
