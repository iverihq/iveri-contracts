import type { Nullable } from '../../../type/nil.type.js';
import type { RestaurantCustomer } from '../restaurant-customer.type.js';
import type { RestaurantDinerOrderPage } from '../restaurant-diner-order.type.js';
import type { MyRestaurantReservation } from '../restaurant-reservation.type.js';

import type { RestaurantAppViewPart } from './restaurant-app-view-part.type.js';

/** How many of the diner's latest orders the account view carries: the ones the home tab's live-order card looks at. */
export const RESTAURANT_APP_RECENT_ORDER_COUNT = 5;

/**
 * The signed-in diner's own state as the app first draws it, in one answer from `restaurant-app-bff`: their details
 * (the account tab, the booking tab and the licence pause read them), their table bookings and their latest orders.
 *
 * - **`customer` is `null` until the diner has given the restaurant their details** (`restaurant-api`'s 404), which is
 *   a normal state.
 * - **The details are the screen**: any other refusal of them (a 401, a lapsed restaurant's 403 `licence-inactive`) is
 *   the whole answer, with `restaurant-api`'s own status, so the app's licence pause still sees the reason.
 * - **`recentOrders` is the first page of `RESTAURANT_APP_RECENT_ORDER_COUNT` orders**, newest first.
 */
export interface RestaurantAppAccountView {
    customer: Nullable<RestaurantCustomer>;
    reservations: RestaurantAppViewPart<MyRestaurantReservation[]>;
    recentOrders: RestaurantAppViewPart<RestaurantDinerOrderPage>;
}
