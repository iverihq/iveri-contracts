import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * One member of the firm covers the clients of an accountant who is away, from a first to a last day of the firm's own
 * calendar, both included. The clients stay the absent accountant's, and it ends by itself.
 */
export interface FinanceCrmStandIn {
    id: UUID;
    absentUserId: UUID;
    standInUserId: UUID;
    firstDay: string;
    lastDay: string;

    /** False while its first day is still to come. */
    isCurrent: boolean;

    /** Null when that person's account is gone. */
    createdByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

/** `GET /stand-ins`: the current ones and those to come, by first day. One that is over is not in it. */
export interface FinanceCrmStandIns {
    /** The firm's day now. */
    today: string;
    items: FinanceCrmStandIn[];
}

/** `POST /stand-ins`. Changing one is ending it and setting another. */
export interface CreateFinanceCrmStandInBody {
    absentUserId: UUID;
    standInUserId: UUID;

    /** Today or later. */
    firstDay: string;
    lastDay: string;
}

/** Who stands in now for the accountant of a client, and through which day. */
export interface FinanceCrmStandInNow {
    userId: UUID;
    lastDay: string;
}

/** Whom the caller stands in for now, and through which day. */
export interface FinanceCrmStandingInFor {
    absentUserId: UUID;
    lastDay: string;
}
