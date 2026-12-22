import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ProductQuestionAnswer } from './product-question-answer.type.js';

/**
 * A question about a product with the shop's answer, as anybody reads it on the product's page. **It never says who
 * asked**: the answer is what helps the next shopper, and a name would only make people ask less.
 */
export interface StorefrontProductQuestion {
    id: UUID;
    body: string;
    askedAt: IsoDateTime;
    answer: ProductQuestionAnswer;
}
