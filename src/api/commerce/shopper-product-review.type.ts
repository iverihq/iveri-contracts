import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ProductReviewReply } from './product-review-reply.type.js';

/** A shopper's own review of one product, as they see it to change or remove it. */
export interface ShopperProductReview {
    id: UUID;
    rating: number;
    body: Nullable<string>;
    createdAt: IsoDateTime;
    editedAt: Nullable<IsoDateTime>;
    /** True when the shop has hidden it from its page; the author is told, rather than wondering where it went. */
    isHidden: boolean;
    reply: Nullable<ProductReviewReply>;
}
