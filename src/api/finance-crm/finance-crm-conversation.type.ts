import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmPaperKind } from './finance-crm-paper-kind.enum.js';

/**
 * `GET /clients/:id/conversation`: the client's one conversation on Baasi. Messages are read and sent on chat-api with
 * the reader's own token; this says which conversation it is and whether they are in it yet.
 */
export interface FinanceCrmClientConversation {
    clientId: UUID;

    /** Null while it is being opened or the reader is being let in, which takes seconds: ask again. */
    conversationId: Nullable<UUID>;

    /** Messages are not switched on here, so asking again will not help. */
    isOff: boolean;

    /** The client has left the firm: what was said stays, and nobody writes. */
    isReadOnly: boolean;

    /** The client's people who are in it. At 0 nobody at the client reads what is written yet. */
    clientPeopleCount: number;
}

/** `GET /portal/conversation?clientId=`: the same, to one of the client's own people. */
export interface FinanceCrmPortalConversation {
    clientId: UUID;
    conversationId: Nullable<UUID>;
    isOff: boolean;
}

/** Where a paper saved from the conversation came from, as chat-api told it when it was saved. */
export interface FinanceCrmPaperChatOrigin {
    attachmentId: UUID;
    messageId: UUID;

    /** What the sender was called then: a member of staff, or one of the client's people. */
    senderName: Nullable<string>;
    sentAt: IsoDateTime;
}

/**
 * `POST /clients/:id/conversation/files/:attachmentId/save`: keeps a file of the conversation as this client's paper.
 * **Once**: saving it again, or two people at the same moment, answers with the paper that is already there, unchanged.
 */
export interface SaveFinanceCrmChatFileBody {
    kind: FinanceCrmPaperKind;
    month?: string;
    jobId?: UUID;
    requestItemId?: UUID;

    /** Defaults to false. */
    isSharedWithClient?: boolean;
}

/** `GET /clients/:id/conversation/saved-files?attachmentIds=a,b`: which of these are papers already. */
export interface FinanceCrmSavedChatFiles {
    items: FinanceCrmSavedChatFile[];
}

export interface FinanceCrmSavedChatFile {
    attachmentId: UUID;
    paperId: UUID;
}
