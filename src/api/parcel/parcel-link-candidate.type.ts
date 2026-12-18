import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelMoney } from './parcel-money.type.js';
import type { ParcelOrderStatus } from './parcel-order-status.enum.js';
import type { ParcelStatus } from './parcel-status.enum.js';

/*
 * Hand links. `POST households/:h/parcels/:id/orders/:orderId` and `POST households/:h/orders/:id/parcels/:parcelId` tie
 * every unit of the order's items not yet in a parcel to the parcel by a hand link (`ParcelLinkMethod.HAND`), 409
 * `nothing-to-link` when none is left; `DELETE` on the same paths takes the order's hand links out of the parcel, 409
 * `not-hand-linked` when it holds none. Each answers the side it was asked from (`Parcel` or `ParcelOrder`). The
 * searches are `GET parcels/:id/order-candidates` and `GET orders/:id/parcel-candidates`, arrays.
 */

/**
 * The query of a hand-link search, both ways. `q` searches order numbers, shops and item names (orders) or trackings,
 * forwarder ids and declaration references (parcels); `limit` at most `PARCEL_LIMITS.linkCandidatesMax`.
 */
export interface ParcelLinkCandidateQuery {
    q?: string;
    limit?: number;
}

/**
 * An order a person may tie to a parcel by hand: the household's orders with units in no parcel yet, or already in this
 * one, likeliest first. `reasonKeys` name what agrees: `match.person`, `match.country`, `match.dates`,
 * `match.reference` (the declaration names its number), `match.price` (the declared value is near what it cost).
 */
export interface ParcelOrderCandidate {
    orderId: UUID;
    shopId: UUID;
    number: string;
    orderedOn: string;
    personId: UUID;
    status: ParcelOrderStatus;
    currency: string;
    totalPaidMinor: number;
    /** Units of its items in this parcel, by any link. */
    linkedQuantity: number;
    /** Units of its items in no parcel. */
    unassignedQuantity: number;
    /** Whether this parcel holds it by a hand link (then it can be unlinked as a whole). */
    isHandLinked: boolean;
    reasonKeys: string[];
}

/** A parcel a person may tie an order to by hand, likeliest first; `reasonKeys` as for `ParcelOrderCandidate`. */
export interface ParcelParcelCandidate {
    parcelId: UUID;
    tracking: string;
    forwarderAccountId: UUID;
    forwarderId: UUID;
    personId: UUID;
    status: ParcelStatus;
    countryCode: Nullable<string>;
    receivedOn: Nullable<string>;
    arrivedOn: Nullable<string>;
    declaredValue: Nullable<ParcelMoney>;
    declarationReference: Nullable<string>;
    /** Units of this order's items in the parcel, by any link. */
    linkedQuantity: number;
    isHandLinked: boolean;
    reasonKeys: string[];
}
