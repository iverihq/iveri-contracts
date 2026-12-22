import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TaxiDriverMarkKind } from './taxi-driver-mark-kind.enum.js';

/**
 * One driver a passenger prefers or does not want again. Only that passenger ever reads it: neither the driver nor
 * anybody else is told, and the company is shown counts.
 */
export interface TaxiDriverMark {
    driverWorkerId: UUID;
    kind: TaxiDriverMarkKind;
    /** As the driver's public profile says it; null while identity cannot be read. */
    displayName: Nullable<string>;
    avatarUrl: Nullable<string>;
    /** The ride it was last marked from, which says when this driver carried them. */
    rideId: UUID;
    markedAt: IsoDateTime;
}

/**
 * `GET` and `PUT /rides/:rideId/driver-mark`: how the passenger marked the driver of this ride, or null. It is about
 * the driver, not the ride, so another ride with the same driver answers the same.
 */
export interface TaxiRideDriverMark {
    kind: Nullable<TaxiDriverMarkKind>;
}

/**
 * `PUT /rides/:rideId/driver-mark`, by the passenger of a completed ride. Marking the same driver again replaces the
 * mark; `DELETE /driver-marks/:driverWorkerId` takes it back.
 */
export interface MarkTaxiDriverRequest {
    kind: TaxiDriverMarkKind;
}
