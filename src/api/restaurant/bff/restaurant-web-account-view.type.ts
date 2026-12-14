import type { Nullable } from '../../../type/nil.type.js';
import type { RestaurantCustomer } from '../restaurant-customer.type.js';
import type { RestaurantDinerOrderPage } from '../restaurant-diner-order.type.js';
import type { MyRestaurantReservation } from '../restaurant-reservation.type.js';

/**
 * The account page of a restaurant's website, in one answer (`GET /views/account` on `restaurant-web-bff`).
 *
 * The page read the diner's details, their orders and their bookings: three calls to `restaurant-api` with the diner's
 * own token. All three come from that one service and the page draws none of them without the others, so a failure
 * of any part fails the view, and a refusal (`licence-inactive` among them) comes back as `restaurant-api` gave it.
 */
export interface RestaurantWebAccountView {
    /** `null` until the diner has given the restaurant their details, which is a normal state and not an error. */
    customer: Nullable<RestaurantCustomer>;
    /** The newest 30, as `restaurant-api` lists them; empty, and never asked for, while `customer` is `null`. */
    orders: RestaurantDinerOrderPage;
    /** As `restaurant-api` lists them; empty, and never asked for, while `customer` is `null`. */
    reservations: MyRestaurantReservation[];
}
