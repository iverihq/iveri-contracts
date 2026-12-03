import type { ProductReviewSummary } from './product-review-summary.type.js';
import type { StorefrontProductReview } from './storefront-product-review.type.js';

/** A product's visible reviews, newest first, one page at a time, with the summary of all of them. */
export interface StorefrontProductReviewsPage {
    summary: ProductReviewSummary;
    items: StorefrontProductReview[];
    total: number;
    limit: number;
    offset: number;
}
