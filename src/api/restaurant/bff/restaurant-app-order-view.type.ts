import type { RestaurantDinerOrder } from '../restaurant-diner-order.type.js';

/**
 * One order as a signed-in diner's order screen shows it, in one answer from `restaurant-app-bff`, read again on every
 * poll.
 *
 * - **`isMine` says whose copy this is.** The diner's own copy names the order's conversation with the restaurant
 *   (`chatConversationId`) and its delivery state; an order that is not theirs (a guest's order followed on this phone)
 *   is read from its public tracking link instead, whose `chatConversationId` is always null.
 * - An order neither copy knows is `restaurant-api`'s own 404, the whole answer.
 */
export interface RestaurantAppOrderView {
    order: RestaurantDinerOrder;
    isMine: boolean;
}
