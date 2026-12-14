/**
 * Why a part of a delivery company panel screen view is missing, so the panel says the right sentence instead of a blank
 * card.
 */
export enum DeliveryTenantAdminViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this person that part (no permission for it, as somebody without the couriers grant). */
    NOT_ALLOWED = 'not-allowed',
}
