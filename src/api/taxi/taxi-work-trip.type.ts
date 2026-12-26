import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TaxiDriverWorkTotals } from './taxi-driver-week.type.js';

/**
 * `GET` and `PUT /rides/:rideId/work-trip`, by the passenger: whether a completed ride was for work. Only the passenger
 * ever reads it, not the driver and not the company.
 */
export interface TaxiWorkTripMark {
    isForWork: boolean;
}

/** One trip for work, as a line of the month's list. */
export interface TaxiWorkTrip {
    rideId: UUID;
    startedAt: IsoDateTime;
    completedAt: IsoDateTime;
    /** All four are null once Taxi no longer keeps where the ride went. */
    pickupLatitude: Nullable<number>;
    pickupLongitude: Nullable<number>;
    dropoffLatitude: Nullable<number>;
    dropoffLongitude: Nullable<number>;
    quotedDistanceMeters: number;
    tripMinutes: number;
    /** The quoted fare with any paid waiting, not a charge: nothing settles a fare yet. */
    quotedFareMinor: number;
    quotedFareCurrency: string;
}

/**
 * `GET /work-trips?month=`: the passenger's own trips for work completed in one month, this month when left out. The
 * month is cut in the service's own `timeZone`, never the reader's.
 */
export interface TaxiWorkTripMonth {
    timeZone: string;
    /** `YYYY-MM`. */
    month: string;
    /** The month it is now, after which there is nothing to show. */
    currentMonth: string;
    totals: TaxiDriverWorkTotals;
    /** Oldest first. */
    trips: TaxiWorkTrip[];
}
