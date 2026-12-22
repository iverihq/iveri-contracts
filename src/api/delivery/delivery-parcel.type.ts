import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { DeliveryParcelCare } from './delivery-parcel-care.enum.js';
import type { DeliveryParcelSize } from './delivery-parcel-size.enum.js';

/**
 * What a company does not carry: `GET /parcel-limits` for a sender about to ask, `GET /company/parcel-limits` for the
 * company. A company that set nothing takes everything. It refuses senders only, never a shop's or a restaurant's request.
 */
export interface DeliveryParcelLimits {
    /** The largest size it takes; null for no limit. */
    largestSize: Nullable<DeliveryParcelSize>;
    /** The kinds of care it cannot give; empty when it gives them all. */
    refusedCare: DeliveryParcelCare[];
    /** When the company last changed this; null when it never did. */
    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /company/parcel-limits`: the whole of it. A price already shown is honoured. */
export interface UpdateDeliveryParcelLimitsRequest {
    largestSize: Nullable<DeliveryParcelSize>;
    refusedCare: DeliveryParcelCare[];
}

/** `GET /offer-parcel/:dispatchId`: what a courier would be carrying, read before accepting. Nothing else of the job. */
export interface DeliveryOfferParcel {
    /** Null when whoever asked for the delivery did not say. */
    size: Nullable<DeliveryParcelSize>;
    care: DeliveryParcelCare[];
}

/** `POST /jobs/:jobId/pickup`: the body, and everything in it, may be left out. */
export interface PickUpDeliveryRequest {
    /** Whether the parcel was what the sender described. Kept only when they described one; "no" stops nothing. */
    parcelAsDescribed?: boolean;
}
