import type { PublicRestaurantPromotion } from '../restaurant-promotion.type.js';
import type { PublicRestaurant, PublicRestaurantBranch } from '../restaurant-public.type.js';
import type { PublicRestaurantReviews } from '../restaurant-review.type.js';

import type { RestaurantAppViewPart } from './restaurant-app-view-part.type.js';

/**
 * The restaurant's public face as the app first draws it, in one answer from `restaurant-app-bff`: what the home tab,
 * the branch picker and the reviews read. Public: a diner browses before they are anybody.
 *
 * **The restaurant is the screen**: `restaurant-api`'s 404 (an unknown restaurant, or one whose licence is not live) is
 * the whole answer. Every list is a part, so one unreadable list costs only that list, which the app then asks for
 * itself. The menu is not here: it belongs to the branch the diner chose on this phone, and is read on its own.
 */
export interface RestaurantAppHomeView {
    restaurant: PublicRestaurant;
    branches: RestaurantAppViewPart<PublicRestaurantBranch[]>;
    promotions: RestaurantAppViewPart<PublicRestaurantPromotion[]>;
    reviews: RestaurantAppViewPart<PublicRestaurantReviews>;
}
