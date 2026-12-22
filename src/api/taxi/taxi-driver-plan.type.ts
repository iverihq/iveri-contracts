import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * Hours a driver means to work, on the clock of the plan's `timeZone`, as `HH:MM` in quarter hours. A period that ends at
 * or before its beginning runs past midnight and belongs to the day it began.
 */
export interface TaxiPlanPeriod {
    from: string;
    to: string;
}

/** An hour in which passengers have booked rides that are still to come. */
export interface TaxiPlanBookedHour {
    startsAt: IsoDateTime;
    bookedRides: number;
    /** The fewest drivers planned at any of those pickup times, so 0 means that somebody has nobody to drive them. */
    plannedDrivers: number;
}

/** The week every plan answer is about, and the weeks that can be planned. */
export interface TaxiPlanWeekRange {
    timeZone: string;
    /** The Monday, `YYYY-MM-DD`. */
    from: string;
    /** The Sunday. */
    to: string;
    /** The Monday of the week it is now, the first that can be planned. */
    currentWeekFrom: string;
    /** The Monday of the last week that can be planned. */
    lastWeekFrom: string;
}

export interface TaxiDriverPlanDay {
    /** `YYYY-MM-DD`. */
    date: string;
    /** Whether the day is over, so its hours stay as they are. */
    isOver: boolean;
    /** Earliest first, at most three. */
    periods: TaxiPlanPeriod[];
    /** Only hours with a booked ride, earliest first. */
    bookedHours: TaxiPlanBookedHour[];
}

/**
 * `GET /driver-plan?from=` and the answer to `PUT /driver-plan`: the driver's own week. A plan, not a promise: it puts
 * nobody on shift and sends nobody a ride. The booked hours are numbers alone, with no passenger, place or colleague.
 */
export interface TaxiDriverPlanWeek extends TaxiPlanWeekRange {
    /** Seven days, Monday first. */
    days: TaxiDriverPlanDay[];
}

/**
 * `PUT /driver-plan`: the whole week at once. A day left out is emptied; a day that is over keeps what it had, whatever is
 * sent for it.
 */
export interface SaveTaxiDriverPlanRequest {
    /** The week's Monday, `YYYY-MM-DD`. */
    from: string;
    days: { date: string; periods: TaxiPlanPeriod[] }[];
}

export interface TaxiCompanyPlanDriver {
    /** Named by the panel, like every other person. */
    driverUserId: UUID;
    periods: TaxiPlanPeriod[];
}

export interface TaxiCompanyDriverPlanDay {
    date: string;
    isOver: boolean;
    /** Only drivers with hours on that day, whoever begins first coming first. */
    drivers: TaxiCompanyPlanDriver[];
    bookedHours: TaxiPlanBookedHour[];
}

/** `GET /company/driver-plan?from=`: every driver's hours, for reading only. */
export interface TaxiCompanyDriverPlanWeek extends TaxiPlanWeekRange {
    days: TaxiCompanyDriverPlanDay[];
}
