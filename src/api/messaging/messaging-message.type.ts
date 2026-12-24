import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingFailure } from './messaging-failure.enum.js';
import type { MessagingMessageKind, MessagingMessageStatus, MessagingTextEncoding } from './messaging-message.enum.js';
import type { MessagingOperator } from './messaging-operator.enum.js';
import type { MessagingRefusal } from './messaging-refusal.enum.js';

/**
 * Names the company a request acts for. Read only on a token of Iveri's operator workspace that holds the route's
 * `*-any` permission; anybody else who sends it is refused.
 */
export interface MessagingTenantScope {
    tenantId?: UUID;
}

/** `POST /messages`, with an `Idempotency-Key` header. A repeat with the same body answers the first message. */
export interface SendMessagingMessageRequest extends MessagingTenantScope {
    /** `5XX XX XX XX`, `995…` or `+995…`. Kept as `+995…`. */
    recipient: string;
    text: string;
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    /** An approved name. Omitted, the company's default one. */
    senderName?: string;
    /** What the message belongs to, in the caller's words: `campaign:<id>`. Counts and lists are asked for by it. */
    reference?: string;
    /** Marketing only: the caller holds a record that this person agreed. Without it the message is refused. */
    hasConsent?: boolean;
    /** Goes to nobody and costs nothing. Only to `MESSAGING_TEST_RECIPIENTS`. */
    isTest?: boolean;
    /** Not before this moment. Omitted, at once. */
    sendAt?: IsoDateTime;
    /**
     * Not after this moment: a reminder of a visit is of no use once the visit began. Later than now and than `sendAt`.
     * Passed, the message ends as `failed` with `MessagingFailure.TOO_LATE` and its credits come back.
     */
    sendBy?: IsoDateTime;
}

export interface MessagingMessage {
    id: UUID;
    kind: MessagingMessageKind;
    status: MessagingMessageStatus;
    /** Null once the message is past its retention window. The text is never answered. */
    recipient: Nullable<string>;
    senderName: Nullable<string>;
    reference: Nullable<string>;
    /** How many parts it took, which is what it cost. */
    partCount: number;
    /** Null until the operator of the number is known. */
    operator: Nullable<MessagingOperator>;
    isTest: boolean;
    /** Why it did not go or did not arrive, in a stable word. */
    failureCode: Nullable<MessagingFailure>;
    createdAt: IsoDateTime;
    /** The moment it waits for: the one it was asked for, or 10:00 for an advert at night. Null when it waits for none. */
    leavesAt: Nullable<IsoDateTime>;
    sentAt: Nullable<IsoDateTime>;
    /** When its last status was reached, once nothing changes it any more. */
    finishedAt: Nullable<IsoDateTime>;
}

export type MessagingMessagesPage = CursorPage<MessagingMessage>;

/** `GET /messages`. Newest first. */
export interface MessagingMessagesQuery extends MessagingTenantScope {
    reference?: string;
    /** Every reference that begins with this, so a product finds what one of its parts sent. */
    referencePrefix?: string;
    isTest?: boolean;
    status?: MessagingMessageStatus;
    kind?: MessagingMessageKind;
    from?: IsoDateTime;
    until?: IsoDateTime;
    after?: string;
    limit?: number;
}

/**
 * `POST /messages/search`, answered with the same page: the messages to one number. In the body, because servers log
 * addresses. A whole number only, so numbers cannot be fished for.
 */
export interface SearchMessagingMessagesRequest extends MessagingMessagesQuery {
    recipient: string;
}

/** One message of a batch, with a key of its own: repeating a batch sends nothing twice. */
export interface MessagingBatchItem {
    idempotencyKey: string;
    recipient: string;
    text: string;
    hasConsent?: boolean;
}

/** `POST /messages/batch`. Everything the messages share is said once. */
export interface SendMessagingBatchRequest extends MessagingTenantScope {
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    senderName?: string;
    reference?: string;
    isTest?: boolean;
    sendAt?: IsoDateTime;
    /** As for one message. */
    sendBy?: IsoDateTime;
    items: MessagingBatchItem[];
}

/** The answer for one message: either the message, or why it was not taken. In the order they were asked. */
export type MessagingBatchResult =
    | { idempotencyKey: string; message: MessagingMessage; refusal: null }
    | { idempotencyKey: string; message: null; refusal: MessagingRefusal };

export interface MessagingBatchAnswer {
    acceptedCount: number;
    refusedCount: number;
    results: MessagingBatchResult[];
}

/** `POST /messages/estimate`. Nothing is sent and nothing is charged. */
export interface EstimateMessagingRequest {
    text: string;
    recipientCount?: number;
}

export interface MessagingEstimate {
    encoding: MessagingTextEncoding;
    /** Places taken. A character such as `€` or `[` takes two in the GSM alphabet. */
    characterCount: number;
    /** Places left in the last part. */
    charactersLeft: number;
    partCount: number;
    /** Parts for one person times the people. */
    creditCount: number;
}

/** `GET /messages/counts?reference=`. Every status is present, nought included. */
export interface MessagingReferenceCounts {
    reference: string;
    total: number;
    byStatus: Record<MessagingMessageStatus, number>;
    creditsHeld: number;
    creditsSpent: number;
}

/** `POST /messages/cancel`. Only what is still queued stops. */
export interface CancelMessagingMessagesRequest extends MessagingTenantScope {
    reference: string;
}

export interface CancelledMessagingMessages {
    cancelledCount: number;
}

/**
 * `POST /messages/:id/cancel`, answered with the `MessagingMessage`, now `cancelled` and its credits back. Asked again it
 * answers the same. One that no longer waits is a 409, `MessagingRefusal.MESSAGE_LEFT`.
 */
export type CancelMessagingMessageRequest = MessagingTenantScope;

/** `GET /messages/month`. This calendar month in Tbilisi, without test messages. */
export interface MessagingMonth {
    /** `2026-12`. */
    month: string;
    /** Handed to an operator this month. What still waits or never left is not in it. */
    sentCount: number;
    /** What those cost. */
    creditsSpent: number;
}
