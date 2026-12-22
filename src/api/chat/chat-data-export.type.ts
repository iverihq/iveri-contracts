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
    devices: ChatAppUserExportDevice[];
    exportedAt: IsoDateTime;
}
