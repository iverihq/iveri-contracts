import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * A folder somebody sorts their own conversations into: "Work", "Family". Baasi's network only, and theirs alone: no
 * other person, no company's panel and no backoffice is ever told a folder's name or what is in it.
 *
 * A folder is a view of the inbox, so what the inbox leaves out it leaves out: an archived conversation keeps its
 * place in the folder and is shown there again once it is back in the inbox.
 */
export interface ChatFolder {
    id: UUID;
    name: string;
    /** How many conversations it shows now. Archived ones keep their place and are not counted. */
    conversationCount: number;
    /** Unread messages in what it shows, leaving out muted conversations as the inbox's own total does. */
    unreadCount: number;
    /** Something in it, not muted, that I marked unread to come back to. */
    hasMarkedUnread: boolean;
}

/** `GET /me/folders`: my folders in the order I keep them, and the same counts for the whole inbox. */
export interface ChatFolders {
    folders: ChatFolder[];
    /** Unread messages in the whole inbox, in a folder or not, counted as a folder's are. */
    unreadCount: number;
    hasMarkedUnread: boolean;
}

/** `POST /me/folders`. */
export interface CreateChatFolderRequest {
    /** Trimmed; 1 to `CHAT_FOLDER_NAME_MAX_LENGTH` characters, and not one I already use, whatever its case. */
    name: string;
    /** Puts this conversation in it straight away. */
    conversationId?: Nullable<UUID>;
}

/** `PATCH /me/folders/:folderId`. */
export interface UpdateChatFolderRequest {
    name: string;
}

/**
 * `PUT /me/folders/order`. The folders in the order I want them. One this list leaves out, made on another device a
 * moment ago, goes after the named ones, and one that no longer exists is passed over.
 */
export interface OrderChatFoldersRequest {
    folderIds: UUID[];
}
