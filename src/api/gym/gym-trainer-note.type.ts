import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * A dated note a trainer wrote about a member's progress, as the gym's staff read it.
 *
 * Notes are not a secret file: the member reads every note written about them (`GymMyTrainerNote`), so nothing is
 * kept about a person that they cannot see. Plain text, at most 2000 characters, line breaks kept.
 */
export interface GymTrainerNote {
    id: UUID;
    memberId: UUID;
    /** The staff member who wrote it. */
    trainerId: UUID;
    trainerName: string;
    body: string;
    /** True when the caller wrote it, so may change or remove it. */
    writtenByMe: boolean;
    createdAt: IsoDateTime;
    /** When the text was last changed, or null when it reads as first written. No earlier wording is kept. */
    editedAt: Nullable<IsoDateTime>;
}

/** A member's notes, newest first, and whether the caller may add one. */
export interface GymTrainerNotes {
    notes: GymTrainerNote[];
    /**
     * Whether the caller may write about this member: an active trainer of the gym who has a personal session with
     * them (booked, attended or missed, past or upcoming).
     */
    canWrite: boolean;
}

/** Writing or rewriting a note. Plain text, at most 2000 characters, not blank. */
export interface SaveGymTrainerNoteRequest {
    body: string;
}

/** A note as the member it is about reads it, read-only. */
export interface GymMyTrainerNote {
    id: UUID;
    trainerName: string;
    body: string;
    createdAt: IsoDateTime;
    editedAt: Nullable<IsoDateTime>;
}
