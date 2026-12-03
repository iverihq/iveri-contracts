import type { MerchantProductReview } from './merchant-product-review.type.js';

/** The shop's reviews, newest first, one page at a time. */
export interface MerchantProductReviewsPage {
    items: MerchantProductReview[];
    total: number;
    limit: number;
    offset: number;
}
