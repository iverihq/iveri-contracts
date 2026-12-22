import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

/** What somebody says they are doing now: "In a meeting", "On holiday". At least one of `emoji` and `text` is there. */
export interface ChatStatusLine {
    emoji: Nullable<string>;
    text: Nullable<string>;
    /** When it goes away by itself. Null until they take it away. */
    until: Nullable<IsoDateTime>;
}

/** `PUT /me/status-line`, replacing the one there is. `DELETE /me/status-line` takes it away. */
export interface SetChatStatusLineRequest {
    /** One emoji. */
    emoji?: Nullable<string>;
    /** At most `CHAT_STATUS_LINE_MAX_LENGTH` characters. */
    text?: Nullable<string>;
    /** Ahead of now, at most `CHAT_STATUS_LINE_MAX_DAYS`. Absent or null keeps it until it is taken away. */
    until?: Nullable<IsoDateTime>;
}
