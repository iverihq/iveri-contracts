import type { Nullable } from '../../type/nil.type.js';

import type { ChatPersonCard } from './chat-person.type.js';

/** Somebody passed on in a conversation, as one reader sees them. The name that was written is the message's body. */
export interface ChatSharedContact {
    /**
     * Who it is, by the name this reader sees them by. No status line, no last activity. Null when this reader cannot
     * reach them, for whatever reason: a block either way and a ban read the same, so it tells nobody they were blocked.
     */
    person: Nullable<ChatPersonCard>;
}
