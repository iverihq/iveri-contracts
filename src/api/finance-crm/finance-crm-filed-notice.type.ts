import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

/**
 * What the client was told about a filed job. **A person typed the amount and the day**: the product works out no tax,
 * takes no payment and does not know whether it was paid.
 */
export interface FinanceCrmFiledNotice {
    /** Tetri. 0 says that there is nothing to pay. */
    amountMinor: number;

    /** The last day to pay. Null only when there is nothing to pay. */
    payBy: Nullable<string>;

    toldByUserId: UUID;
    toldAt: IsoDateTime;

    /** When the amount or the day was last corrected. */
    correctedAt: Nullable<IsoDateTime>;
}

/**
 * `PUT /jobs/:id/filed-notice`, for a filed job: tells the client, in the conversation and by an email that names
 * neither the company nor the amount. Sent again with other values it corrects what was said, and says so. The same
 * values tell nobody twice. `DELETE` takes it back; so does reopening the job.
 */
export interface SaveFinanceCrmFiledNoticeBody {
    amountMinor: number;

    /** Required when there is something to pay, and refused when there is not. */
    payBy?: Nullable<string>;
}

/** One thing that was filed, as the client's people read it. */
export interface FinanceCrmPortalFiling {
    jobId: UUID;
    clientId: UUID;
    name: LocalizedText;
    periodStart: Nullable<string>;
    periodEnd: Nullable<string>;
    filedOn: string;
    amountMinor: number;
    payBy: Nullable<string>;
    toldAt: IsoDateTime;
    correctedAt: Nullable<IsoDateTime>;
}

/** `GET /portal/filings?clientId=`: what the firm told this company about, last told first, at most `filingsShown`. */
export interface FinanceCrmPortalFilings {
    items: FinanceCrmPortalFiling[];
}
