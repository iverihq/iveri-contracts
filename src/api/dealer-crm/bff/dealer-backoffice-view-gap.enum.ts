/**
 * Why a part of a dealer-crm-backoffice-web screen is missing, so the page says the right sentence instead of a blank.
 *
 * Only a part the screen can be drawn without carries one: who a company is (identity), its licence (billing) and the
 * totals over the list.
 */
export enum DealerBackofficeViewGap {
    /** The service behind that part did not answer in time, answered with a server error, or does not know the company. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this operator that part (no permission for it). */
    NOT_ALLOWED = 'not-allowed',
}
