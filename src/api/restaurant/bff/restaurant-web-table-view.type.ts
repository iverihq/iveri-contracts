import type { PublicRestaurantMenu, PublicRestaurantTable } from '../restaurant-public.type.js';

/**
 * What a printed table code opens on a restaurant's website, in one answer (`GET /views/table/:tableToken` on
 * `restaurant-web-bff`), read with no account.
 *
 * The table page read the table and then, only once it knew the branch, that branch's dine-in menu: two calls one
 * after the other. Both are `restaurant-api`'s public answers for the same code, so a failure of either fails the view
 * (an unknown code is `restaurant-api`'s own 404). The table's bill is not part of it: the page reads it on its own
 * cadence while the diner orders.
 */
export interface RestaurantWebTableView {
    table: PublicRestaurantTable;
    /** The dine-in menu of `table.branch`. */
    menu: PublicRestaurantMenu;
}
