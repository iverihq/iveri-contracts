import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ProductQuestionAnswer } from './product-question-answer.type.js';

/** A question as the shopper who asked it sees it, waiting ones included. */
export interface ShopperProductQuestion {
    id: UUID;
    body: string;
    askedAt: IsoDateTime;
    /** Null while the shop has not answered. */
    answer: Nullable<ProductQuestionAnswer>;
    /** True when the shop chose not to show it; the author is told, rather than left waiting. */
    isHidden: boolean;
    /** True while the shop has not answered and the answer will also be emailed to the shopper's confirmed address. */
    willEmailAnswer: boolean;
}
