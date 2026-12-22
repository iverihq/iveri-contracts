import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrAvailabilityKind } from './hr-availability-kind.enum.js';
import type { HrMyShift } from './hr-shift.type.js';

export const HR_AVAILABILITY_REASON_MAX_LENGTH = 200;

/**
 * What somebody says about one day, in the company's own wall-clock time. It is a wish for the planner to weigh and
 * refuses no shift. A shift belongs to the day it starts, so the answer for that day is the one it is held against.
 */
export interface HrAvailabilityAnswer {
    kind: HrAvailabilityKind;
    /** `HH:mm`, only for `hours`. */
    startTime: Nullable<string>;
    /** `HH:mm`, only for `hours`; at or before `startTime` means the next morning. */
    endTime: Nullable<string>;
    endsNextDay: boolean;
    /** Never asked for. Only the person and whoever plans them read it. */
    reason: Nullable<string>;
}

/** What somebody says about every Monday, every Tuesday and so on. A weekday not in the list has not been answered. */
export interface HrUsualAvailability extends HrAvailabilityAnswer {
    /** 1 for Monday to 7 for Sunday. */
    weekday: number;
}

/** What somebody says about one date, which counts instead of that weekday's usual answer. */
export interface HrAvailabilityDate extends HrAvailabilityAnswer {
    date: string;
}

/** When I can work. */
export interface HrMyAvailability {
    /** Monday first. */
    usual: HrUsualAvailability[];
    /** From today on, soonest first. */
    dates: HrAvailabilityDate[];
    /** My published shifts from today on that fall outside what I say. Saying it changes no shift. */
    shiftsOutside: HrMyShift[];
}

export interface HrSaveAvailabilityAnswer {
    kind: HrAvailabilityKind;
    /** Needed for `hours`, refused for anything else. */
    startTime?: Nullable<string>;
    endTime?: Nullable<string>;
    reason?: Nullable<string>;
}

export interface HrSaveUsualAvailabilityDay extends HrSaveAvailabilityAnswer {
    weekday: number;
}

/** Replaces the whole usual week; a weekday left out is one nothing is said about. */
export interface HrSaveUsualAvailabilityRequest {
    days: HrSaveUsualAvailabilityDay[];
}

/** What one of a planner's people says about one day of the rota, with the usual week and the single dates put together. */
export interface HrRotaAvailability extends HrAvailabilityAnswer {
    employeeId: UUID;
    date: string;
    /** It comes from their usual week, not from an answer about this date. */
    isUsual: boolean;
}
