import type { StorefrontProductReviewsPage } from '../storefront-product-reviews-page.type.js';

import type { CommerceAppProduct } from './commerce-app-product.type.js';
import type { CommerceAppProductsPage } from './commerce-app-products-page.type.js';
import type { CommerceAppViewPart } from './commerce-app-view-part.type.js';

/**
 * A product's screen as it opens, in one answer from `commerce-app-bff`: the product, what the shop says goes
 * well with it, its newest products for "You may also like", and the first page of the product's reviews. Public; the shopper's own review is their own request.
 *
 * **The product is the screen**: the shopfront's 404 (no longer for sale) and 503 (shop unavailable) are the whole
 * answer. The rows and the reviews are parts.
 */
export interface CommerceAppProductView {
    product: CommerceAppProduct;
    /** What the shop says goes well with it and can be bought now, in its order; empty when it picked none. */
    companions: CommerceAppViewPart<CommerceAppProduct[]>;
    related: CommerceAppViewPart<CommerceAppProductsPage>;
    reviews: CommerceAppViewPart<StorefrontProductReviewsPage>;
}
