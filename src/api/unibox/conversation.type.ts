import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChannelPlatform } from './channel-platform.enum.js';
import type { ConversationLabelRef } from './conversation-label.type.js';
import type { ConversationRating, RatingScore } from './conversation-rating.type.js';
import type { ConversationSnoozeChoiceKind } from './conversation-snooze-choice-kind.enum.js';
import type { ConversationStatus } from './conversation-status.enum.js';
import type { MessageContentType } from './message-content-type.enum.js';
import type { Message } from './message.type.js';
import type { ConversationScheduledReplies } from './scheduled-reply.type.js';
import type { UniboxSystemNote } from './unibox-system-note.type.js';

/**
 * One thread between a tenant and a contact, on one channel.
 *
 * **One open conversation per `(channel, contact)`, never more.** A second one would split a
 * person's history in half at the exact moment two agents are both replying, and the customer
 * would see one conversation while the inbox showed two. A closed conversation reopens on the
 * next inbound message rather than a new row being created, for the same reason.
 *
 * The denormalized fields below — `contactDisplayName`, `lastMessagePreview`, `unreadCount` — are
 * here because an inbox list renders fifty of these at once and joining to messages for each one
 * is the query that makes the product feel slow. They are maintained in the same transaction as
 * the message that changes them, so they cannot drift.
 */
export interface Conversation {
    id: UUID;

    channelId: UUID;

    /** Snapshotted so the list renders without a join. */
    channelKey: string;
    platform: ChannelPlatform;

    contactId: UUID;
    contactDisplayName: string;

    status: ConversationStatus;

    /** The agent responsible. Null means unassigned, which is a queue an inbox filters on. */
    assigneeUserId: Nullable<UUID>;

    /** The team it was routed to, if any. Independent of the assignee. */
    teamId: Nullable<UUID>;

    /**
     * Messages the contact sent that no agent has opened.
     *
     * Per conversation, not per agent. A shared inbox is shared: two agents looking at the same
     * queue should see the same numbers, and per-agent unread counts turn "has anyone dealt with
     * this" into a question the UI cannot answer.
     *
     * An inbound message adds one; {@link MarkConversationReadBody} brings it down to the messages
     * newer than the one an agent was shown. Snoozing, closing and replying leave it alone.
     */
    unreadCount: number;

    /** The company's labels on it, by name. */
    labels: ConversationLabelRef[];

    /**
     * A colleague mentioned **the reader** in a note here that the reader has not been shown yet. The one field that
     * differs between two agents: being mentioned is addressed to a person, unlike the shared `unreadCount`.
     * {@link MarkConversationReadBody} clears it. Always false for a caller that is not a person.
     */
    hasUnseenMention: boolean;

    /** First ~200 characters of the last message, for the list. Null on an empty conversation. */
    lastMessagePreview: Nullable<string>;

    /**
     * The last message's `systemNote` when the last message is a line `unibox-api` wrote itself, so the list can word it
     * in the reader's language instead of showing the English preview. Null otherwise.
     */
    lastMessageSystemNote: Nullable<UniboxSystemNote>;

    /**
     * What the last message carries, so the list can say "Photo" where `lastMessagePreview` is null or only a caption.
     * Null on an empty conversation, and on one whose last message is older than this field.
     */
    lastMessageContentType: Nullable<MessageContentType>;

    /** Sorts the inbox. Null only for a conversation created before its first message. */
    lastMessageAt: Nullable<IsoDateTime>;

    /** When the contact last said something. Whether anybody has answered since is `waitingSince`. */
    lastInboundAt: Nullable<IsoDateTime>;

    /**
     * When the customer began waiting for an answer: their first message after the last reply that went out. Null when
     * nobody waits. The same wait as in the answer times: a note, a failed reply and a rating change nothing, the AI
     * agent's answer ends it and its words while handing over do not, and closing ends it.
     */
    waitingSince: Nullable<IsoDateTime>;

    /**
     * Since when a reply is known not to have reached the customer, a person's or the AI agent's; the earliest one's time.
     * Null when there is none, and again once something is sent or the conversation is closed after that time. A closed
     * conversation can carry it: a reply may fail minutes after its agent closed. A rating question that failed does not
     * count, and neither does a reply that failed before this field existed.
     */
    unsentSince: Nullable<IsoDateTime>;

    /** Set only while `SNOOZED`. The conversation returns to `OPEN` at this time. */
    snoozedUntil: Nullable<IsoDateTime>;

    /**
     * When a human took over from the AI, and who.
     *
     * §12 makes handover a launch requirement, and these two fields are what make it a fact rather
     * than a convention: once set, `unibox-ai` must not answer in this conversation again. Nothing
     * writes them from an AI side yet, and the guarantee is the same either way — the flag is what
     * a future agent loop reads, and it exists before there is a loop to read it.
     */
    handedOverAt: Nullable<IsoDateTime>;

    /**
     * The person the conversation was handed to. Null on a hand-over by the AI agent itself
     * (`UniboxNoteKind.AI_HANDED_OVER`), which passes it to the company's people without choosing one.
     */
    handedOverToUserId: Nullable<UUID>;

    /** The newest time the customer was asked for a rating, answered or not. Null when nobody has asked. */
    rating: Nullable<ConversationRating>;

    /** Replies written to go out later. Null when there are none. */
    scheduledReplies: Nullable<ConversationScheduledReplies>;

    closedAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** One conversation with the head of its thread, for a detail view that opens in one request. */
export interface ConversationWithMessages {
    conversation: Conversation;

    /** Newest first, same order as `MessagesPage`. */
    messages: Message[];

    /** Cursor for the next (older) page, or null when the thread is fully loaded. */
    nextCursor: Nullable<string>;

    /**
     * Cursor for the page after the newest message here, or null when this page reaches the end of the thread. Set only
     * on a page that starts further up: one opened around a message, or read forward from it.
     */
    newerCursor: Nullable<string>;
}

/** Query for `GET /api/v1/conversations/:id`. At most one of `before`, `after` and `aroundMessageId`. */
export interface GetConversationQuery {
    limit?: number;

    /** A page's `nextCursor`, for the messages before it. */
    before?: Nullable<string>;

    /** A page's `newerCursor`, for the messages after it. */
    after?: Nullable<string>;

    /** Opens the thread at this message, with as many messages after it as before. One not in the thread is a 404. */
    aroundMessageId?: Nullable<UUID>;
}

/** `GET /api/v1/conversations`. Cursor-paged — this is the busiest list in the product. */
export type ConversationsPage = CursorPage<Conversation>;

/**
 * Query for `GET /api/v1/conversations` — the inbox itself.
 *
 * Every filter is optional and they compose with AND. `assigneeUserId` accepting the literal
 * `'unassigned'` is the one piece of overloading here, and it earns its place: "nobody has picked
 * this up" is the single most-used view in a shared inbox, and expressing it as a separate boolean
 * would make it silently combine with an assignee filter that contradicts it.
 */
export interface GetConversationsQuery {
    limit?: number;

    /** Opaque cursor from the previous page's `nextCursor`. Never parse it. */
    after?: Nullable<string>;

    /** `snoozed` is ordered by the soonest return instead of the newest message. */
    status?: Nullable<ConversationStatus>;

    /** Leaves out snoozed conversations, as an inbox does until their time comes. Ignored with `status`. */
    hideSnoozed?: Nullable<boolean>;
    /** Leaves out closed conversations. Ignored with `status`. */
    hideClosed?: Nullable<boolean>;
    /**
     * Only conversations whose customer waits for an answer (`waitingSince`), ordered by who has waited longest instead
     * of the newest message, whatever `status` says.
     */
    isWaiting?: Nullable<boolean>;

    /** A user id, or `'unassigned'`. */
    assigneeUserId?: Nullable<string>;

    /** Only conversations with this contact, or with one joined to it as the same customer. */
    contactId?: Nullable<UUID>;

    teamId?: Nullable<UUID>;

    channelId?: Nullable<UUID>;

    platform?: Nullable<ChannelPlatform>;

    /** Only conversations with at least one unread inbound message. */
    hasUnread?: Nullable<boolean>;

    /** Only conversations with a note that mentions the reader, seen or not. */
    mentionsMe?: Nullable<boolean>;

    /** Only conversations carrying this label. */
    labelId?: Nullable<UUID>;

    /** Only conversations whose newest rating given is this score or a lower one. */
    ratedAtMost?: Nullable<RatingScore>;

    /** Only conversations with a reply waiting to go out, or held. */
    hasScheduledReply?: Nullable<boolean>;

    /** Only conversations with a reply that never reached the customer (`unsentSince`), closed ones too. */
    hasUnsentReply?: Nullable<boolean>;

    /** Case-insensitive substring of the contact's display name. */
    search?: Nullable<string>;
}

/**
 * `PATCH /api/v1/conversations/:id/status`.
 *
 * Its own endpoint rather than a field on a general update, because a status change is an event
 * with side effects — closing stamps `closedAt` and writes a system message, snoozing schedules a
 * reopen — and folding it into a PATCH that also renames things makes those side effects a
 * surprise.
 */
export interface UpdateConversationStatusBody {
    status: ConversationStatus;

    /**
     * Required when `status` is `snoozed`, refused otherwise. Must be in the future. Sent again for a conversation
     * already snoozed, it moves the time.
     */
    snoozedUntil?: Nullable<IsoDateTime>;
}

export interface ConversationSnoozeChoice {
    kind: ConversationSnoozeChoiceKind;
    snoozedUntil: IsoDateTime;
}

/** `GET /api/v1/conversations/snooze-choices`. Counted in the company's time zone, never the reader's. */
export interface ConversationSnoozeChoices {
    /** IANA name, for showing the moments and reading a time an agent types. */
    timeZone: string;

    /** Soonest first. */
    items: ConversationSnoozeChoice[];
}

/**
 * `PATCH /api/v1/conversations/:id/assignee`.
 *
 * `null` unassigns, which is a deliberate act and not the absence of one — hence a body with an
 * explicitly nullable field rather than an optional one. Assigning to a user who is not an active
 * member of the tenant is refused: identity is the authority on who exists, and an inbox that can
 * assign work to a removed employee is an inbox with invisible work in it.
 */
export interface UpdateConversationAssigneeBody {
    assigneeUserId: Nullable<UUID>;

    /** Set the routing team at the same time. Omit to leave it alone; `null` clears it. */
    teamId?: Nullable<UUID>;
}

/**
 * `POST /api/v1/conversations/:id/handover` — a human takes over.
 *
 * Idempotent: taking over a conversation already handed over to you is a no-op rather than an
 * error, because the button will be pressed twice and the second press must not read as a failure.
 * Taking over one handed to *somebody else* reassigns it and says so in the thread.
 */
export interface HandoverConversationBody {
    /** Defaults to the caller. Naming someone else is a handover *to* them. */
    userId?: Nullable<UUID>;
}

/**
 * `POST /api/v1/conversations/:id/read` — an agent has been shown the thread up to a message.
 *
 * Names the newest message the agent was shown rather than meaning "everything", so a customer
 * message that lands between the thread loading and this call stays unread: the count becomes the
 * inbound messages after that one (in the thread's own order), and never goes up. The reader's own
 * mentions up to that message count as seen. Answers the conversation.
 */
export interface MarkConversationReadBody {
    /** The newest message of this conversation the agent was shown. */
    throughMessageId: UUID;
}
