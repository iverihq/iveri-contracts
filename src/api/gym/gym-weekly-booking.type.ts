import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymBookingRefusal } from './gym-booking-refusal.enum.js';
import type { GymRefusal } from './gym-refusal.enum.js';
import type { GymWeeklyBookingEnd } from './gym-weekly-booking-end.enum.js';
import type { GymWeeklyBookingWeekStatus } from './gym-weekly-booking-week-status.enum.js';

/** Why a week could not be booked: what refuses any other booking, or a day the branch is closed. */
export type GymWeeklyBookingRefusal = GymBookingRefusal | GymRefusal.CLOSED_DAY;

/** One week of a class a member is booked into every week. */
export interface GymWeeklyBookingWeek {
    /** The day the class is on, `YYYY-MM-DD` on the branch's calendar. It names the week. */
    classOn: string;
    startsAt: IsoDateTime;
    status: GymWeeklyBookingWeekStatus;
    refusal: Nullable<GymWeeklyBookingRefusal>;
    /** When this week is booked; only while it is `upcoming`. */
    opensAt: Nullable<IsoDateTime>;
    /** The member's booking, while they hold a place or wait for one. */
    bookingId: Nullable<UUID>;
    /** The member can still miss this week. A place already booked is given up under the gym's usual rules. */
    canSkip: boolean;
    /** The member asked to miss it and can still change their mind. */
    canUnskip: boolean;
    /** Skipping now gives up a place later than the gym allows, so what it cost is not given back. */
    isLateSkip: boolean;
}

/** A class a member is booked into every week, each week's place taken by the usual rules once booking for it opens. */
export interface GymWeeklyBooking {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    className: LocalizedText;
    trainerName: string;
    /** 1 is Monday and 7 is Sunday. */
    dayOfWeek: number;
    /** `HH:mm`, on the branch's clock. */
    startTime: string;
    durationMinutes: number;
    /** The next weeks, soonest first. Empty once it has ended. */
    weeks: GymWeeklyBookingWeek[];
    endedAt: Nullable<IsoDateTime>;
    endReason: Nullable<GymWeeklyBookingEnd>;
    createdAt: IsoDateTime;
}

/** The member names any one date of the class; every week of it follows. */
export interface CreateMyGymWeeklyBookingRequest {
    sessionId: UUID;
}

/** One week to miss, or to take back. */
export interface SkipGymWeeklyBookingWeekRequest {
    /** The `classOn` of one of the weeks. */
    classOn: string;
}
