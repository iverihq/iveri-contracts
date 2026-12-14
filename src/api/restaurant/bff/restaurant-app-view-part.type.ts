import type { Nullable } from '../../../type/nil.type.js';

import type { RestaurantAppViewGap } from './restaurant-app-view-gap.enum.js';

/**
 * A part of a restaurant-app screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null:
 * the part as `restaurant-api` answered it, or why it is missing.
 *
 * `restaurant-app-bff` answers the rest of the screen when one part fails; only the part the screen is about fails the
 * whole view, with `restaurant-api`'s own status (a lapsed restaurant's 404, or 403 `licence-inactive` on a diner's own
 * read, reaches the app as it came).
 */
export interface RestaurantAppViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<RestaurantAppViewGap>;
}
