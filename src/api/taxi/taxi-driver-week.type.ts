import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TaxiQuotedFareTotal } from './taxi-admin.type.js';

/** One completed ride as it counts towards a driver's week. */
export interface TaxiDriverWeekRide {
    id: UUID;
    completedAt: IsoDateTime;
    quotedDistanceMeters: number;
    /** From the start of the trip to its end, at least 1. */
    tripMinutes: number;
    /** The quoted fare with any paid waiting. Not earned: nothing settles a fare yet. */
    quotedFareMinor: number;
    quotedFareCurrency: string;
}

/** What a set of completed rides adds up to: exactly the sum of the rides listed, so either side can check it. */
export interface TaxiDriverWorkTotals {
    completedRides: number;
    distanceMeters: number;
    tripMinutes: number;
    /** Per currency, since adding two currencies makes no number at all. */
    quotedFares: TaxiQuotedFareTotal[];
}

/** One day of a driver's week. A ride counts on the day it was completed. */
export interface TaxiDriverWeekDay extends TaxiDriverWorkTotals {
    /** `YYYY-MM-DD`. */
    date: string;
    /** When the day's first trip began; null on a day with no rides. */
    firstStartedAt: Nullable<IsoDateTime>;
    /** When the day's last trip ended. Not a shift: nothing here says when the driver was available. */
    lastCompletedAt: Nullable<IsoDateTime>;
    /** Oldest first. */
    rides: TaxiDriverWeekRide[];
}

/**
 * `GET /rides/driver/week?from=` for the driver themselves and `GET /company/drivers/:driverUserId/week?from=` for the
 * company: the same calculation, so the two always show the same figures. `from` is any date in the week wanted, this
 * week when left out. Days are cut in the service's own `timeZone`, never the reader's.
 */
export interface TaxiDriverWeek {
    timeZone: string;
    /** The Monday, `YYYY-MM-DD`. */
    from: string;
    /** The Sunday. */
    to: string;
    /** The Monday of the week it is now, after which there is nothing to show. */
    currentWeekFrom: string;
    totals: TaxiDriverWorkTotals;
    /** Seven days, Monday first, the ones without a ride included. */
    days: TaxiDriverWeekDay[];
}
