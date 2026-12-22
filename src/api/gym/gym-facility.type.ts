import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymCheckInRefusal } from './gym-check-in-refusal.enum.js';
import type { GymWeeklyPeriod } from './gym-common.type.js';
import type { GymFacilityBookingStatus } from './gym-facility-booking-status.enum.js';
import type { GymFacilityDayState } from './gym-facility-day-state.enum.js';
import type { GymRefusal } from './gym-refusal.enum.js';
import type { GymResourceStatus } from './gym-resource-status.enum.js';

/** A stretch nobody can book it in. It is over by itself after `until`. */
export interface GymFacilityPause {
    /** `YYYY-MM-DD` on the branch's calendar, the last day it cannot be booked. */
    until: string;
    /** Why, in the gym's own words. Members read it. */
    reason: Nullable<LocalizedText>;
}

/**
 * Something at a branch that members book by the slot, such as a sauna or a court. It is part of a membership: nothing
 * here says a price.
 */
export interface GymFacility {
    id: UUID;
    branchId: UUID;
    name: LocalizedText;
    description: Nullable<LocalizedText>;
    /** How many bookings one slot takes: 6 for a sauna for six, 1 for a court, whose players come with whoever booked. */
    places: number;
    /** One of `GYM_FACILITY_SLOT_MINUTES`. */
    slotMinutes: number;
    /** When it can be booked, on the branch's clock. Null follows the branch's opening hours. */
    hours: Nullable<GymWeeklyPeriod[]>;
    /** How many days ahead a member may book: 0 is today only. */
    daysAhead: number;
    /** How many slots one member may hold on one day. */
    maxPerDay: number;
    status: GymResourceStatus;
    /** Null unless it is paused now. */
    pause: Nullable<GymFacilityPause>;
    /** Bookings not over yet, which pausing it for long enough would call off. */
    upcomingBookings: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateGymFacilityRequest {
    branchId: UUID;
    name: LocalizedText;
    description?: Nullable<LocalizedText>;
    places: number;
    slotMinutes: number;
    hours?: Nullable<GymWeeklyPeriod[]>;
    /** 7 when left out. */
    daysAhead?: number;
    /** 1 when left out. */
    maxPerDay?: number;
}

/** Only what is sent changes. Bookings already made stay as they are and still count against the places. */
export interface UpdateGymFacilityRequest {
    name?: LocalizedText;
    description?: Nullable<LocalizedText>;
    places?: number;
    slotMinutes?: number;
    hours?: Nullable<GymWeeklyPeriod[]>;
    daysAhead?: number;
    maxPerDay?: number;
    status?: GymResourceStatus;
}

/** Nobody can book it from now until the end of a day. Every booking until then is called off and its member told. */
export interface PauseGymFacilityRequest {
    /** `YYYY-MM-DD`, today or later on the branch's calendar, at most `GYM_FACILITY_PAUSE_MAX_DAYS` ahead. */
    until: string;
    reason?: Nullable<LocalizedText>;
}

export interface GymFacilityPaused {
    facility: GymFacility;
    /** How many bookings were called off by it. */
    calledOff: number;
}

/** One booking, as the desk sees it. */
export interface GymFacilityBooking {
    id: UUID;
    facilityId: UUID;
    memberId: UUID;
    memberName: string;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    status: GymFacilityBookingStatus;
    createdAt: IsoDateTime;
}

export interface GymFacilitySlot {
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    /** How many more people can book it. */
    freePlaces: number;
}

/** One day of a facility for the desk. */
export interface GymFacilityDay {
    facilityId: UUID;
    /** `YYYY-MM-DD`, on the branch's calendar. */
    day: string;
    state: GymFacilityDayState;
    /** Every slot of the day, those past included. Empty unless the day is `open`. */
    slots: GymFacilitySlot[];
    /**
     * Everybody who holds a slot that day, earliest first. After the hours or the slot length changed, or on a day the
     * branch was closed later, a booking may start at a time that is no slot any more.
     */
    bookings: GymFacilityBooking[];
}

export interface BookGymFacilityForMemberRequest {
    memberId: UUID;
    /** The `startsAt` of a slot. */
    startsAt: IsoDateTime;
}

/** Why a member cannot have a slot: the gym's rules for the facility, or what would stop them at the door then. */
export type GymFacilityRefusal =
    | Exclude<GymCheckInRefusal, GymCheckInRefusal.INVALID_CODE>
    | GymRefusal.CLOSED_DAY
    | GymRefusal.FACILITY_FULL
    | GymRefusal.FACILITY_DAY_LIMIT
    | GymRefusal.FACILITY_OVERLAP
    | GymRefusal.FACILITY_PAUSED
    | GymRefusal.FACILITY_SLOT_GONE;

/** A facility as a member who may book it reads it. */
export interface GymMyFacility {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    name: LocalizedText;
    description: Nullable<LocalizedText>;
    places: number;
    slotMinutes: number;
    /** The last day the member may book now, `YYYY-MM-DD` on the branch's calendar. */
    bookableUntil: string;
    /** Today on the branch's calendar, `YYYY-MM-DD`: the first day to ask for. */
    today: string;
    maxPerDay: number;
    pause: Nullable<GymFacilityPause>;
}

/** One slot as a member sees it. It never says who else has it. */
export interface GymMyFacilitySlot {
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    freePlaces: number;
    /** The member's own booking of it. */
    bookingId: Nullable<UUID>;
    /** Why the member cannot book it, or null when they can or already have. */
    refusal: Nullable<GymFacilityRefusal>;
}

export interface GymMyFacilityDay {
    facilityId: UUID;
    /** `YYYY-MM-DD`, on the branch's calendar. */
    day: string;
    state: GymFacilityDayState;
    /** Slots that have not started. Empty unless the day is `open`. */
    slots: GymMyFacilitySlot[];
}

export interface BookMyGymFacilityRequest {
    /** The `startsAt` of a slot. */
    startsAt: IsoDateTime;
}

/** A slot the member booked. */
export interface GymMyFacilityBooking {
    id: UUID;
    facilityId: UUID;
    facilityName: LocalizedText;
    branchId: UUID;
    branchName: LocalizedText;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    status: GymFacilityBookingStatus;
    /** Why the gym called it off, when it said. */
    calledOffReason: Nullable<LocalizedText>;
    /** It has not started and is still theirs. */
    canGiveUp: boolean;
}

/** What can be booked at a branch, as anybody reads it. */
export interface PublicGymFacility {
    id: UUID;
    branchId: UUID;
    name: LocalizedText;
    description: Nullable<LocalizedText>;
    places: number;
    slotMinutes: number;
    /** When it can be booked: its own hours, or the branch's opening hours. */
    hours: GymWeeklyPeriod[];
    pause: Nullable<GymFacilityPause>;
}
