/**
 * Why a part of an HR screen view is missing, so a client says the right sentence instead of a blank card.
 *
 * Shared by every HR backend-for-frontend: the website's and the phone app's views mark a missing part the same way.
 */
export enum HrViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this person that part (no permission for it). */
    NOT_ALLOWED = 'not-allowed',
    /** This deployment has no such service (Baasi or the inbox switched off). */
    NOT_CONFIGURED = 'not-configured',
}
