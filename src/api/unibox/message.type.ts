import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessageAuthorType } from './message-author-type.enum.js';
import type { MessageContentType } from './message-content-type.enum.js';
import type { MessageDirection } from './message-direction.enum.js';
import type { MessageFailureCause } from './message-failure-cause.enum.js';
import type { MessageFileStatus } from './message-file-status.enum.js';
import type { MessageStatus } from './message-status.enum.js';
import type { UniboxSystemNote } from './unibox-system-note.type.js';

/**
 * A file that came with a message. The provider's own address and id for it are never told: they can open the file
 * without asking who is looking.
 */
export interface MessageAttachment {
    contentType: MessageContentType;

    /** The file at `GET /conversations/:id/messages/:messageId/files/:fileId`; null when there is no file to open. */
    fileId: Nullable<UUID>;

    /** Null exactly when `fileId` is. */
    fileStatus: Nullable<MessageFileStatus>;

    /** The name, type and size as the provider told them. A claim, never a reason to trust the file. */
    fileName: Nullable<string>;
    mimeType: Nullable<string>;
    sizeBytes: Nullable<number>;
}

/** A file an agent's reply sends, named the way the provider can fetch it. */
export interface OutgoingAttachment {
    contentType: MessageContentType;
    url: Nullable<string>;
    externalMediaId: Nullable<string>;
    fileName: Nullable<string>;
    mimeType: Nullable<string>;
    sizeBytes: Nullable<number>;
}

/**
 * One message in a conversation.
 *
 * Immutable once written, apart from `status` and its timestamps. An inbox is a record of what was
 * said, and an editable one is not evidence of anything — which matters the first time a customer
 * disputes what they were told.
 */
export interface Message {
    id: UUID;

    conversationId: UUID;

    direction: MessageDirection;

    authorType: MessageAuthorType;

    /** The agent who wrote it. Null for anything not authored by a human. */
    authorUserId: Nullable<UUID>;

    contentType: MessageContentType;

    /** The text, or a caption on a media message. Null when there was none. */
    text: Nullable<string>;

    /**
     * What a line `unibox-api` wrote itself says, as data a client words in the reader's language.
     *
     * Set only on a system note (`authorType` `system`, `direction` `internal`), and null on every message a person
     * wrote. A system note from before this field existed is null too, and its `text` is all there is.
     */
    systemNote: Nullable<UniboxSystemNote>;

    /** The colleagues a note mentions, as identity user ids a client names. Empty on everything but an agent's note. */
    mentionedUserIds: UUID[];

    attachments: MessageAttachment[];

    status: MessageStatus;

    /** What was recorded about a `FAILED` message, in English and for support. A person is told `failureCause`. */
    failureReason: Nullable<string>;

    /** Why a `FAILED` message failed. Null on every other message. */
    failureCause: Nullable<MessageFailureCause>;

    /**
     * When a `FAILED` message was known to have failed. Null once somebody said that nothing is to be done about it
     * (`POST /conversations/:id/messages/:messageId/settle-failure`), on failures from before the time was kept, and on
     * every other message.
     */
    failedAt: Nullable<IsoDateTime>;

    /**
     * The provider's own message id.
     *
     * Inbound, this is the **idempotency key**: Conduit is at-least-once by design and a
     * redelivered webhook must not produce a second message. Outbound, it arrives with the
     * provider's acceptance and is what a later status webhook is matched against.
     */
    externalMessageId: Nullable<string>;

    /**
     * The Conduit dispatch this send was submitted as.
     *
     * Kept so a dead letter in Conduit's outbound DLQ can be traced back to the message an agent
     * is looking at. Conduit puts `x-conduit-dispatch-id` on every send for the same reason from
     * the other end.
     */
    dispatchId: Nullable<UUID>;

    /**
     * The failed reply this one sends again, set only by `POST /conversations/:id/messages/:messageId/resend`.
     *
     * Sending again writes a **new** message rather than re-dispatching the failed one: the failed row stays in the thread
     * as the record of what did not go out and why, and the contact receives the words now, after anything said since.
     * At most one message sends a given reply again, so a client shows "Sent again" on a failed reply that one points at
     * and offers Send again only on a failed reply none does.
     */
    resendOfMessageId: Nullable<UUID>;

    /**
     * When the message was said, according to the provider — not when we stored it.
     *
     * These differ by however long a provider queued a webhook, which after an outage is hours.
     * Ordering the thread by arrival would then shuffle a conversation into nonsense, so this is
     * what the thread sorts on.
     */
    sentAt: IsoDateTime;

    deliveredAt: Nullable<IsoDateTime>;
    readAt: Nullable<IsoDateTime>;

    createdAt: IsoDateTime;
}

/**
 * `GET /api/v1/conversations/:id/messages`. Cursor-paged, **newest first**.
 *
 * Newest first because that is what a thread opens to, and because paging backwards through
 * history is the direction a scroll actually goes. The client reverses a page to render it.
 */
export type MessagesPage = CursorPage<Message>;

/** Query for `GET /api/v1/conversations/:id/messages`. */
export interface GetMessagesQuery {
    limit?: number;

    /** Opaque cursor from the previous page's `nextCursor`. Never parse it. */
    before?: Nullable<string>;
}

/**
 * `POST /api/v1/conversations/:id/messages` — an agent replying.
 *
 * Note what is absent: no channel, no recipient, no provider fields. The conversation already
 * knows which channel it is on and who the contact is, and letting a caller restate either would
 * be a way to send a message to one person through another person's thread.
 */
export interface SendMessageBody {
    /** The reply text. Required for `TEXT`; a caption otherwise. */
    text?: Nullable<string>;

    contentType?: Nullable<MessageContentType>;

    attachments?: Nullable<OutgoingAttachment[]>;

    /**
     * The caller's idempotency key, scoped to the conversation.
     *
     * **Strongly recommended, and forwarded to Conduit as its dispatch key.** Without one, an
     * agent double-clicking Send messages the customer twice — and unlike an inbound duplicate,
     * which is evidence, an outbound duplicate is a mistake the customer sees.
     */
    idempotencyKey?: Nullable<string>;

    /**
     * The newest message the writer had been shown when they began to write.
     *
     * Named, the reply is refused with `answered-meanwhile` when a colleague or the AI agent has answered the customer
     * since, so that nobody is answered twice without somebody having decided it. To send it all the same, send it again
     * with {@link AnsweredMeanwhileDetails.messageId} here: the writer knows of that answer now. Left out or null, nothing
     * is compared.
     */
    lastSeenMessageId?: Nullable<UUID>;
}

/**
 * What an `answered-meanwhile` refusal carries beside its `reason`: which answer it was, and never its words.
 *
 * The newest one, when there are several.
 */
export interface AnsweredMeanwhileDetails {
    messageId: UUID;

    /** `agent`, or `ai` for the AI agent. */
    authorType: MessageAuthorType;

    /** The colleague who answered. Null for the AI agent. */
    authorUserId: Nullable<UUID>;

    answeredAt: IsoDateTime;
}

/**
 * `POST /api/v1/conversations/:id/messages/:messageId/resend` takes no body and answers the new {@link Message}.
 *
 * Only a failed reply can be sent again (`reply-not-failed` otherwise). The new message carries the same words,
 * attachments and author, goes through the channel exactly as a reply does, and is dispatched to Conduit under its own
 * id: the failed reply's key would only give back the dispatch that already failed. Asking twice answers the message
 * the first call wrote. The AI agent's reply is not sent again once a person has taken the conversation over
 * (`handed-over`).
 */
export type ResendMessageResponse = Message;

/**
 * `POST /api/v1/conversations/:id/notes` — a private note in the thread.
 *
 * A separate endpoint from sending rather than a flag on {@link SendMessageBody}, because the
 * difference between "the customer reads this" and "only we read this" must not be one boolean
 * away from being wrong. It also carries a different permission: writing a note is not sending.
 */
export interface AddNoteBody {
    text: string;

    /**
     * Colleagues the note is for: people `GET /agents` names (`mention-not-agent` otherwise). They find the conversation
     * under `mentionsMe`. The writer's own id is ignored.
     */
    mentionedUserIds?: Nullable<UUID[]>;
}
