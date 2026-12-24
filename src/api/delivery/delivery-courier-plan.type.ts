import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * Hours on the clock of the plan's `timeZone`, as `HH:MM`. A period that ends at or before its beginning runs past midnight
 * and belongs to the day it began. A courier plans in quarter hours; the company's opening hours may be any minute.
 */
export interface DeliveryPlanPeriod {
    from: string;
    to: string;
}

/** An hour in which pickups are booked whose search for a courier has not started yet. */
export interface DeliveryPlanBookedHour {
    startsAt: IsoDateTime;
    bookedPickups: number;
    /** The fewest couriers planned at any of those pickup times, so 0 means that a parcel has nobody to collect it. */
    plannedCouriers: number;
}

/** The week every plan answer is about, and the weeks that can be planned. */
export interface DeliveryPlanWeekRange {
    /** The company's own once it saved its working hours. */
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

/** What a courier and the company read alike about a day: numbers and hours, with no sender, place or colleague. */
export interface DeliveryPlanDayNeeds {
    /** `YYYY-MM-DD`. */
    date: string;
    /** Whether the day is over, so its hours stay as they are. */
    isOver: boolean;
    /** Only hours with a booked pickup, earliest first. */
    bookedHours: DeliveryPlanBookedHour[];
    /**
     * When the company is open that day and no courier plans to work, earliest first. Nothing for what has passed, for a day
     * off, and for a company that never saved its working hours.
     */
    uncovered: DeliveryPlanPeriod[];
}

export interface DeliveryCourierPlanDay extends DeliveryPlanDayNeeds {
    /** The courier's own, earliest first, at most `DELIVERY_PLAN_PERIODS_PER_DAY_MAX`. */
    periods: DeliveryPlanPeriod[];
}

/**
 * `GET /courier-plan?from=` and the answer to `PUT /courier-plan`: the courier's own week. A plan, not a promise: it puts
 * nobody on shift and sends nobody a parcel.
 */
export interface DeliveryCourierPlanWeek extends DeliveryPlanWeekRange {
    /** Seven days, Monday first. */
    days: DeliveryCourierPlanDay[];
}

/**
 * `PUT /courier-plan`: the whole week at once. A day left out is emptied; a day that is over keeps what it had, whatever is
 * sent for it.
 */
export interface SaveDeliveryCourierPlanRequest {
    /** The week's Monday, `YYYY-MM-DD`. */
    from: string;
    days: { date: string; periods: DeliveryPlanPeriod[] }[];
}

export interface DeliveryCompanyPlanCourier {
    /** Named by the panel, like every other person. */
    courierUserId: UUID;
    periods: DeliveryPlanPeriod[];
}

export interface DeliveryCompanyCourierPlanDay extends DeliveryPlanDayNeeds {
    /** Only couriers with hours on that day, whoever begins first coming first. */
    couriers: DeliveryCompanyPlanCourier[];
}

/** `GET /company/courier-plan?from=`: every courier's hours, for reading only. */
export interface DeliveryCompanyCourierPlanWeek extends DeliveryPlanWeekRange {
    days: DeliveryCompanyCourierPlanDay[];
}
