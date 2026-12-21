import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatMention } from './chat-message.type.js';
import type { ChatRefusal } from './chat-refusal.enum.js';
import type { ChatScheduledMessageStatus } from './chat-scheduled-message-status.enum.js';

/** A message I wrote to go out later. Nobody else sees it, or that it exists, until it is sent. */
export interface ChatScheduledMessage {
    id: UUID;
    conversationId: UUID;
    /** The id the message is sent under, so a client recognises it when it arrives. */
    clientMessageId: UUID;
    body: string;
    mentions: ChatMention[];
    /** The moment it goes out. An instant: a client shows it in the reader's own time zone, wherever they are then. */
    sendAt: IsoDateTime;
    status: ChatScheduledMessageStatus;
    /**
     * Why it could not go out, the same reasons a send now is refused with. Null while it waits, and for a failure that
     * was the server's own rather than a rule.
     */
    refusal: Nullable<ChatRefusal>;
    failedAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/** `GET /conversations/:id/scheduled-messages`: mine in one conversation, those that failed first, then the soonest. */
export interface ChatScheduledMessages {
    messages: ChatScheduledMessage[];
}

/** `POST /conversations/:id/scheduled-messages`. Text only: files, voice notes, polls and replies are sent now. */
export interface ScheduleChatMessageRequest {
    /** Chosen by the client. Scheduling twice with one id is scheduling once. */
    clientMessageId: UUID;
    /** At most `CHAT_MESSAGE_MAX_LENGTH`. */
    body: string;
    /** In the future and at most `CHAT_SCHEDULED_MESSAGE_MAX_DAYS` ahead. */
    sendAt: IsoDateTime;
    /** As on a message sent now; whoever has left by the time it goes out is dropped then. */
    mentionUserIds?: UUID[];
}

/** `PATCH /scheduled-messages/:id`. Changing one that failed schedules it again, so it needs a time in the future. */
export interface UpdateScheduledChatMessageRequest {
    body?: string;
    sendAt?: IsoDateTime;
    /** Replaces the mentions. Omitted keeps them. */
    mentionUserIds?: UUID[];
}

/** What I have scheduled in one conversation, for its inbox row and its thread. */
export interface ChatScheduledSummary {
    /** Waiting for their time. */
    waitingCount: number;
    /** Could not go out, and still there to be dealt with. */
    failedCount: number;
}
