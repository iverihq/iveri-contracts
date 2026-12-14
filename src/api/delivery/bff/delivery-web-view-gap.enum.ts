/**
 * Why a part of a delivery-web screen view is missing, so the page draws the rest and says the right thing in the gap
 * instead of blanking.
 */
export enum DeliveryWebViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this reader that part (an offer that is no longer theirs, a dispatch already gone). */
    NOT_ALLOWED = 'not-allowed',
}
