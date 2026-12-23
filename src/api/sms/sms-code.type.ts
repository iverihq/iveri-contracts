import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** What a personal code of a campaign gives, and until when. */
export interface SmsCampaignCode {
    /** What somebody at the till gives for it, in the company's own words, such as "15% off". At most `SMS_LIMITS.codeLabelLength`. */
    label: string;
    /** The last day it works, in Tbilisi, `YYYY-MM-DD`. */
    endsOn: string;
}

export enum SmsCodeState {
    READY = 'ready',
    USED = 'used',
    /** Its last day has passed. */
    ENDED = 'ended',
}

/** One person's code, as somebody at the till sees it: **never whose it is**. */
export interface SmsPersonalCode {
    id: UUID;
    code: string;
    label: string;
    endsOn: string;
    campaignName: string;
    state: SmsCodeState;
    usedAt: Nullable<IsoDateTime>;
}

/**
 * `POST /codes/look-up`. Small letters, spaces and dashes do not matter. One that does not exist, or belongs to another company,
 * is a 404, `SmsRefusal.CODE_UNKNOWN`. Tries are counted per person: too many is a 429.
 *
 * `POST /codes/:id/use` marks it used and answers it. It works once: a used one is a 409, `SmsRefusal.CODE_USED` with
 * `details.usedAt`, and one past its last day `SmsRefusal.CODE_ENDED`.
 */
export interface LookUpSmsCodeRequest {
    code: string;
}
