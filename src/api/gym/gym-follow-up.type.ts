import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymMediaImage } from './gym-common.type.js';
import type { GymFollowUpOutcome } from './gym-follow-up-outcome.enum.js';

/**
 * One recorded contact with a member who stopped coming: who at the gym called or wrote, how it went and what was
 * said. Added and never changed, so two people at the desk see the same history.
 */
export interface GymFollowUp {
    id: UUID;
    memberId: UUID;
    outcome: GymFollowUpOutcome;
    note: Nullable<string>;
    /**
     * The staff member who recorded it, as the gym's staff list names them now, or null when the person has no row
     * there (an owner who never added themselves, say).
     */
    staffName: Nullable<string>;
    /** True when the caller recorded it, so a client can say "you". */
    recordedByMe: boolean;
    createdAt: IsoDateTime;
}

export interface RecordGymFollowUpRequest {
    outcome: GymFollowUpOutcome;
    /** Plain text, at most `GYM_FOLLOW_UP_NOTE_MAX_LENGTH` characters (see `gym-follow-up.constant.ts`); blank is stored as none. */
    note?: Nullable<string>;
}

/**
 * A member with a membership current today, not frozen today, who has not been through the door for a while.
 * Computed as of the request, never stored: they leave the list the moment they come in again.
 */
export interface GymAwayMember {
    memberId: UUID;
    memberCode: string;
    displayName: string;
    phone: Nullable<string>;
    email: Nullable<string>;
    photo: Nullable<GymMediaImage>;
    homeBranchId: UUID;
    membershipName: LocalizedText;
    membershipEndsOn: string;
    /** Their last admitted visit, or null when they never came. */
    lastVisitAt: Nullable<IsoDateTime>;
    /**
     * Whole days since the later of their last visit and the day their current membership started, so somebody who has
     * just renewed after a break is not counted as away for the break.
     */
    daysAway: number;
    lastFollowUp: Nullable<GymFollowUp>;
    followUpCount: number;
}

export interface GymAwayMembersPage {
    items: GymAwayMember[];
    total: number;
    limit: number;
    offset: number;
    /** The threshold the list was read with. */
    days: number;
}
