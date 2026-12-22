import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrRotaAvailability } from './hr-availability.type.js';

/**
 * One shift on a rota: a stretch of somebody's working day, in the company's own wall-clock time. `endTime` at or
 * before `startTime` means the shift ends the next morning (`endsNextDay`), so a night shift belongs to the day it
 * starts, as a clock-in does.
 */
export interface HrShift {
    id: UUID;
    employeeId: UUID;
    employeeName: string;
    /** The day the shift starts, `YYYY-MM-DD`. */
    date: string;
    /** `HH:mm`. */
    startTime: string;
    /** `HH:mm`. */
    endTime: string;
    endsNextDay: boolean;
    /** How long the shift lasts, in minutes. */
    minutes: number;
    locationId: Nullable<UUID>;
    locationName: Nullable<string>;
    note: Nullable<string>;
    /** Null until the planner publishes it; the person sees only published shifts. */
    publishedAt: Nullable<string>;
    /** Time off, waiting or agreed, covers the day: a warning for the planner, never a refusal. */
    isAway: boolean;
    /** A trip, waiting or agreed, covers the day: a warning too. */
    isOnTrip: boolean;
    /** The shift is in a live swap, which changing or removing it calls off. */
    isInSwap: boolean;
    /** The person said they cannot work then: a warning too. False when they said nothing about the day. */
    isOutsideAvailability: boolean;
}

/** A shift as the person working it sees it: always published. */
export interface HrMyShift {
    id: UUID;
    date: string;
    startTime: string;
    endTime: string;
    endsNextDay: boolean;
    minutes: number;
    locationName: Nullable<string>;
    note: Nullable<string>;
}

/** My published shifts over a stretch of days, earliest first. */
export interface HrMyShifts {
    from: string;
    to: string;
    shifts: HrMyShift[];
    /** Minutes over all the shifts in the stretch. */
    totalMinutes: number;
}

/** Somebody a planner plans shifts for. */
export interface HrRotaPerson {
    employeeId: UUID;
    name: string;
    jobTitle: Nullable<string>;
}

/** An office a shift can be at. */
export interface HrRotaLocation {
    id: UUID;
    name: string;
}

/**
 * The rota a manager, a team lead or their stand-in plans: the people whose time off they decide, and those people's
 * shifts over a stretch of days, published or not.
 */
export interface HrRota {
    from: string;
    to: string;
    people: HrRotaPerson[];
    locations: HrRotaLocation[];
    shifts: HrShift[];
    /** What the people say about the days of the stretch. A day nobody answered for is not in it. */
    availability: HrRotaAvailability[];
    /** Shifts in the stretch the people do not see yet. */
    unpublishedCount: number;
}

export interface HrSaveShiftRequest {
    employeeId: UUID;
    date: string;
    startTime: string;
    endTime: string;
    locationId?: Nullable<UUID>;
    note?: Nullable<string>;
}

/** Changes a shift; a published one stays published, and the person sees the change at once. */
export interface HrUpdateShiftRequest {
    date?: string;
    startTime?: string;
    endTime?: string;
    locationId?: Nullable<UUID>;
    note?: Nullable<string>;
}

/** Publishes every unpublished shift in a stretch of days for the people the planner plans. */
export interface HrPublishShiftsRequest {
    from: string;
    to: string;
}

export interface HrPublishShiftsResult {
    published: number;
}

/**
 * Copies one Monday-to-Sunday week's shifts onto another, unpublished. A shift that would overlap one already there,
 * fall on time off or after somebody leaves is skipped and counted.
 */
export interface HrCopyShiftsRequest {
    /** The Monday of the week to copy. */
    fromWeek: string;
    /** The Monday of the week to copy onto. */
    toWeek: string;
}

export interface HrCopyShiftsResult {
    copied: number;
    skipped: number;
}
