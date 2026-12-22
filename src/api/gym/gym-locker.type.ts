import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymResourceStatus } from './gym-resource-status.enum.js';

/** Who has a locker now, and until when. */
export interface GymLockerAssignment {
    id: UUID;
    memberId: UUID;
    memberName: string;
    /** `YYYY-MM-DD`, on the branch's calendar. */
    startsOn: string;
    /** `YYYY-MM-DD`, the last day it is theirs. */
    endsOn: string;
    /** The last day has passed and the locker has not been taken back. */
    isOverdue: boolean;
}

/** One locker at a branch, as the desk sees it. */
export interface GymLocker {
    id: UUID;
    branchId: UUID;
    /** What is written on the door. Unique at the branch. */
    label: string;
    /** Where it stands, such as a changing room, in the gym's own words. */
    area: Nullable<LocalizedText>;
    /** `inactive` is out of use: it is kept on the list and given to nobody. */
    status: GymResourceStatus;
    /** Null while it is free. */
    assignment: Nullable<GymLockerAssignment>;
    /** Who had it last, for something found inside. Null when nobody did, or it is long ago. */
    lastReturned: Nullable<GymLockerLastReturned>;
}

export interface GymLockerLastReturned {
    memberId: UUID;
    memberName: string;
    returnedAt: IsoDateTime;
}

/** Several at once, because a changing room has a wall of them. */
export interface CreateGymLockersRequest {
    branchId: UUID;
    /** At most `GYM_LOCKER_MAX_ADDED_AT_ONCE`, each different. */
    labels: string[];
    area?: Nullable<LocalizedText>;
}

export interface UpdateGymLockerRequest {
    label?: string;
    area?: Nullable<LocalizedText>;
    status?: GymResourceStatus;
}

export interface GiveGymLockerRequest {
    memberId: UUID;
    /** `YYYY-MM-DD`, today or later on the branch's calendar, at most `GYM_LOCKER_MAX_DAYS` ahead. */
    endsOn: string;
}

export interface ExtendGymLockerRequest {
    endsOn: string;
}

/** A locker somebody has now, as they or the desk's member page see it. */
export interface GymMemberLocker {
    /** The id of the assignment. */
    id: UUID;
    lockerId: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    label: string;
    area: Nullable<LocalizedText>;
    startsOn: string;
    endsOn: string;
    /** Whole days left on the branch's calendar: 0 on the last day, negative once overdue. */
    daysLeft: number;
}
