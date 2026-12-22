/**
 * Why a part of a finance-crm-backoffice-web screen is missing, so the page says the right sentence instead of a blank.
 *
 * Only a part the screen can be drawn without carries one: a company's name and status (identity) and its accounting CRM
 * licence (billing), which `finance-crm-api` does not give.
 */
export enum FinanceCrmBackofficeViewGap {
    /** The service behind that part did not answer in time, answered with a server error, or does not know the company. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this operator that part (no permission for it). */
    NOT_ALLOWED = 'not-allowed',
}
