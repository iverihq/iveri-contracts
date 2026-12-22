import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { RepeatKeySource } from './repeat-key-source.enum.js';

/** The longest a repeat is recognised after the first: seven days. */
export const MAX_REPEAT_WINDOW_HOURS = 168;

/** The longest header name or body path a repeat filter may name. */
export const MAX_REPEAT_FIELD_LENGTH = 200;

/** How many of an endpoint's latest stored webhooks a check looks at. */
export const REPEAT_CHECK_SAMPLE = 100;

/**
 * How an endpoint recognises a webhook sent again, so that it is passed on once.
 *
 * A repeat is stored and marked with {@link CaptureSummary.repeatOfCaptureId}, and goes to no destination. A request
 * the filter cannot judge (no such header, no such field, a body that is not JSON) is passed on as if there were none.
 */
export interface RepeatFilter {
    source: RepeatKeySource;

    /** The header's name or the body's path. Null for `whole-body`, and only then. */
    field: Nullable<string>;

    /**
     * How long after the first one a repeat is recognised, from 1 to {@link MAX_REPEAT_WINDOW_HOURS}. It runs from the
     * first request that was passed on; repeats do not extend it.
     */
    windowHours: number;
}

/** `POST /api/v1/endpoints/:endpointId/repeat-filter/check`. The filter to try, saved or not. */
export type CheckRepeatFilterBody = RepeatFilter;

/**
 * What a filter would have made of the endpoint's latest {@link REPEAT_CHECK_SAMPLE} stored webhooks, had each been
 * passed on. Nothing is written.
 *
 * Read it before turning a filter on: a field that is the same in every event holds nearly all of them back.
 */
export interface RepeatFilterCheck {
    /** Webhooks looked at. Handshakes and requests whose signature was refused are not among them. */
    looked: number;

    /** Of {@link looked}, how many hold a value to compare. The rest would be passed on. */
    withValue: number;

    /** Of {@link withValue}, how many would have been held back as a repeat of an earlier one. */
    repeats: number;

    /** When the oldest webhook looked at arrived. Null when there was none. */
    oldestReceivedAt: Nullable<IsoDateTime>;

    /** The newest repeat found and what it repeats, to look at both. Null when none was found. */
    example: Nullable<RepeatExample>;
}

export interface RepeatExample {
    captureId: UUID;
    repeatOfCaptureId: UUID;

    /** The value both carry, cut to 200 characters. Null for `whole-body`. */
    value: Nullable<string>;
}
