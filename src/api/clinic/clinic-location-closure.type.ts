import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { LocalizedText } from './localized-text.type.js';

/**
 * Days a branch is closed, a public holiday say. `startsOn` and `endsOn` are calendar days (`YYYY-MM-DD`), both
 * included, read in the branch's own zone. Nothing can be booked or moved onto them, by a client or at the desk.
 */
export interface ClinicLocationClosure {
    id: UUID;
    locationId: UUID;
    startsOn: string;
    endsOn: string;
    /** What a visitor reads beside the dates, such as "New Year". Null says only that the branch is closed. */
    reason: Nullable<LocalizedText>;
    /** Visits still booked or checked in on these days. Closing does not move them; the desk does. */
    bookedVisitCount: number;
    createdAt: IsoDateTime;
}

export interface CreateClinicLocationClosureRequest {
    startsOn: string;
    endsOn: string;
    reason?: Nullable<LocalizedText>;
}

/** A closure as a visitor reads it. */
export interface PublicBranchClosure {
    startsOn: string;
    endsOn: string;
    reason: Nullable<LocalizedText>;
}
