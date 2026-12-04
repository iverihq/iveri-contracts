import type { IsoDateTime } from '../../type/iso-date-time.type.js';

/**
 * The clinic's one public answer to a review, shown under it once the review is published. It names no member of staff:
 * it is the clinic speaking. Plain text, written in whichever language the clinic answers in.
 */
export interface ClinicReviewReply {
    body: string;
    repliedAt: IsoDateTime;
}

/** The clinic's answer to a review, written or replaced. Plain text, trimmed, at most 2000 characters. */
export interface ClinicReviewReplyBody {
    body: string;
}
