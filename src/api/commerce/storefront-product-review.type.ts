import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ProductReviewReply } from './product-review-reply.type.js';

/**
 * One review as anybody may read it on the shop's page. The author is named by first name and last initial, read from
 * identity when the review is read, so a renamed shopper reads as they are now; never an email, never the order.
 */
export interface StorefrontProductReview {
    id: UUID;
    /** 1 to 5. */
    rating: number;
    /** The shopper's own words, plain text; null when they gave only a rating. */
    body: Nullable<string>;
    /** "Nino K."; null when the author is not known right now or no longer has an account. */
    authorName: Nullable<string>;
    /** True when identity says the author no longer has an account; a client then says so rather than naming them. */
    isAuthorDeleted: boolean;
    createdAt: IsoDateTime;
    /** When the author last changed it; null when never. */
    editedAt: Nullable<IsoDateTime>;
    reply: Nullable<ProductReviewReply>;
}
