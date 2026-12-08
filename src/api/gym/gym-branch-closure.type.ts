import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymSessionKind } from './gym-session-kind.enum.js';

/**
 * A session still on during a closure. Closing days calls nothing off by itself: the desk calls each one off, which tells
 * the members booked on it.
 */
export interface GymBranchClosureSession {
    id: UUID;
    kind: GymSessionKind;
    /** The class's name, or null for personal training. */
    className: Nullable<LocalizedText>;
    trainerName: string;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    bookedCount: number;
}

/**
 * Days a branch is closed, such as a public holiday: calendar days in the branch's zone, both included. Nothing new can
 * be put on the timetable or booked on them, by members or by the desk.
 */
export interface GymBranchClosure {
    id: UUID;
    branchId: UUID;
    /** `YYYY-MM-DD`, the first closed day. */
    startsOn: string;
    /** `YYYY-MM-DD`, the last closed day. */
    endsOn: string;
    /** What a member reads beside the dates, such as "New Year". Null says only that the branch is closed. */
    reason: Nullable<LocalizedText>;
    /** Sessions still scheduled on these days, earliest first. */
    sessionsOnDays: GymBranchClosureSession[];
    createdAt: IsoDateTime;
}

export interface CreateGymBranchClosureRequest {
    startsOn: string;
    endsOn: string;
    reason?: Nullable<LocalizedText>;
}

/** A closure as a member or a visitor reads it. */
export interface PublicGymBranchClosure {
    startsOn: string;
    endsOn: string;
    reason: Nullable<LocalizedText>;
}
