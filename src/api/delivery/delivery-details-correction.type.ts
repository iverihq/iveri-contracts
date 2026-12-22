import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { DeliveryHandoverDetail } from './delivery-handover-detail.enum.js';

/**
 * `PATCH /jobs/:jobId/details`, by the sender of an accepted delivery. A field left out stays, and null or only spaces
 * empties it. The lengths are those of the request. The same words again change nothing and tell nobody.
 */
export interface CorrectDeliveryDetailsRequest {
    /** Until the parcel is collected, like the pickup note. */
    parcelDescription?: Nullable<string>;
    pickupNote?: Nullable<string>;
    /** Until the parcel is handed over or on its way back, like the two below. */
    dropoffNote?: Nullable<string>;
    recipientName?: Nullable<string>;
    recipientPhone?: Nullable<string>;
}

/** What the sender corrected since they asked for the delivery, so a courier who read the old words sees that. */
export interface DeliveryDetailsCorrection {
    /** When they last corrected something. */
    correctedAt: IsoDateTime;
    /** Every detail corrected so far, in the enum's order. */
    fields: DeliveryHandoverDetail[];
}
