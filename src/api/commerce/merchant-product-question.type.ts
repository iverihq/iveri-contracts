import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ProductQuestionAnswer } from './product-question-answer.type.js';
import type { ProductQuestionState } from './product-question-state.enum.js';

/** A question as the shop sees it in its panel. The shop answers and hides; it never changes the shopper's words. */
export interface MerchantProductQuestion {
    id: UUID;
    productId: UUID;
    productName: string;
    productSlug: string;
    body: string;
    /** First name and last initial, for the shop only; null when not known right now or the account is gone. */
    authorName: Nullable<string>;
    isAuthorDeleted: boolean;
    askedAt: IsoDateTime;
    state: ProductQuestionState;
    answer: Nullable<ProductQuestionAnswer>;
}
