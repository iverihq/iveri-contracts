/**
 * Why a part of a clinic panel screen view is missing, so the panel says the right sentence instead of a blank card.
 */
export enum ClinicTenantAdminViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** `clinic-api` refused this person that part (no permission for it, as a specialist reading the takings). */
    NOT_ALLOWED = 'not-allowed',
}
