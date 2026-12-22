import type { CursorPage } from '../../type/cursor-page.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChannelPlatform } from './channel-platform.enum.js';
import type { ConversationStatus } from './conversation-status.enum.js';
import type { Message } from './message.type.js';

/** The shortest text messages are searched for: anything shorter is in nearly every message. */
export const MESSAGE_SEARCH_MIN_LENGTH = 3;

/** The longest text messages are searched for. */
export const MESSAGE_SEARCH_MAX_LENGTH = 100;

/** Whose thread a found message is in, so a result names it without opening the conversation. */
export interface MessageSearchConversation {
    id: UUID;
    contactDisplayName: string;
    channelKey: string;
    platform: ChannelPlatform;
    status: ConversationStatus;
}

/** One message with the words in it. A client opens it with {@link GetConversationQuery.aroundMessageId}. */
export interface MessageSearchHit {
    message: Message;
    conversation: MessageSearchConversation;
}

/**
 * `GET /api/v1/messages/search`: messages whose text holds the words, newest first, over every conversation of the
 * company. What customers wrote, every reply and the agents' own notes are searched; the lines `unibox-api` writes
 * itself ("status changed") are not.
 */
export type MessageSearchPage = CursorPage<MessageSearchHit>;

export interface SearchMessagesQuery {
    /**
     * A part of the text, whatever its case, in any script. Matched as written, `%` and `_` included; at least
     * {@link MESSAGE_SEARCH_MIN_LENGTH} characters once trimmed.
     */
    search: string;

    limit?: number;

    /** Opaque cursor from the previous page's `nextCursor`. Never parse it. */
    after?: Nullable<string>;
}
