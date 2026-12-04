/**
 * Why an `expired` ride ended without a trip. The status alone cannot say, and the three have nothing in common:
 * the passenger's choice, the company's drivers, or the service's own dispatch.
 */
export enum TaxiExpiryKind {
    /** The passenger never accepted the fare before it ran out. */
    QUOTE_NOT_ACCEPTED = 'quote-not-accepted',
    /** The search ran and no driver took the ride: too few drivers on shift near the pickup. */
    NO_DRIVER_FOUND = 'no-driver-found',
    /** The search could not be started at all, so no driver was ever asked. */
    DISPATCH_FAILED = 'dispatch-failed',
}
