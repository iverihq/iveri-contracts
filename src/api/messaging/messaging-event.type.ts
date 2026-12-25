import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingEventType } from './messaging-event-type.enum.js';
import type { MessagingFailure } from './messaging-failure.enum.js';
import type { MessagingMessageStatus } from './messaging-message.enum.js';
import type { MessagingSenderNameState } from './messaging-sender-name.enum.js';

interface MessagingEventBase<TType extends MessagingEventType> {
    id: UUID;
    type: TType;
    tenantId: UUID;
    occurredAt: IsoDateTime;
}

/** Holds no number and no text: whoever needs them asks for the message. */
export interface MessagingMessageStatusChanged extends MessagingEventBase<MessagingEventType.MESSAGE_STATUS_CHANGED> {
    messageId: UUID;
    reference: Nullable<string>;
    status: MessagingMessageStatus;
    failureCode: Nullable<MessagingFailure>;
    isTest: boolean;
}

/** Names the record on the stop list, not the number. */
export interface MessagingSuppressionChanged extends MessagingEventBase<
    MessagingEventType.SUPPRESSION_ADDED | MessagingEventType.SUPPRESSION_REMOVED
> {
    suppressionId: UUID;
}

export interface MessagingSenderNameStateChanged extends MessagingEventBase<MessagingEventType.SENDER_NAME_STATE_CHANGED> {
    senderNameId: UUID;
    name: string;
    state: MessagingSenderNameState;
}

/** Names the record, not the number. */
export interface MessagingUnreachedNumberChanged extends MessagingEventBase<
    MessagingEventType.UNREACHED_NUMBER_ADDED | MessagingEventType.UNREACHED_NUMBER_REMOVED
> {
    unreachedNumberId: UUID;
}

export type MessagingEvent =
    | MessagingMessageStatusChanged
    | MessagingSuppressionChanged
    | MessagingSenderNameStateChanged
    | MessagingUnreachedNumberChanged;

/**
 * `GET /events?after=&limit=`, oldest first, for a product's server with `messaging:message:read-any`. `nextCursor` is
 * always the place to go on from, also when nothing is new, so a reader keeps it and never misses or repeats one.
 */
export type MessagingEventsPage = CursorPage<MessagingEvent>;
