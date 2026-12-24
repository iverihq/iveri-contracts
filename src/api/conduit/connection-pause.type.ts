import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { Connection } from './connection.type.js';

/** Who is holding what goes out through a connection, since when and why. */
export interface ConnectionPause {
    pausedAt: IsoDateTime;

    /** Null when a service paused it. */
    pausedByUserId: Nullable<UUID>;

    reason: Nullable<string>;
}

/**
 * `POST /api/v1/connections/:id/pause`. Answers the {@link Connection}.
 *
 * Holds what is sent through it: a dispatch is still accepted with a `202` and queued, none is sent, none uses up an
 * attempt and none is lost. What people send through their own connections under the same key is held with it. A fetch
 * and a check of the credentials are not dispatches and still go out.
 *
 * Pausing a paused one changes nothing, its reason included. A person's own connection is refused
 * (`ConnectionRefusalReason.PERSONAL`).
 */
export interface PauseConnectionBody {
    /** At most `MAX_PAUSE_REASON_LENGTH` characters. */
    reason?: Nullable<string>;
}

/**
 * `POST /api/v1/connections/:id/resume`.
 *
 * What was held goes out oldest first at the pace given, never faster than the connector's own rate limit. New
 * dispatches are sent as they arrive, beside it.
 */
export interface ResumeConnectionBody {
    /** Held dispatches due per minute, from 1 to `MAX_RESUME_PER_MINUTE`. */
    perMinute: number;
}

export interface ResumeConnectionResult {
    connection: Connection;

    /** Dispatches that were waiting and are now due, one after another. Zero when it was not paused. */
    released: number;

    /** When the last of them is due. Null when none was waiting. */
    lastDueAt: Nullable<IsoDateTime>;
}

/** One paused connection and what waits for it, people's own connections under its key included. */
export interface HeldDispatchesGroup {
    connectionId: UUID;
    connectionName: string;
    pausedAt: IsoDateTime;

    /** Dispatches waiting for it to be resumed. Zero when nothing was sent since. */
    count: number;

    /** When the oldest of them was accepted. Null when there are none. */
    oldestCreatedAt: Nullable<IsoDateTime>;
}

/** `GET /api/v1/dispatches/held`. One row per paused connection, the longest paused first. */
export interface HeldDispatchesGroupsList {
    items: HeldDispatchesGroup[];
}
