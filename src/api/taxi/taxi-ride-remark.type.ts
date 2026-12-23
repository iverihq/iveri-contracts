import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TaxiRideRemark } from './taxi-ride-remark.enum.js';

/** `GET` and `PUT /rides/:rideId/remarks`, by the passenger of a completed ride they gave stars to. */
export interface TaxiRideRemarks {
    /** Empty while nothing was said. */
    remarks: TaxiRideRemark[];
    /** Until when they can be said or changed; null when that time is over, or before the stars are given. */
    changeableUntil: Nullable<IsoDateTime>;
}

/** `PUT /rides/:rideId/remarks`: replaces what was said before. An empty list takes it all back. */
export interface UpdateTaxiRideRemarksRequest {
    remarks: TaxiRideRemark[];
}

/** How often one thing was said. */
export interface TaxiRemarkCount {
    remark: TaxiRideRemark;
    /** Null for one or two, so a count never points at a passenger. */
    count: Nullable<number>;
}

/**
 * `GET /driver-praise`, by a driver: the good things passengers said over the last `days` days, most said first. What
 * was said once or twice is left out, and nothing here says that anything bad was said.
 */
export interface TaxiDriverPraise {
    days: number;
    praise: { remark: TaxiRideRemark; count: number }[];
}

/** What passengers said about one driver's rides in the period. */
export interface TaxiDriverRemarks {
    driverWorkerId: UUID;
    driverUserId: Nullable<UUID>;
    /** Rides of the period with at least one remark; null for one or two. */
    rides: Nullable<number>;
    /** Only what was said, most said first. */
    remarks: TaxiRemarkCount[];
}

/**
 * `GET /company/reports/remarks?days=&timeZone=`: the drivers something was said about, most rides first. A ride counts
 * on the day it was asked for, as in the other reports.
 */
export interface TaxiRemarkReport {
    timeZone: string;
    from: string;
    to: string;
    drivers: TaxiDriverRemarks[];
}
