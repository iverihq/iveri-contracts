/**
 * What a sender reports about a delivery that ended. A closed set, so a company reads its problems as counts and routes
 * them; the sender's own words go in the optional note.
 */
export enum DeliveryJobIssueKind {
    /** The parcel, or what was in it, arrived damaged. */
    DAMAGED = 'damaged',
    /** Something that was handed to the courier did not arrive. */
    MISSING_ITEMS = 'missing-items',
    /** Recorded as handed over, but the recipient says they never got it. */
    NOT_RECEIVED = 'not-received',
    /** It took far longer than it should have. */
    LATE = 'late',
    /** How the courier behaved. */
    COURIER_CONDUCT = 'courier-conduct',
    OTHER = 'other',
}
