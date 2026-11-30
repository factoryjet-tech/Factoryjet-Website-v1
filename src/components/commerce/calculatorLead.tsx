'use client';

/**
 * calculatorLead: the submit step shared by the six calculator lead forms
 * (MarketplaceFee, ReplatformingScope, EcommerceRoi, B2bWholesale,
 * EcommerceSpeed, AiAgentRoi).
 *
 * Fix 9 (30 Nov 2026): every calculator used to show its success panel even
 * when the submit failed (`catch { setIsSubmitted(true) }`), and none fired the
 * lead conversion. This reuses the same pieces HeroInlineForm uses:
 * submitLead (throws unless /api/notify-lead confirmed capture), the
 * form_submit / form_success / form_error GTM events, and fireLeadConversion
 * (GA4 generate_lead plus the Google Ads conversion, deduped per lead id).
 * The visitor stays on the calculator, so the conversion fires here once the
 * save is confirmed, never on failure.
 */

import React from 'react';
import { submitLead, type LeadInput } from '@/utils/submitLead';
import { fireLeadConversion } from '@/utils/leadConversion';
import { trackFormSubmit, trackFormSuccess, trackFormError } from '@/utils/gtm';

/** Returns true only when the lead was saved. Never throws. */
export async function submitCalculatorLead(input: LeadInput): Promise<boolean> {
  const region = input.region || 'us';
  trackFormSubmit(input.source, { service: input.service || '' });
  try {
    const { docId } = await submitLead({ ...input, region });
    trackFormSuccess(input.source);
    fireLeadConversion({ lid: docId, region, source: input.source });
    return true;
  } catch (err) {
    console.error('Calculator lead submit failed:', err);
    trackFormError(input.source, 'submit_failed');
    return false;
  }
}

/** Shown under the calculator form when the submit did not go through. */
export function CalculatorSubmitError({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <p role="alert" className={className} style={style}>
      We could not send your details. Please press the button again, or email{' '}
      <a href="mailto:connect@factoryjet.com" style={{ textDecoration: 'underline', fontWeight: 600 }}>
        connect@factoryjet.com
      </a>
      .
    </p>
  );
}
