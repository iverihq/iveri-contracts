import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * What one shift of the desk leaves for the next, such as "The plumber comes at ten, let them into the boiler room".
 * Read by whoever works at the desk; members never see it.
 */
export interface GymDeskNote {
    id: UUID;
    branchId: UUID;
    /** Plain text; line breaks are kept. */
    body: string;
    /** Null when whoever wrote it is not on the gym's staff list. */
    authorName: Nullable<string>;
    createdAt: IsoDateTime;
    /** Null while it waits. */
    doneAt: Nullable<IsoDateTime>;
    doneByName: Nullable<string>;
}

/** One branch's book: what waits, the oldest first, and what was finished in the last days, the newest first. */
export interface GymDeskBook {
    open: GymDeskNote[];
    done: GymDeskNote[];
}

export interface CreateGymDeskNoteRequest {
    branchId: UUID;
    body: string;
}
