import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ScheduledReplyHeldReason } from './scheduled-reply-held-reason.enum.js';
import type { ScheduledReplyStatus } from './scheduled-reply-status.enum.js';

/** How far ahead a reply may be scheduled. */
export const SCHEDULED_REPLY_MAX_DAYS = 30;

/** How many replies may wait in one conversation, held ones included. */
export const SCHEDULED_REPLY_MAX_PER_CONVERSATION = 10;

/** The longest text a scheduled reply may hold. */
export const SCHEDULED_REPLY_MAX_LENGTH = 4_000;

/**
 * A reply an agent wrote to be sent later.
 *
 * **Not a `Message` until it goes out**, and it is gone from here once it has: it is in no thread, search or answer time.
 */
export interface ScheduledReply {
    id: UUID;
    conversationId: UUID;

    /** Who wrote it, and in whose name it goes out. */
    authorUserId: UUID;

    text: string;
    sendAt: IsoDateTime;
    status: ScheduledReplyStatus;

    /** Set while `held`. */
    heldReason: Nullable<ScheduledReplyHeldReason>;

    /** Whether a message from the customer before `sendAt` holds it. A rating of 3 or more is not such a message. */
    holdIfCustomerWrites: boolean;

    /** It is going out right now, so it cannot be changed, removed or sent by hand (`scheduled-reply-sending`). */
    isSending: boolean;

    createdAt: IsoDateTime;
}

/** `GET /api/v1/conversations/:id/scheduled-replies`, the soonest first. */
export interface ScheduledReplies {
    items: ScheduledReply[];

    /** The company's IANA time zone, for showing the moments. */
    timeZone: string;
}

/**
 * `POST /api/v1/conversations/:id/scheduled-replies`.
 *
 * `GET /conversations/snooze-choices` answers ready moments on the company's clock.
 */
export interface CreateScheduledReplyBody {
    text: string;

    /** In the future (`send-time-in-past`), at most {@link SCHEDULED_REPLY_MAX_DAYS} days ahead (`send-time-too-far`). */
    sendAt: IsoDateTime;

    /** Defaults to true. */
    holdIfCustomerWrites?: boolean;

    /** Asking twice with one key answers the reply the first call wrote, for as long as it waits. */
    idempotencyKey?: Nullable<string>;
}

/**
 * `PATCH /api/v1/conversations/:id/scheduled-replies/:replyId`. What is left out stays as it is. `sendAt` makes a held
 * one wait again, and is required to change one that is held.
 */
export interface UpdateScheduledReplyBody {
    text?: string;
    sendAt?: IsoDateTime;
    holdIfCustomerWrites?: boolean;
}

/** What waits in a conversation, for a mark in the inbox. */
export interface ConversationScheduledReplies {
    /** When the next one goes out. Null when all are held. */
    nextSendAt: Nullable<IsoDateTime>;

    /** How many wait for a person. */
    heldCount: number;
}
