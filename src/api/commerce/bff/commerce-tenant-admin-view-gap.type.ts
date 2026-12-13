/**
 * Why a part of a commerce panel screen view is missing, so the panel says the right sentence instead of a blank card.
 *
 * - `unavailable`: the service behind that part did not answer in time, or answered with a server error.
 * - `not-allowed`: the service refused this person that part (no permission for it).
 */
export type CommerceTenantAdminViewGap = 'unavailable' | 'not-allowed';
