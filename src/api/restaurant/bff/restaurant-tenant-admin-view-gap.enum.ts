/**
 * Why a part of a restaurant panel screen view is missing, so the panel says the right sentence instead of a blank card.
 */
export enum RestaurantTenantAdminViewGap {
    /** The service behind that part did not answer in time, or answered with a server error. */
    UNAVAILABLE = 'unavailable',
    /** `restaurant-api` refused this person that part (no permission for it, as a waiter reading the takings). */
    NOT_ALLOWED = 'not-allowed',
}
