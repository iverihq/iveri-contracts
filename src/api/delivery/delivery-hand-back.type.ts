import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DeliveryHandBackReason } from './delivery-hand-back-reason.enum.js';

/**
 * `POST /jobs/:jobId/hand-back`, by the courier it was given to and only before they collected the parcel. The delivery
 * looks for another courier at once, and this one is not asked again.
 */
export interface HandBackDeliveryJobRequest {
    reason: DeliveryHandBackReason;
}

/**
 * What the courier is answered. Not the job: it is no longer theirs to read. Asked again, it answers the first one, so a
 * retry after a lost answer is no refusal.
 */
export interface DeliveryHandBackReceipt {
    jobId: UUID;
    reason: DeliveryHandBackReason;
    handedBackAt: IsoDateTime;
}

/** One courier who gave a delivery back, for the company. Nobody is charged or suspended by it. */
export interface DeliveryJobHandBack {
    courierWorkerId: UUID;
    courierUserId: UUID;
    reason: DeliveryHandBackReason;
    handedBackAt: IsoDateTime;
}
