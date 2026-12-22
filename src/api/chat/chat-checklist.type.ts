import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** One thing on a shared list, as one reader sees it. */
export interface ChatChecklistItem {
    id: UUID;
    text: string;
    /** Set while it is ticked. */
    doneAt: Nullable<IsoDateTime>;
    /** Who ticked it, as this conversation names them. Null while it is not ticked, and once they deleted their account. */
    doneByName: Nullable<string>;
    /** Who put it on the list, as this conversation names them. */
    addedByName: Nullable<string>;
    /** Whether I may take it off: I added it, the list is mine, or I am an owner or admin of the group. */
    canRemove: boolean;
}

/** A list people in a conversation tick off together. Its title is the message's `body`. */
export interface ChatChecklist {
    /** In the order they were added, ticked or not. */
    items: ChatChecklistItem[];
    /** Whether I may tick, untick and add. */
    canChange: boolean;
}

/** A shared list to send, in place of a body, attachments, a poll and an event. */
export interface CreateChatChecklistRequest {
    /** At most `CHAT_CHECKLIST_TITLE_MAX_LENGTH`. */
    title: string;
    /** 1 to `CHAT_CHECKLIST_MAX_ITEMS` things, each at most `CHAT_CHECKLIST_ITEM_MAX_LENGTH`. */
    items: string[];
}

export interface NewChatChecklistItem {
    /** Chosen by the client, and the item's id from then on, so a retry adds nothing twice. */
    id: UUID;
    /** At most `CHAT_CHECKLIST_ITEM_MAX_LENGTH`. */
    text: string;
}

/** `POST /messages/:id/checklist/items`. They go to the end, in this order. */
export interface AddChatChecklistItemsRequest {
    items: NewChatChecklistItem[];
}

/** A shared list outside its thread, with what is needed to open the conversation at it. */
export interface ChatChecklistEntry {
    messageId: UUID;
    seq: number;
    title: string;
    itemCount: number;
    doneCount: number;
    /** Who sent it, as this conversation names them. */
    senderName: Nullable<string>;
    sentAt: IsoDateTime;
}

/** `GET /conversations/:id/checklists`, newest first. */
export interface ChatChecklistList {
    checklists: ChatChecklistEntry[];
}
