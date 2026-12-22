/** The languages a dealer's site is read in. */
export const DEALER_LOCALES = Object.freeze(['ka', 'ru', 'en'] as const);

export type DealerLocale = (typeof DEALER_LOCALES)[number];

/**
 * A dealer's own words, in whichever languages somebody wrote them. A language nobody wrote is absent, and a page shows
 * another one rather than nothing.
 */
export type DealerLocalizedText = Partial<Record<DealerLocale, string>>;
