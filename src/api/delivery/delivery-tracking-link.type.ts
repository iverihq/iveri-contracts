import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { DeliveryJobStatus } from './delivery-job-status.enum.js';
import type { DeliveryUndeliveredReason } from './delivery-undelivered-reason.enum.js';

/**
 * `GET|POST /jobs/:jobId/tracking-link`: the link a sender sends whoever is waiting for the parcel, so they can follow
 * it without an account. One per job; stopping it (`DELETE`) kills it at once.
 */
export interface DeliveryTrackingLink {
    /** The opaque part of the link, which is the whole authorization. */
    token: string;
    /** The page that opens it, or null where this deployment has none configured; a client then builds it itself. */
    url: Nullable<string>;
    createdAt: IsoDateTime;
}

/** The courier as somebody holding a tracking link sees them: a first name and a face, nothing that identifies more. */
export interface DeliveryTrackingCourier {
    firstName: Nullable<string>;
    avatarUrl: Nullable<string>;
}

/**
 * `GET /tracking-links/:token`, read with no account: where the parcel is in its journey and who is bringing it.
 *
 * **Deliberately narrow.** Never the sender, the recipient, the stops, the notes, the parcel's description, the fee or
 * an id: a link is forwarded, and whoever ends up holding it learns only what a person waiting at the door needs. The
 * reason a parcel is going back is the courier's choice from a list, never their own words.
 */
export interface DeliveryTrackingView {
    status: DeliveryJobStatus;
    requestedAt: IsoDateTime;
    /** When the sender wants it collected; null when they wanted a courier at once. */
    pickupAt: Nullable<IsoDateTime>;
    assignedAt: Nullable<IsoDateTime>;
    /** When the courier said they were at the pickup, waiting for the parcel. */
    courierAtPickupAt: Nullable<IsoDateTime>;
    pickedUpAt: Nullable<IsoDateTime>;
    inTransitAt: Nullable<IsoDateTime>;
    /** When the courier said they were at the door; whoever holds the link should go and open it. */
    courierAtDropoffAt: Nullable<IsoDateTime>;
    deliveredAt: Nullable<IsoDateTime>;
    undeliveredAt: Nullable<IsoDateTime>;
    undeliveredReason: Nullable<DeliveryUndeliveredReason>;
    returnedAt: Nullable<IsoDateTime>;
    cancelledAt: Nullable<IsoDateTime>;
    /** When the journey ended, or null while it has not; the link stops answering a while after. */
    endedAt: Nullable<IsoDateTime>;
    /**
     * Whether the courier will ask whoever opens the door for a code, which the sender has. Never the code: the link is
     * forwarded, and the code is what shows that the right person is there.
     */
    needsCode: boolean;
    /** Null until a courier has the parcel and Delivery knows who they are. */
    courier: Nullable<DeliveryTrackingCourier>;
}
