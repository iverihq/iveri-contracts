import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DeliveryCourierMarkKind } from './delivery-courier-mark-kind.enum.js';

/**
 * `GET /courier-marks`, newest first: one courier a sender prefers or does not want again. Only that sender ever reads
 * it: neither the courier nor anybody else is told, and the company is shown counts.
 */
export interface DeliveryCourierMark {
    courierWorkerId: UUID;
    kind: DeliveryCourierMarkKind;
    /** As the courier's public profile says it; null while identity cannot be read. */
    displayName: Nullable<string>;
    avatarUrl: Nullable<string>;
    /** The delivery it was last marked from, which says when this courier carried for them. */
    jobId: UUID;
    markedAt: IsoDateTime;
}

/**
 * `GET` and `PUT /jobs/:jobId/courier-mark`: how the sender marked the courier of this delivery, or null. It is about the
 * courier, not the delivery, so another delivery by the same courier answers the same.
 */
export interface DeliveryJobCourierMark {
    kind: Nullable<DeliveryCourierMarkKind>;
}

/**
 * `PUT /jobs/:jobId/courier-mark`, by the sender of a delivery that was delivered or brought back. Marking the same
 * courier again replaces the mark; `DELETE /courier-marks/:courierWorkerId` takes it back.
 */
export interface MarkDeliveryCourierRequest {
    kind: DeliveryCourierMarkKind;
}
