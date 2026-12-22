import type { IsoDateTime } from '../../../type/iso-date-time.type.js';
import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { DeliveryCodeState } from '../delivery-code-state.enum.js';
import type { DeliveryDetailsCorrection } from '../delivery-details-correction.type.js';
import type { DeliveryHandoverWish } from '../delivery-handover-wish.enum.js';
import type { DeliveryJobStatus } from '../delivery-job-status.enum.js';
import type { DeliveryUndeliveredReason } from '../delivery-undelivered-reason.enum.js';

/**
 * One job as the courier carrying it reads it from `delivery-api` (`GET /jobs/courier`, `/jobs/:id/courier` and every
 * courier command), carried unchanged by `delivery-app-bff`.
 *
 * - **A stop is null once the job is past Delivery's location window**; all four coordinates move together.
 * - **The hand-over details** (`parcelDescription`, the two notes, the recipient's name and phone) are sent only while
 *   the parcel is this courier's and moving, and are null after.
 * - **The fee is a straight-line floor the sender was quoted**, never what the courier is paid.
 */
export interface DeliveryAppJob {
    id: UUID;
    /** Null for a job the company itself requested, which has no sender. */
    senderUserId: Nullable<UUID>;
    status: DeliveryJobStatus;
    pickupLatitude: Nullable<number>;
    pickupLongitude: Nullable<number>;
    dropoffLatitude: Nullable<number>;
    dropoffLongitude: Nullable<number>;
    parcelDescription: Nullable<string>;
    pickupNote: Nullable<string>;
    dropoffNote: Nullable<string>;
    recipientName: Nullable<string>;
    recipientPhone: Nullable<string>;
    /** What the sender corrected since asking; null when nothing was, and after the parcel is this courier's no more. */
    detailsCorrection: Nullable<DeliveryDetailsCorrection>;
    /** When the sender wants it collected; null when they wanted a courier at once. */
    pickupAt: Nullable<IsoDateTime>;
    /** How the sender asked for it to be handed over. It never replaces the photograph and the name. */
    handoverWish: Nullable<DeliveryHandoverWish>;
    /** What this courier answered about the wish when they finished. */
    handoverWishFollowed: Nullable<boolean>;
    /** Whether the courier has to type in a code before finishing. The code itself is never sent to them. */
    codeState: DeliveryCodeState;
    /** How many wrong codes may still be typed; null unless `codeState` is `waiting`. */
    codeAttemptsLeft: Nullable<number>;
    codeConfirmedAt: Nullable<IsoDateTime>;
    quotedDistanceMeters: number;
    quotedFeeFloorMinor: number;
    quotedFeeCurrency: string;
    quoteExpiresAt: IsoDateTime;
    dispatchId: Nullable<UUID>;
    assignedAt: Nullable<IsoDateTime>;
    /** When this courier said they were at the pickup, waiting for the parcel. */
    courierAtPickupAt: Nullable<IsoDateTime>;
    pickedUpAt: Nullable<IsoDateTime>;
    inTransitAt: Nullable<IsoDateTime>;
    /** When this courier said they were at the drop-off. */
    courierAtDropoffAt: Nullable<IsoDateTime>;
    deliveredAt: Nullable<IsoDateTime>;
    cancelledAt: Nullable<IsoDateTime>;
    undeliveredAt: Nullable<IsoDateTime>;
    undeliveredReason: Nullable<DeliveryUndeliveredReason>;
    undeliveredNote: Nullable<string>;
    returnedAt: Nullable<IsoDateTime>;
    /** The name the courier entered for whoever took the parcel. */
    deliveredTo: Nullable<string>;
    /** The job's Baasi conversation with its sender, once Delivery has opened one. */
    chatConversationId: Nullable<UUID>;
    version: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** A page of the courier's jobs, as `delivery-api` answers a list. */
export interface DeliveryAppJobsPage {
    items: DeliveryAppJob[];
    total: number;
    limit: number;
    offset: number;
}
