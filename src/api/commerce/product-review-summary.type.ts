import type { Nullable } from '../../type/nil.type.js';

/**
 * How a product is rated on the shop's page: the average of its visible reviews and how many there are. A review the
 * shop hid counts in neither. `averageRating` is null when nobody has reviewed it, never 0, because no reviews is not a
 * rating of nothing.
 */
export interface ProductReviewSummary {
    /** The mean rating, one decimal place, from 1 to 5; null with no visible reviews. */
    averageRating: Nullable<number>;
    reviewCount: number;
}
