import type { Paginated } from '../../../type/paginated.type.js';
import type { RestaurantDailyTakings, RestaurantSalesReport } from '../restaurant-bill.type.js';
import type { RestaurantFloor } from '../restaurant-floor.type.js';
import type { RestaurantBranchItem } from '../restaurant-menu.type.js';
import type { RestaurantOrder } from '../restaurant-order.type.js';

import type { RestaurantTenantAdminViewPart } from './restaurant-tenant-admin-view-part.type.js';

/**
 * The restaurant panel's overview for one branch (restaurant-tenant-admin-web), in one answer from
 * `restaurant-tenant-admin-bff`, where it used to be five reads: the floor, the orders in progress, today's takings, a
 * week of sales and the branch's dishes.
 *
 * The floor and the orders are the screen and fail it whole. The takings, the sales and the dishes are parts, so a
 * waiter (who may not read money) or a slow report still sees the room.
 */
export interface RestaurantTenantAdminOverviewView {
    /** The branch's own business day (`YYYY-MM-DD`), read in the branch's zone, which holds wherever the browser is. */
    today: string;
    /** The live map of the branch's tables, as `GET /branches/:id/floor` answers it. */
    floor: RestaurantFloor;
    /** The orders placed, in the kitchen or ready, newest first, as `restaurant-api` lists them (at most 100). */
    activeOrders: Paginated<RestaurantOrder>;
    /** Today's takings at the branch. */
    takings: RestaurantTenantAdminViewPart<RestaurantDailyTakings>;
    /** The branch's sales for `salesDays` days ending today. */
    sales: RestaurantTenantAdminViewPart<RestaurantSalesReport>;
    /** How many days `sales` covers. */
    salesDays: number;
    /** The branch's dishes with their price and stop-list state (the panel shows those sold out). */
    branchItems: RestaurantTenantAdminViewPart<RestaurantBranchItem[]>;
}
