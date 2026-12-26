import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

/**
 * Paid waiting at the pickup: the first `freeMinutes` cost nothing, every full minute after them costs
 * `perMinuteMinor`, and all of it together never more than `maxMinor`.
 */
export interface TaxiWaitingRule {
    freeMinutes: number;
    perMinuteMinor: number;
    maxMinor: number;
}

/**
 * What a ride costs, line by line, in minor units of the ride's `quotedFareCurrency`. The rules are the ones in force
 * when the ride was priced, whatever the company charges since.
 */
export interface TaxiRideFare {
    /** The price by distance, before a lowest price raised it; null on a ride priced before the lines were kept. */
    distanceFareMinor: Nullable<number>;
    /** The company's lowest price for a ride; null when it had none. */
    minimumFareMinor: Nullable<number>;
    /** Null when the company charged nothing for waiting. */
    waitingRule: Nullable<TaxiWaitingRule>;
    /**
     * From when the wait counts while the driver is at the pickup: their arrival, or the booked time when they were
     * early. Null before that, and always without a `waitingRule`.
     */
    waitingSince: Nullable<IsoDateTime>;
    /** What the wait cost, settled when the trip began; null until then and on a ride that ended without a passenger. */
    waitingFareMinor: Nullable<number>;
    /** The quoted fare with the waiting. */
    totalFareMinor: number;
}
