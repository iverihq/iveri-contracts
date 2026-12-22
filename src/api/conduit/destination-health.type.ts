import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DestinationHealthState } from './destination-health-state.enum.js';

/** The windows health can be asked for, in hours: a day or a week. */
export const DESTINATION_HEALTH_WINDOW_HOURS = [24, 168] as const;

export type DestinationHealthWindowHours = (typeof DESTINATION_HEALTH_WINDOW_HOURS)[number];

/** Query for both health routes. Defaults to 24. */
export interface DestinationHealthQuery {
    windowHours?: DestinationHealthWindowHours;
}

/**
 * How one destination answered over the window.
 *
 * Counted in **attempts**, not deliveries: one that got through on its third try is two failures and a success, which
 * is what the receiver was like. Replays by hand and test requests are not attempts.
 */
export interface DestinationHealth {
    destinationId: UUID;
    state: DestinationHealthState;
    attempts: number;

    /** Of {@link attempts}, how many got no answer or one that was not 2xx. */
    failed: number;

    /** The middle answering time of the attempts that got any answer. Null when none did. */
    medianMs: Nullable<number>;

    /** Nineteen of twenty answers came at least this fast. Null when none came. */
    p95Ms: Nullable<number>;

    /** Within the window. */
    lastSucceededAt: Nullable<IsoDateTime>;

    /** Within the window. */
    lastFailedAt: Nullable<IsoDateTime>;

    /** When the run of failures it is in began, no earlier than the window. Set only while `failing`. */
    failingSince: Nullable<IsoDateTime>;
}

/** `GET /api/v1/deliveries/destination-health`. */
export interface DestinationsHealth {
    windowHours: DestinationHealthWindowHours;

    /** One per destination that had an attempt in the window. One that is not listed had none. */
    items: DestinationHealth[];
}

/** `GET /api/v1/deliveries/destination-health/:destinationId`. */
export interface DestinationHealthDetail extends DestinationHealth {
    windowHours: DestinationHealthWindowHours;

    /** How many hours one of {@link periods} covers: 1 over a day, 6 over a week. */
    periodHours: number;

    /** The whole window in equal parts, oldest first, the empty ones included. */
    periods: DestinationHealthPeriod[];

    /** What the failures were, the most frequent first, at most five. */
    failures: DestinationFailure[];
}

export interface DestinationHealthPeriod {
    from: IsoDateTime;
    succeeded: number;
    failed: number;
}

/** Failed attempts that went the same way. */
export interface DestinationFailure {
    /** Null when no answer arrived. See {@link errorMessage}. */
    responseStatus: Nullable<number>;

    /** Why no answer arrived. Null when one did. */
    errorMessage: Nullable<string>;

    count: number;
    lastAt: IsoDateTime;
}
