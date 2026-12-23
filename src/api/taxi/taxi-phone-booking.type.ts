import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { TaxiStatedCancellationReason } from './taxi-cancellation-reason.enum.js';
import type { TaxiRideWish } from './taxi-ride-wish.enum.js';

/**
 * `POST /company/rides`, with an `Idempotency-Key` header: a dispatcher books for somebody who phoned and has no
 * account. Answers a `TaxiBoardRide` that is still `quoted`: the dispatcher reads the fare out, and
 * `POST /company/rides/:rideId/confirm` starts the search once the caller agrees. The fare is the company's own price
 * for the two stops, as for any passenger; there is no field for it here.
 */
export interface BookTaxiRideByPhoneRequest {
    /** Who to ask for at the door. */
    callerName: string;
    /** The number they can be rung on, kept as typed. The driver sees it. */
    callerPhone: string;
    pickupLatitude: number;
    pickupLongitude: number;
    dropoffLatitude: number;
    dropoffLongitude: number;
    pickupNote?: string;
    /** Left out, the search starts as soon as the caller agrees to the fare. */
    scheduledFor?: IsoDateTime;
    wishes?: TaxiRideWish[];
    /** The language to text the caller in: `en`, `ru` or `ka`. Left out, Georgian. */
    callerLocaleCode?: string;
}

/** `POST /company/rides/:rideId/cancel`: only a ride the company booked itself, for as long as a passenger could. */
export interface CancelTaxiPhoneBookingRequest {
    reason?: TaxiStatedCancellationReason;
}

/** `POST /company/callers/lookup`. A body rather than a query, so a person's number is in no address or access log. */
export interface LookUpTaxiCallerRequest {
    phone: string;
}

/** Somewhere a caller was collected from or taken to on an earlier ride booked by phone. */
export interface TaxiCallerPlace {
    latitude: number;
    longitude: number;
    /** What the driver was told about the pickup the last time; null for a place they were only taken to. */
    pickupNote: Nullable<string>;
    lastUsedAt: IsoDateTime;
}

/**
 * What the company's own earlier phone bookings say about a number, so a returning caller need not describe the same
 * door twice. Only rides the company booked, never a passenger's own, and only for as long as their places are kept.
 */
export interface TaxiCaller {
    /** The name given last time; null for a number not seen before. */
    name: Nullable<string>;
    /** On how many of those rides a driver waited and nobody came. */
    noShows: number;
    /** Most recently used first, each place once. */
    places: TaxiCallerPlace[];
}
