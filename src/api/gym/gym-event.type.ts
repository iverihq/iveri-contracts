import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymEventStatus } from './gym-event-status.enum.js';

/**
 * Something the gym holds once, such as an open day or a run in the park, that members put their name down for. It is
 * free and uses nothing of a membership.
 */
export interface GymEvent {
    id: UUID;
    /** The branch that holds it. Its times are read on this branch's clock, wherever people meet. */
    branchId: UUID;
    title: LocalizedText;
    /** Plain text; line breaks are kept. */
    description: Nullable<LocalizedText>;
    /** Where people meet, in the gym's own words. Null is the branch itself. */
    place: Nullable<LocalizedText>;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    /** Null takes as many as come. */
    places: Nullable<number>;
    /** How many have signed up. */
    signedUp: number;
    status: GymEventStatus;
    /** Why it was called off, when the gym said. Members read it. */
    calledOffReason: Nullable<LocalizedText>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface GymEventsPage {
    items: GymEvent[];
    total: number;
    limit: number;
    offset: number;
}

export interface CreateGymEventRequest {
    branchId: UUID;
    title: LocalizedText;
    description?: Nullable<LocalizedText>;
    place?: Nullable<LocalizedText>;
    /** Still to come, at most `GYM_EVENT_MAX_DAYS_AHEAD` days ahead. */
    startsAt: IsoDateTime;
    /** After the start, at most `GYM_EVENT_MAX_HOURS` hours later. */
    endsAt: IsoDateTime;
    places?: Nullable<number>;
}

/**
 * Only what is sent changes. A new time, branch or meeting place is emailed to everybody signed up. Once it has begun
 * only the title and the description can change.
 */
export interface UpdateGymEventRequest {
    branchId?: UUID;
    title?: LocalizedText;
    description?: Nullable<LocalizedText>;
    place?: Nullable<LocalizedText>;
    startsAt?: IsoDateTime;
    endsAt?: IsoDateTime;
    places?: Nullable<number>;
}

/** Everybody signed up is emailed. */
export interface CallOffGymEventRequest {
    reason?: Nullable<LocalizedText>;
}

/** One name on the list, as the desk reads it. */
export interface GymEventSignUp {
    memberId: UUID;
    memberName: string;
    signedUpAt: IsoDateTime;
}

/** An event as a member reads it. It says how many places are left, never who has the others. */
export interface GymMyEvent {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    place: Nullable<LocalizedText>;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    /** Null takes as many as come. */
    places: Nullable<number>;
    /** Null when it takes as many as come. */
    freePlaces: Nullable<number>;
    status: GymEventStatus;
    /** The member's name is down for it. True on a called off one, which only they still see. */
    isSignedUp: boolean;
    calledOffReason: Nullable<LocalizedText>;
}

/** An event as anybody reads it, upcoming or under way. */
export interface PublicGymEvent {
    id: UUID;
    branchId: UUID;
    title: LocalizedText;
    description: Nullable<LocalizedText>;
    place: Nullable<LocalizedText>;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    status: GymEventStatus.UPCOMING | GymEventStatus.UNDER_WAY;
    isFull: boolean;
}
