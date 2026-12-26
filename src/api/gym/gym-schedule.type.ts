import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymBookingStatus } from './gym-booking-status.enum.js';
import type { GymClassNote } from './gym-class-note.type.js';
import type { GymMediaImage } from './gym-common.type.js';
import type { GymResourceStatus } from './gym-resource-status.enum.js';
import type { GymSessionCancelledBy } from './gym-session-cancelled-by.enum.js';
import type { GymSessionKind } from './gym-session-kind.enum.js';
import type { GymSessionStatus } from './gym-session-status.enum.js';

/** "Tuesdays at 18:00 in Studio 2 with this trainer", in the branch's own wall-clock time. */
export interface GymClassTemplate {
    id: UUID;
    branchId: UUID;
    roomId: Nullable<UUID>;
    classTypeId: UUID;
    className: LocalizedText;
    trainerId: UUID;
    trainerName: string;
    dayOfWeek: number;
    startTime: string;
    durationMinutes: number;
    capacity: number;
    validFrom: string;
    validUntil: Nullable<string>;
    status: GymResourceStatus;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateGymClassTemplateRequest {
    branchId: UUID;
    roomId?: Nullable<UUID>;
    classTypeId: UUID;
    trainerId: UUID;
    dayOfWeek: number;
    startTime: string;
    durationMinutes?: number;
    capacity?: number;
    validFrom: string;
    validUntil?: Nullable<string>;
}

export type UpdateGymClassTemplateRequest = Partial<Omit<CreateGymClassTemplateRequest, 'branchId'>> & {
    status?: GymResourceStatus;
};

/** One dated occurrence: a class with many places, or personal training with one. */
export interface GymSession {
    id: UUID;
    kind: GymSessionKind;
    branchId: UUID;
    roomId: Nullable<UUID>;
    roomName: Nullable<LocalizedText>;
    classTypeId: Nullable<UUID>;
    className: Nullable<LocalizedText>;
    color: Nullable<string>;
    trainerId: UUID;
    trainerName: string;
    trainerPhoto: Nullable<GymMediaImage>;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    capacity: number;
    /** The room lets members choose their numbered place; always false for personal training. */
    placeChoice: boolean;
    /** The room's places per row, to draw it as a grid; null draws a plain list. */
    placeColumns: Nullable<number>;
    bookedCount: number;
    waitlistCount: number;
    status: GymSessionStatus;
    /**
     * What a person typed when calling the session off. Null when nobody did, as when its one place was given up.
     * For staff only: it never reaches a member. What members read is `reasonForMembers`.
     */
    cancelReason: Nullable<string>;
    /**
     * What everybody who was booked on a called-off class, or waited for it, reads about it. Null when the gym wrote
     * nothing for them, on personal training, and on a session still on.
     */
    reasonForMembers: Nullable<LocalizedText>;
    /**
     * Who gave up a personal session's one place, which called it off. Null on a session still on and on one the gym
     * called off as a whole, which carries `cancelReason`. Clients translate it; they never match reason text.
     */
    cancelledBy: Nullable<GymSessionCancelledBy>;
    templateId: Nullable<UUID>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface GymBooking {
    id: UUID;
    sessionId: UUID;
    memberId: UUID;
    memberName: string;
    memberPhoto: Nullable<GymMediaImage>;
    status: GymBookingStatus;
    /** Null while waitlisted or once given up. */
    spotNumber: Nullable<number>;
    /** Null unless waitlisted. 1 is next. */
    waitlistPosition: Nullable<number>;
    membershipId: UUID;
    /**
     * The Baasi conversation between this member and the session's trainer, on a personal session only and only
     * for the trainer asking: null for a class, for a desk employee who is not that trainer, and before one is open.
     */
    chatConversationId: Nullable<UUID>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** A booking seen from the member's side, for their page in the panel. */
export interface GymMemberBooking {
    id: UUID;
    status: GymBookingStatus;
    spotNumber: Nullable<number>;
    waitlistPosition: Nullable<number>;
    session: GymSession;
}

export interface GymSessionDetail extends GymSession {
    bookings: GymBooking[];
    /** What everybody booked on it is told; null when nothing is. */
    note: Nullable<GymClassNote>;
}

export interface CreateGymSessionRequest {
    branchId: UUID;
    roomId?: Nullable<UUID>;
    classTypeId: UUID;
    trainerId: UUID;
    startsAt: IsoDateTime;
    durationMinutes?: number;
    capacity?: number;
}

export interface UpdateGymSessionRequest {
    roomId?: Nullable<UUID>;
    trainerId?: UUID;
    capacity?: number;
}

export interface CancelGymSessionRequest {
    /** For staff only. */
    reason: string;
    /**
     * For everybody booked or waiting, with their booking and in the email. Only a class takes one. Up to
     * `GYM_REASON_FOR_MEMBERS_MAX_LENGTH` in each language; left out or null: they read only that it was called off.
     */
    reasonForMembers?: Nullable<LocalizedText>;
}

/** `PUT /sessions/:id/reason-for-members`, on a class already called off. No message is sent again. */
export interface WriteGymReasonForMembersRequest {
    /** Replaces what is there; null takes it off. */
    reasonForMembers: Nullable<LocalizedText>;
}

export interface CreateGymPersonalSessionRequest {
    branchId: UUID;
    trainerId: UUID;
    memberId: UUID;
    startsAt: IsoDateTime;
    durationMinutes?: number;
    roomId?: Nullable<UUID>;
}

export interface CreateGymBookingRequest {
    memberId: UUID;
    /**
     * The place to give, where the room lets members choose (`placeChoice`). Omitted, the lowest free place is given.
     * A place somebody holds is refused with `GymRefusal.PLACE_TAKEN`.
     */
    spotNumber?: number;
}

/** A member taking a place in a class. Both fields are optional; a body is not needed at all. */
export interface BookMyGymSessionRequest {
    /** As `CreateGymBookingRequest.spotNumber`; ignored where the room gives places itself. */
    spotNumber?: number;
}

/** Moving a confirmed place to another free one in the same class, before it starts. */
export interface MoveGymBookingPlaceRequest {
    spotNumber: number;
}

/**
 * Which places of a class are taken, for a member choosing one. It names nobody: only the numbers, and which one is the
 * reader's own.
 */
export interface GymSessionPlaces {
    sessionId: UUID;
    placeChoice: boolean;
    capacity: number;
    placeColumns: Nullable<number>;
    /** Every place held by somebody else, ascending. */
    takenSpotNumbers: number[];
    /** The reader's own place, or null when they hold none. */
    mySpotNumber: Nullable<number>;
}

export interface SetGymAttendanceRequest {
    status: GymBookingStatus.ATTENDED | GymBookingStatus.NO_SHOW;
}

/** A free time with a trainer. */
export interface GymPersonalSlot {
    trainerId: UUID;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
}
