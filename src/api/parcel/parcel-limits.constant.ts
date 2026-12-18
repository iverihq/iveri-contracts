/** The currency every report and the customs helper count in: Georgia's lari. */
export const PARCEL_HOME_CURRENCY = 'GEL';

/** The limits `parcel-api` enforces, so a client can say them before a request is refused. */
export const PARCEL_LIMITS = Object.freeze({
    /** The largest version-1 import file accepted, in bytes. */
    importFileBytes: 20 * 1024 * 1024,
    /** The largest zip upload (the file with its photos, invoices and attachments) by default, in bytes. */
    importArchiveBytes: 200 * 1024 * 1024,
    /** The largest invoice, screenshot or photo accepted, in bytes. */
    attachmentBytes: 10 * 1024 * 1024,
    /** Days after a shop says "delivered to the warehouse" before an order with no parcel is "not yet arrived". */
    notYetArrivedDays: 5,
    /** The share of a budget at which the household is told, in percent. */
    budgetNoticePercents: Object.freeze([80, 100]),
    /** The share of a customs limit at which a person's open flight is flagged, in percent. */
    customsNoticePercent: 80,
    /** The shortest tracking that may match another by containment, as the import rules say. */
    trackingContainmentMinLength: 10,
    /**
     * Paid and declared values differ when they are further apart than the larger of these: a fixed amount in tetri and
     * a share of the paid value in basis points (Roma, 2026-12-18: 2 ₾ or 3%).
     */
    declaredToleranceLariMinor: 200,
    declaredToleranceBasisPoints: 300,
    /** The most candidates a hand-link search answers. */
    linkCandidatesMax: 50,
});
