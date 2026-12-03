import type { Nullable } from '../../type/nil.type.js';

/** Writing or changing one's own review: the whole review each time, since there is one per shopper and product. */
export interface WriteProductReviewBody {
    /** A whole number from 1 to 5. */
    rating: number;
    /** Plain text, trimmed, at most 2000 characters; empty or null keeps only the rating. */
    body?: Nullable<string>;
}
