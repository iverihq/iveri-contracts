import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The breaks a driver can choose from, in minutes. */
export const TAXI_BREAK_MINUTES = [15, 30, 45, 60, 90, 120] as const;

/** A driver off shift who said when they mean to be back. A plan, not a promise: nothing starts a shift by itself. */
export interface TaxiDriverBreak {
    startedAt: IsoDateTime;
    /** When they mean to be back. It can be over: they have not come back yet. */
    until: IsoDateTime;
}

/** `GET`, `PUT` and `DELETE /driver-break`, by the driver themselves. */
export interface TaxiOwnDriverBreak {
    /** Null when they are on no break. One that ended long ago reads as none: they went home. */
    break: Nullable<TaxiDriverBreak>;
}

/** `PUT /driver-break`: begins a break, or gives the one under way a new end counted from now. */
export interface StartTaxiDriverBreakRequest {
    /** One of `TAXI_BREAK_MINUTES`. */
    minutes: number;
}

/** One driver on a break, for the company. */
export interface TaxiDriverOnBreak extends TaxiDriverBreak {
    driverUserId: UUID;
}

/** `GET /company/driver-breaks`: who is on a break now, the one due back first at the top. No history is kept. */
export interface TaxiDriverBreakList {
    breaks: TaxiDriverOnBreak[];
}
