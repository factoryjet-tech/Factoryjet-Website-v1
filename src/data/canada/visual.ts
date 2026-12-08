export function canadaVisual(page: { id: string }) {
  if (/shopify|ecommerce|toronto/.test(page.id)) return {
    src: '/images/ca/proof/european-garden-20261207.webp',
    alt: 'European Garden Shopify storefront, a FactoryJet project captured on 7 December 2026',
    caption: 'Delivered work / European Garden · Shopify + QuickBooks Enterprise',
  };
  if (/wordpress/.test(page.id)) return {
    src: '/images/ca/proof/impulse-branding-20261207.webp',
    alt: 'Impulse Branding Solutions website, captured on 7 December 2026',
    caption: 'Selected work / Impulse Branding Solutions · Website',
  };
  return {
    src: '/images/au/ai-development/ai-development-hero.webp',
    alt: 'Illustrative scene of a team reviewing a business-system workflow; fictional people and setting',
    caption: 'Illustration / Define the task. Check the result. Keep the review.',
  };
}
