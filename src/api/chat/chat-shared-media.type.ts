import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatAttachmentKind } from './chat-attachment-kind.enum.js';
import type { ChatAttachment } from './chat-attachment.type.js';

/** One photograph, voice note or file shared in a conversation, with enough to open the conversation at its message. */
export interface ChatSharedMediaItem {
    /** Signed for this reader, exactly as on the message itself. */
    attachment: ChatAttachment;
    messageId: UUID;
    seq: number;
    /** Who shared it, under the name this conversation shows them by. */
    senderName: Nullable<string>;
    /** The sender deleted their Baasi account, so `senderName` is empty and a client says so in its own words. */
    senderIsErased: boolean;
    /** Whether I shared it. */
    isOwn: boolean;
    sentAt: IsoDateTime;
}

/**
 * `GET /conversations/:id/media`: what was shared in a conversation, newest first, one kind at a time. Exactly what the
 * reader may see of the thread: nothing from before they joined, deleted for them or for everyone, or cleared.
 */
export interface ChatSharedMediaPage {
    items: ChatSharedMediaItem[];
    /** Pass back as `cursor` for the next page. */
    nextCursor: Nullable<string>;
}

/** `GET /conversations/:id/media`. */
export interface ChatSharedMediaQuery {
    /** Every kind when absent. */
    kind?: ChatAttachmentKind;
    cursor?: string;
    /** At most 100. */
    limit?: number;
}
