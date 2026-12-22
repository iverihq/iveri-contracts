import type { IsoDateTime } from '../../type/iso-date-time.type.js';

/** The shop's public answer to a question about a product. */
export interface ProductQuestionAnswer {
    body: string;
    /** When the shop first answered; correcting the answer keeps it. */
    answeredAt: IsoDateTime;
}
