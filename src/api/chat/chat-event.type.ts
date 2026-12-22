import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatImage } from './chat-attachment.type.js';
import type { ChatEventAnswer } from './chat-event-answer.enum.js';
import type { ChatStarredConversation } from './chat-message.type.js';

/** An event in a group, as one reader sees it. Its title is the message's `body`. */
export interface ChatEvent {
    /** An instant: a client shows it by the clock of the device it is read on. */
    startsAt: IsoDateTime;
    place: Nullable<string>;
    note: Nullable<string>;
    /** One of `CHAT_EVENT_REMINDER_MINUTES`, or null for no reminder. */
    remindMinutesBefore: Nullable<number>;
    /** Set once its author, or a group owner or admin, called it off. For good. */
    cancelledAt: Nullable<IsoDateTime>;
    /** People still in the group, by what they answered. */
    goingCount: number;
    maybeCount: number;
    notGoingCount: number;
    myAnswer: Nullable<ChatEventAnswer>;
    /** Whether I may answer: it has not started and was not called off, and I am in the group. */
    canAnswer: boolean;
    /** Whether I may change it: I made it, and it has not started and was not called off. */
    canEdit: boolean;
    /** Whether I may call it off: its author, or a group owner or admin, before it starts. */
    canCancel: boolean;
}

/** An event to send, in place of a body, attachments and a poll. */
export interface CreateChatEventRequest {
    /** At most `CHAT_EVENT_TITLE_MAX_LENGTH`. */
    title: string;
    /** Ahead of now, at most `CHAT_EVENT_MAX_DAYS`. */
    startsAt: IsoDateTime;
    /** At most `CHAT_EVENT_PLACE_MAX_LENGTH`. */
    place?: Nullable<string>;
    /** At most `CHAT_EVENT_NOTE_MAX_LENGTH`. */
    note?: Nullable<string>;
    /** One of `CHAT_EVENT_REMINDER_MINUTES`. A reminder whose moment has already passed is not sent. */
    remindMinutesBefore?: Nullable<number>;
}

/** `PATCH /messages/:id/event`: what is absent stays; null clears a place, a note or the reminder. */
export interface UpdateChatEventRequest {
    title?: string;
    startsAt?: IsoDateTime;
    place?: Nullable<string>;
    note?: Nullable<string>;
    remindMinutesBefore?: Nullable<number>;
}

/** `PUT /messages/:id/event/answer`, replacing my earlier answer. Null takes it back. */
export interface AnswerChatEventRequest {
    answer: Nullable<ChatEventAnswer>;
}

/** Somebody who answered an event, under the name this conversation shows them by. */
export interface ChatEventGuest {
    userId: UUID;
    displayName: string;
    avatar: Nullable<ChatImage>;
    isMe: boolean;
}

/** `GET /messages/:id/event/answers`: the people still in the group, in the order they answered. */
export interface ChatEventAnswers {
    going: ChatEventGuest[];
    maybe: ChatEventGuest[];
    notGoing: ChatEventGuest[];
}

/** An event outside its thread, with what is needed to open the conversation at it. */
export interface ChatEventEntry {
    conversationId: UUID;
    /** The group as its inbox row names it. */
    conversation: ChatStarredConversation;
    messageId: UUID;
    seq: number;
    title: string;
    event: ChatEvent;
}

/**
 * `GET /conversations/:id/events` (a group's, called-off ones included) and `GET /me/events` (across my groups, without
 * those I said no to or that were called off). Soonest first; one stays for `CHAT_EVENT_LISTED_HOURS` after it starts.
 */
export interface ChatEventList {
    events: ChatEventEntry[];
}
