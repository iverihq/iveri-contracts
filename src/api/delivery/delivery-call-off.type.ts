import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DeliveryCallOffReason } from './delivery-call-off-reason.enum.js';

/**
 * `POST /company/jobs/:jobId/call-off`, only while a courier has the delivery and has not collected the parcel. The
 * delivery ends as `cancelled`. Once collected it is refused `job-moved-on`, with the job's status in the details.
 */
export interface CallOffDeliveryJobRequest {
    reason: DeliveryCallOffReason;
    /** A sentence of the company's own. The sender and the courier read it as it is written. */
    note?: Nullable<string>;
}

/** What the sender reads on a delivery the company called off. A sender's own cancellation has none. */
export interface DeliveryCallOff {
    reason: DeliveryCallOffReason;
    /** Null when the company wrote none, or past the location retention window. */
    note: Nullable<string>;
    calledOffAt: IsoDateTime;
}

/** The same for the company, with the courier it was taken from. It counts against nobody. */
export interface DeliveryBoardCallOff extends DeliveryCallOff {
    courierWorkerId: UUID;
    courierUserId: UUID;
}

/**
 * One delivery the company took from this courier, who can no longer read the job itself. `GET /jobs/courier/called-off`
 * answers the last day's, newest first, until the courier says they saw it
 * (`POST /jobs/:jobId/courier/called-off/seen`).
 */
export interface DeliveryCourierCallOff extends DeliveryCallOff {
    jobId: UUID;
    /** What people call this delivery on the phone. */
    number: string;
}

/** `GET /jobs/courier/called-off`. */
export interface DeliveryCourierCallOffList {
    items: DeliveryCourierCallOff[];
}
