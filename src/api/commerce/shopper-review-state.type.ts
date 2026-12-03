import type { Nullable } from '../../type/nil.type.js';

import type { ShopperProductReview } from './shopper-product-review.type.js';

/**
 * Whether a signed-in shopper may review a product, and their review if they wrote one. **`canReview` is true only when
 * they have an order holding the product that was delivered** (fulfilled); a review already written stays theirs to
 * change or remove either way.
 */
export interface ShopperReviewState {
    canReview: boolean;
    review: Nullable<ShopperProductReview>;
}
