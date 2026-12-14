/**
 * Why a part of a gym panel screen view is missing, so the panel says the right sentence instead of a blank card.
 */
export enum GymTenantAdminViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** `gym-api` refused this person that part (no permission for it, as the front desk reading the reports). */
    NOT_ALLOWED = 'not-allowed',
}
