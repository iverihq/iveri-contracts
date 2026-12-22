import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { MessagingTenantScope } from './messaging-message.type.js';

/** `GET /standing?tenantId=`. Whether a company may send. Staff's reason is their own note and is not here. */
export interface MessagingCompanyStanding {
    isSuspended: boolean;
    suspendedAt: Nullable<IsoDateTime>;
}

/** `POST /messages/reach`, at most `MESSAGING_LIMITS.reachNumbers`. Sends and keeps nothing. */
export interface CheckMessagingReachRequest extends MessagingTenantScope {
    recipients: string[];
}

export interface CheckedMessagingReach {
    /** Numbers no open route reaches now. */
    notReached: string[];
}
