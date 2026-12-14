/**
 * Why a part of a delivery-backoffice-web screen is missing, so the page says the right sentence instead of a blank.
 *
 * Only a part the screen can be drawn without carries one: a company's name and status (identity), its Delivery
 * licence (billing) and its couriers (Mobility), none of which `delivery-api` gives.
 */
export enum DeliveryBackofficeViewGap {
    /** The service behind that part did not answer in time, answered with a server error, or does not know the company. */
    UNAVAILABLE = 'unavailable',
    /** The service refused this operator that part (no permission for it). */
    NOT_ALLOWED = 'not-allowed',
}
