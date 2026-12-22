import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

/** The most hours without a webhook that may be asked for: thirty days. */
export const MAX_QUIET_AFTER_HOURS = 720;

/** How many of an endpoint's latest stored webhooks the longest gap is looked for in. */
export const LONGEST_GAP_SAMPLE = 5_000;

/**
 * `GET /api/v1/endpoints/:endpointId/longest-gap`: the longest an endpoint has gone without a webhook, among the latest
 * {@link LONGEST_GAP_SAMPLE} still stored. To choose `quietAfterHours` by.
 */
export interface EndpointLongestGap {
    /** Webhooks looked at. Handshakes and refused signatures are not among them. */
    looked: number;

    /** When the oldest of them arrived. Null when there was none. */
    oldestReceivedAt: Nullable<IsoDateTime>;

    /** The longest time between two of them. Null with fewer than two. */
    longest: Nullable<EndpointGap>;
}

export interface EndpointGap {
    from: IsoDateTime;
    until: IsoDateTime;
    seconds: number;
}
