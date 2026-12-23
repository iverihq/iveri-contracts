import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ChatImage } from './chat-attachment.type.js';

/** A group both the reader and the person they look at are in. */
export interface ChatCommonGroup {
    conversationId: UUID;
    title: string;
    avatar: Nullable<ChatImage>;
    memberCount: number;
}

/** `GET /people/:userId/common-groups`, by title, at most `CHAT_COMMON_GROUP_LIMIT`. */
export interface ChatCommonGroupList {
    groups: ChatCommonGroup[];
}
