import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrMyShift } from './hr-shift.type.js';

/**
 * A shift a planner needs somebody for, as the people they plan see it. Anybody who can work it says so; the planner
 * then gives it to one of them, and it becomes an ordinary published shift of theirs.
 */
export interface HrOpenShift extends HrMyShift {
    /** Who gives it. */
    plannerName: string;
    /** I said I can work it. */
    isAnswered: boolean;
    /** I have time off, waiting or agreed, on the day: a warning, never a refusal. */
    isAway: boolean;
    /** One of my published shifts covers some of the same hours, so I cannot say I can work it. */
    isBusy: boolean;
    /** I said I cannot work then: a reminder, never a refusal. */
    isOutsideAvailability: boolean;
}

/** The shifts somebody is needed for that I could work, soonest first. */
export interface HrOpenShifts {
    shifts: HrOpenShift[];
}

/** Somebody who said they can work an open shift, with what the planner weighs. */
export interface HrOpenShiftVolunteer {
    employeeId: UUID;
    name: string;
    jobTitle: Nullable<string>;
    answeredAt: IsoDateTime;
    /** Time off, waiting or agreed, covers the day. */
    isAway: boolean;
    /** They already have a shift, a draft included, in some of the same hours, so it cannot be given to them. */
    isBusy: boolean;
    /** They said earlier that they cannot work then. */
    isOutsideAvailability: boolean;
    /** Minutes they are already planned for in that Monday-to-Sunday week, drafts included. */
    weekMinutes: number;
}

/** An open shift as its planner sees it. */
export interface HrRotaOpenShift extends HrMyShift {
    locationId: Nullable<UUID>;
    /**
     * Until then only the people who said they can work at that time see it. Null when all of the planner's people do:
     * the time has come, nobody had said they can, the shift was too close to wait, or the planner asked everybody.
     */
    firstAskUntil: Nullable<IsoDateTime>;
    /** Who said they can work it, first to answer first. */
    volunteers: HrOpenShiftVolunteer[];
}

/** The open shifts I plan over a stretch of days that nobody has been given yet, soonest first. */
export interface HrRotaOpenShifts {
    from: string;
    to: string;
    shifts: HrRotaOpenShift[];
}

export interface HrSaveOpenShiftRequest {
    date: string;
    startTime: string;
    endTime: string;
    locationId?: Nullable<UUID>;
    note?: Nullable<string>;
}

export interface HrGiveOpenShiftRequest {
    /** One of the people who said they can work it. */
    employeeId: UUID;
    /**
     * Give it although they have time off that day. Without it that is refused as `swap-away`, so time off booked after
     * the planner looked is never overridden unseen.
     */
    acceptAway?: boolean;
}
