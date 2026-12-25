import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingTenantScope } from './messaging-message.type.js';

/** When a number counts as one that is not reached any more. */
export const MESSAGING_UNREACHED = Object.freeze({
    /** Reports in a row that a message did not arrive. */
    misses: 3,
    /** Between the first and the last of them, so that a phone switched off for a holiday is not one. */
    days: 14,
    /** After so long without another miss it is forgotten: operators give old numbers to new people. */
    forgetAfterDays: 365,
});

/**
 * A number one company's messages have stopped arriving at, by the operator's own reports. Any message that arrives ends it.
 * It refuses nothing by itself: a product decides whom it leaves out. No company learns what another one's messages showed.
 *
 * `GET /unreached-numbers/:id?tenantId=` answers an ended record too, because the feed of events names only its id.
 */
export interface MessagingUnreachedNumber {
    id: UUID;
    recipient: string;
    missCount: number;
    firstMissedAt: IsoDateTime;
    lastMissedAt: IsoDateTime;
    isEnded: boolean;
}

/**
 * `POST /unreached-numbers/try-again`. Messages have to fail as often once more before a number counts again. Without `ids`,
 * all of the company's.
 */
export interface TryMessagingUnreachedNumbersRequest extends MessagingTenantScope {
    /** At most `MESSAGING_LIMITS.reachNumbers`. One that has ended, or is not the company's, is passed over. */
    ids?: UUID[];
}

export interface TriedMessagingUnreachedNumbers {
    numberCount: number;
}
