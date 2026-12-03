import type { IsoDateTime } from '../../type/iso-date-time.type.js';

/** The shop's one public answer to a review. It names no member of staff: it is the shop speaking. */
export interface ProductReviewReply {
    body: string;
    repliedAt: IsoDateTime;
}
