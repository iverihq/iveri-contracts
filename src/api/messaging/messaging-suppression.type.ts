import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingTenantScope } from './messaging-message.type.js';
import type { MessagingSuppressionSource } from './messaging-suppression-source.enum.js';

/** Somebody one company sends no marketing to. Codes and reminders still arrive. */
export interface MessagingSuppression {
    id: UUID;
    recipient: string;
    source: MessagingSuppressionSource;
    createdAt: IsoDateTime;
}

/** `GET /suppressions`. Newest first. */
export type MessagingSuppressionsPage = CursorPage<MessagingSuppression>;

/** `POST /suppressions`. Stopping somebody who is stopped changes nothing and answers the first record. */
export interface AddMessagingSuppressionRequest extends MessagingTenantScope {
    recipient: string;
    source: MessagingSuppressionSource;
}

/** `POST /suppressions/check`. Which of these numbers are stopped, for a campaign's preview. */
export interface CheckMessagingSuppressionsRequest extends MessagingTenantScope {
    recipients: string[];
}

export interface CheckedMessagingSuppressions {
    suppressed: string[];
}
