import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TaxiClosedReason } from './taxi-closed-reason.enum.js';

/**
 * When a company takes rides, as times on the company's own clock. `dayOfWeek` is 0 for Sunday and the times are
 * `HH:mm`. A `closesAt` at or before `opensAt` runs past midnight and belongs to the day it began.
 */
export interface TaxiOpeningPeriod {
    dayOfWeek: number;
    opensAt: string;
    closesAt: string;
}

/** The whole of a company's hours, as `PUT /company/working-hours` replaces them. */
export interface UpdateTaxiWorkingHoursRequest {
    /** Empty for around the clock. Periods may not overlap. */
    periods: TaxiOpeningPeriod[];
    /** Days off, `YYYY-MM-DD` on the company's calendar: the periods that begin on them are closed. */
    closedDates: string[];
}

/**
 * `GET /company/working-hours`, and what every change of them answers.
 *
 * They stop passengers asking for something new. A ride under way, a ride already booked, and one a dispatcher books for
 * somebody who phoned are never refused by them.
 */
export interface TaxiWorkingHours {
    /** The company's zone, in which `periods` and `closedDates` are read. The deployment sets it, not the panel. */
    timeZone: string;
    /** Empty for around the clock. */
    periods: TaxiOpeningPeriod[];
    /** Today or later, the soonest first. */
    closedDates: string[];
    /** Passengers wait until then; null when nothing is paused. */
    pausedUntil: Nullable<IsoDateTime>;
    /** True while the company has never saved its hours, so it is open around the clock. */
    isDefault: boolean;
    /** Rides passengers booked, not searched for yet, that now begin while the company is closed. They are kept. */
    bookedWhileClosedRideIds: UUID[];
    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /company/pause`: no new requests until then. `DELETE /company/pause` ends it. */
export interface PauseTaxiRequest {
    until: IsoDateTime;
}

/** `GET /service-hours`: whether the company takes a passenger's request now, and when it does. */
export interface TaxiServiceHours {
    isOpen: boolean;
    /** Null while open. */
    closedBecause: Nullable<TaxiClosedReason>;
    /** When it next takes requests; null while open, and when no opening is in sight. */
    opensAt: Nullable<IsoDateTime>;
    /** When it stops taking them; null while closed, and when it does not close in the coming days. */
    closesAt: Nullable<IsoDateTime>;
    /** The company's zone, in which `periods` and `closedDates` are read. */
    timeZone: string;
    /** Empty for around the clock. */
    periods: TaxiOpeningPeriod[];
    /** Today or later, the soonest first. */
    closedDates: string[];
}
