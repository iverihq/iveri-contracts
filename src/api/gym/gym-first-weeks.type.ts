import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymMediaImage } from './gym-common.type.js';
import type { GymResourceStatus } from './gym-resource-status.enum.js';

/** One thing the gym does with every newcomer, such as a tour of the club. */
export interface GymFirstStep {
    id: UUID;
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    /** Inactive ones are off the list: members and the desk no longer see them, and what was done is kept. */
    status: GymResourceStatus;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateGymFirstStepRequest {
    /** At most `GYM_FIRST_STEP_TITLE_MAX_LENGTH` characters in each language. */
    title: LocalizedText;
    /** At most `GYM_FIRST_STEP_DESCRIPTION_MAX_LENGTH` characters in each language. */
    description?: Nullable<LocalizedText>;
}

/** Only what is sent changes. */
export type UpdateGymFirstStepRequest = Partial<CreateGymFirstStepRequest> & { status?: GymResourceStatus };

/** Every step on the list, once each, in the order members read them. */
export interface OrderGymFirstStepsRequest {
    ids: UUID[];
}

/** A step as it stands for one member: asked for, done, both or neither. */
export interface GymMemberFirstStep {
    id: UUID;
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    /** When the member asked for it; stays after it was done. */
    askedAt: Nullable<IsoDateTime>;
    doneAt: Nullable<IsoDateTime>;
}

/** One member's first weeks, as the desk reads them. */
export interface GymMemberFirstWeeks {
    memberId: UUID;
    /** The last day they count as new, `YYYY-MM-DD` on their home branch's calendar, or null when they do not. */
    newUntil: Nullable<string>;
    steps: GymMemberFirstStep[];
}

/** The member's own first weeks. With nothing to show, `newUntil` is null and `steps` is empty. */
export interface GymMyFirstWeeks {
    newUntil: Nullable<string>;
    steps: GymMemberFirstStep[];
}

/** Somebody whose first membership here began in the last `GYM_NEWCOMER_DAYS` days. Worked out when read. */
export interface GymNewcomer {
    memberId: UUID;
    memberCode: string;
    displayName: string;
    phone: Nullable<string>;
    email: Nullable<string>;
    photo: Nullable<GymMediaImage>;
    homeBranchId: UUID;
    /** The day their first membership began, `YYYY-MM-DD`. */
    joinedOn: string;
    newUntil: string;
    /** How often they were let in since they joined. */
    visitCount: number;
    lastVisitAt: Nullable<IsoDateTime>;
    steps: GymMemberFirstStep[];
}

/** Whoever waits for something first, then who has not been in yet, then the newest. */
export interface GymNewcomersPage {
    items: GymNewcomer[];
    total: number;
    limit: number;
    offset: number;
}
