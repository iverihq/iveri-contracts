import type { UUID } from '../../type/index.js';

/**
 * The dishes a signed-in diner keeps with their account (`GET /me/favourite-dishes`), in the order they were kept.
 *
 * Only the diner reads it: no staff route answers whose favourite a dish is. A dish taken off the menu is left out, and
 * is there again if it comes back. `DELETE /me/favourite-dishes/:itemId` lets one go, `DELETE /me/favourite-dishes` all.
 */
export interface MyRestaurantFavouriteDishes {
    itemIds: UUID[];
}

/**
 * Dishes to keep (`POST /me/favourite-dishes`), answered with the whole list.
 *
 * It adds and never replaces, so what somebody kept on a phone before signing in joins what the account already holds. A
 * dish kept already, or one this restaurant does not have, changes nothing and is no refusal.
 */
export interface KeepRestaurantFavouriteDishesRequest {
    /** At most `RESTAURANT_FAVOURITE_DISHES_PER_REQUEST`. */
    itemIds: UUID[];
}
