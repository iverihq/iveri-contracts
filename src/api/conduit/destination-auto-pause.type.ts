import type { IsoDateTime } from '../../type/iso-date-time.type.js';

/** How many failures in a row may be asked for before a destination pauses itself. */
export const MIN_AUTO_PAUSE_FAILURES = 2;
export const MAX_AUTO_PAUSE_FAILURES = 20;

/** What a panel offers first. */
export const DEFAULT_AUTO_PAUSE_FAILURES = 3;

/**
 * A destination that pauses itself while its receiver is down, asks with one waiting delivery at growing intervals
 * whether it is back, and resumes itself when it answers.
 *
 * Down means no answer in time, no connection, a 5xx, or a 408, 425 or 429. Any other answer shows a receiver that is up.
 */
export interface DestinationAutoPause {
    /** Failures in a row that pause it, from {@link MIN_AUTO_PAUSE_FAILURES} to {@link MAX_AUTO_PAUSE_FAILURES}. */
    afterFailures: number;

    /** Held deliveries due per minute once it is back, from 1 to `MAX_RESUME_PER_MINUTE`. */
    resumePerMinute: number;
}

/** A pause Conduit began and will end. */
export interface AutomaticPause {
    /** How many times it has asked whether the receiver is back. */
    checks: number;

    /** When it asks next, if a delivery is waiting then; otherwise with the first one that arrives. */
    nextCheckAt: IsoDateTime;
}
