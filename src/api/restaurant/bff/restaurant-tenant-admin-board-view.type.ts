import type { Paginated } from '../../../type/paginated.type.js';
import type { RestaurantOrder } from '../restaurant-order.type.js';

import type { RestaurantTenantAdminViewPart } from './restaurant-tenant-admin-view-part.type.js';

/**
 * The restaurant panel's order board for one branch, in one answer from `restaurant-tenant-admin-bff`, where it used to
 * be two reads: the orders on the board and the ones called off lately.
 *
 * The board is the screen and fails it whole; "just left the board" is a part.
 */
export interface RestaurantTenantAdminBoardView {
    /** The orders in the board's columns, as the panel asks for them, at most 100. */
    orders: Paginated<RestaurantOrder>;
    /** The 20 orders most recently called off; the panel keeps those of the last hour. */
    calledOff: RestaurantTenantAdminViewPart<Paginated<RestaurantOrder>>;
}
