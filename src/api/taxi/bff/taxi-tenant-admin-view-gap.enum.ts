/**
 * Why a part of a taxi company panel screen view is missing, so the panel says the right sentence instead of a blank
 * card.
 */
export enum TaxiTenantAdminViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this person that part (no permission for it, as a dispatcher reading the drivers). */
    NOT_ALLOWED = 'not-allowed',
}
