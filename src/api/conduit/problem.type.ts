import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ConduitProblemAlertMoment } from './problem-alert-moment.enum.js';
import type { ConduitProblemKind } from './problem-kind.enum.js';

/** One stretch of time in which something was wrong with one destination, connection or endpoint. */
export interface ConduitProblem {
    id: UUID;
    kind: ConduitProblemKind;

    /** The destination, connection or endpoint, as {@link kind} says. It may have been deleted since. */
    subjectId: UUID;

    /** Its name when the problem began. */
    subjectName: string;

    startedAt: IsoDateTime;

    /** Null while it lasts. */
    endedAt: Nullable<IsoDateTime>;

    /**
     * The most that waited at once: deliveries held, or deliveries or sends that failed. Null for a silent endpoint,
     * where nothing waits.
     */
    peakCount: Nullable<number>;
}

/** `GET /api/v1/problems`: those that last first, then the latest to begin. */
export interface ConduitProblemsQuery {
    /** Only those that last, or only those that are over. Omitted, both. */
    isOpen?: boolean;
    kind?: ConduitProblemKind;
    limit?: number;

    /** `nextCursor` of the page before. */
    after?: string;
}

export type ConduitProblemsPage = CursorPage<ConduitProblem>;

/** `GET` and `PUT /api/v1/problems/alert`: where Conduit says that a problem began or ended. */
export interface ConduitProblemAlert {
    /** Null when nobody is told. */
    destinationId: Nullable<UUID>;

    /** What became of the latest one. Null when none was sent yet. */
    last: Nullable<ConduitProblemAlertAttempt>;
}

export interface UpdateConduitProblemAlertBody {
    /** One of the workspace's active destinations, or `null` to tell nobody. */
    destinationId: Nullable<UUID>;
}

export interface ConduitProblemAlertAttempt {
    moment: ConduitProblemAlertMoment;
    problemId: UUID;
    at: IsoDateTime;

    /** Whether the receiver answered 2xx. While false and {@link isGivenUp} is false, it is tried again. */
    isDelivered: boolean;
    isGivenUp: boolean;

    /** Null when no answer arrived. */
    responseStatus: Nullable<number>;
}

/**
 * What the chosen destination is sent, as JSON, with the destination's own headers and signature.
 *
 * It arrives at least once. {@link id} is the same each time, so a receiver can tell a repeat.
 */
export interface ConduitProblemAlertMessage {
    /** One per problem and moment. Also sent as the `idempotency-key` header. */
    id: string;
    type: `conduit.problem.${ConduitProblemAlertMoment}`;

    /** One English sentence, under the name team chats read, so an incoming-webhook address of one works as it is. */
    text: string;
    problem: ConduitProblem;
}
