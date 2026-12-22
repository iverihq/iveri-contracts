import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DeliveryClosedReason } from './delivery-closed-reason.enum.js';

/**
 * When a company takes new deliveries, as wall-clock times in its own zone. `dayOfWeek` is 0 for Sunday and the times are
 * `HH:mm`. A `closesAt` at or before `opensAt` runs past midnight and belongs to the day it began.
 */
export interface DeliveryOpeningPeriod {
    dayOfWeek: number;
    opensAt: string;
    closesAt: string;
}

/** The whole of a company's hours, as its own panel and `PUT /company/working-hours` hold them. */
export interface UpdateDeliveryWorkingHoursRequest {
    /** An IANA zone, such as `Asia/Tbilisi`. */
    timeZone: string;
    /** Empty for around the clock. Periods may not overlap. */
    periods: DeliveryOpeningPeriod[];
    /** Days off, `YYYY-MM-DD` in the company's zone: the periods that begin on them are closed. */
    closedDates: string[];
}

/**
 * `GET /company/working-hours`, and what every change of them answers.
 *
 * They stop senders asking for something new. A parcel already under way, a pickup already booked, and a request the
 * company, a shop or a restaurant makes itself are never refused by them.
 */
export interface DeliveryWorkingHours {
    /** Null until the company saves its hours. */
    timeZone: Nullable<string>;
    /** Empty for around the clock. */
    periods: DeliveryOpeningPeriod[];
    /** Today or later, the soonest first. */
    closedDates: string[];
    /** New requests wait until then; null when nothing is paused. */
    pausedUntil: Nullable<IsoDateTime>;
    /** True while the company has never saved its hours, so it is open around the clock. */
    isDefault: boolean;
    /** Pickups senders booked, not searched for yet, that now fall while the company is closed. They are kept. */
    bookedWhileClosedJobIds: UUID[];
    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /company/pause`: no new requests until then. `DELETE /company/pause` ends it. */
export interface PauseDeliveryRequest {
    until: IsoDateTime;
}

/** `GET /service-hours`: whether the company takes a sender's request now, and when it does. */
export interface DeliveryServiceHours {
    isOpen: boolean;
    /** Null while open. */
    closedBecause: Nullable<DeliveryClosedReason>;
    /** When it next takes requests; null while open, and when no opening is in sight. */
    opensAt: Nullable<IsoDateTime>;
    /** When it stops taking them; null while closed, and when it does not close in the coming days. */
    closesAt: Nullable<IsoDateTime>;
    /** The company's zone, in which `periods` and `closedDates` are read; null while it is open around the clock by default. */
    timeZone: Nullable<string>;
    /** Empty for around the clock. */
    periods: DeliveryOpeningPeriod[];
    /** Today or later, the soonest first. */
    closedDates: string[];
}
