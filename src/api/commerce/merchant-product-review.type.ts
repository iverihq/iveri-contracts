import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ProductReviewReply } from './product-review-reply.type.js';

/**
 * A review as the shop sees it in its panel, hidden ones included. The shop may reply and hide, never change or delete
 * the shopper's words, so nothing here is editable but `reply` and `isHidden`.
 */
export interface MerchantProductReview {
    id: UUID;
    productId: UUID;
    productName: string;
    productSlug: string;
    rating: number;
    body: Nullable<string>;
    /** First name and last initial, as on the shop's page; null when not known right now or the account is gone. */
    authorName: Nullable<string>;
    isAuthorDeleted: boolean;
    createdAt: IsoDateTime;
    editedAt: Nullable<IsoDateTime>;
    isHidden: boolean;
    hiddenAt: Nullable<IsoDateTime>;
    reply: Nullable<ProductReviewReply>;
}
