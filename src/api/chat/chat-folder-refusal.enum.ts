/**
 * Why a folder cannot be made, renamed or filled, sent as `details.reason`. Kept apart from `ChatRefusal`, whose
 * members every app that draws a conversation has to word: only an app that offers folders meets these.
 */
export enum ChatFolderRefusal {
    /** I already have `CHAT_FOLDER_LIMIT` folders. */
    LIMIT = 'folder-limit',
    /** The folder already holds `CHAT_FOLDER_CONVERSATION_LIMIT` conversations. */
    FULL = 'folder-full',
    /** Another folder of mine has this name, whatever its case. */
    NAME_TAKEN = 'folder-name-taken',
}
