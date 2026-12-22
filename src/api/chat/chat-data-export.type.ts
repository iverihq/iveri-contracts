import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type {
    ChatAppUserExportConversation,
    ChatAppUserExportDevice,
    ChatAppUserExportMessage,
    ChatAppUserExportReaction,
    ChatAppUserExportScheduledMessage,
} from './chat-app.type.js';
import type { ChatEventAnswer } from './chat-event-answer.enum.js';
import type { ChatProfile } from './chat-person.type.js';

/** Somebody in my contacts, as my export names them. */
export interface ChatDataExportContact {
    userId: UUID;
    /** What they call themselves. */
    displayName: Nullable<string>;
    /** The name I gave them for myself, when I did. */
    ownName?: Nullable<string>;
    handle: Nullable<string>;
    addedAt: IsoDateTime;
}

/** Somebody I blocked. */
export interface ChatDataExportBlock {
    userId: UUID;
    displayName: Nullable<string>;
    handle: Nullable<string>;
    blockedAt: IsoDateTime;
}

/** A message I starred. Its text is in `messages` only when I wrote it. */
export interface ChatDataExportStar {
    messageId: UUID;
    conversationId: UUID;
    starredAt: IsoDateTime;
}

/** A group I asked to join and am still waiting for. */
export interface ChatDataExportJoinRequest {
    groupTitle: Nullable<string>;
    askedAt: IsoDateTime;
}

/** One of my folders, and what I keep in it. */
export interface ChatDataExportFolder {
    name: string;
    conversationIds: UUID[];
    createdAt: IsoDateTime;
}

/** An event I made. Its title is the text of the same message in `messages`. */
export interface ChatDataExportEvent {
    messageId: UUID;
    conversationId: UUID;
    startsAt: IsoDateTime;
    place: Nullable<string>;
    note: Nullable<string>;
    cancelledAt: Nullable<IsoDateTime>;
}

/** What I answered to an event, mine or somebody else's. */
export interface ChatDataExportEventAnswer {
    messageId: UUID;
    conversationId: UUID;
    answer: ChatEventAnswer;
    answeredAt: IsoDateTime;
}

/** Something I put on a shared list, mine or somebody else's. */
export interface ChatDataExportChecklistItem {
    messageId: UUID;
    conversationId: UUID;
    text: string;
    addedAt: IsoDateTime;
    doneAt: Nullable<IsoDateTime>;
}

/** A message I asked to be reminded about. */
export interface ChatDataExportReminder {
    messageId: UUID;
    conversationId: UUID;
    remindAt: IsoDateTime;
}

/**
 * `GET /me/export`: everything Baasi holds about me, as I download it from my settings. What other people wrote is
 * theirs and is left out, as it is from an outside app's export of one of its users; the conversations I am or was in
 * are listed so my own messages can be read in place.
 */
export interface ChatDataExport {
    profile: ChatProfile;
    contacts: ChatDataExportContact[];
    blocks: ChatDataExportBlock[];
    conversations: ChatAppUserExportConversation[];
    messages: ChatAppUserExportMessage[];
    reactions: ChatAppUserExportReaction[];
    starred: ChatDataExportStar[];
    scheduledMessages: ChatAppUserExportScheduledMessage[];
    joinRequests: ChatDataExportJoinRequest[];
    /** In the order I keep them. Absent from a chat-api older than folders. */
    folders?: ChatDataExportFolder[];
    /** Absent from a chat-api older than events, as is `eventAnswers`. */
    events?: ChatDataExportEvent[];
    eventAnswers?: ChatDataExportEventAnswer[];
    /** Absent from a chat-api older than shared lists and reminders, as is `reminders`. */
    checklistItems?: ChatDataExportChecklistItem[];
    reminders?: ChatDataExportReminder[];
    devices: ChatAppUserExportDevice[];
    exportedAt: IsoDateTime;
}
