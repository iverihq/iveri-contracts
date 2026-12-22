import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmPaperChatOrigin } from './finance-crm-conversation.type.js';
import type { FinanceCrmPaperKind } from './finance-crm-paper-kind.enum.js';
import type { FinanceCrmPaperSource } from './finance-crm-paper-source.enum.js';
import type { FinanceCrmPaperState } from './finance-crm-paper-state.enum.js';

/** One stored file of a client. It has no address of its own: `GET /papers/:id/file` answers its bytes and logs it. */
export interface FinanceCrmPaper {
    id: UUID;
    clientId: UUID;
    clientName: string;

    kind: FinanceCrmPaperKind;
    fileName: string;

    /** Read from the file itself, never from what the sender claimed. */
    contentType: string;
    byteCount: number;

    /** Whether a browser can show it (`GET /papers/:id/file?isInline=true`); anything else is only downloaded. */
    canBeShown: boolean;

    /** The month it is about, `YYYY-MM`. */
    month: Nullable<string>;

    state: FinanceCrmPaperState;
    returnReason: Nullable<string>;

    source: FinanceCrmPaperSource;

    /** Set for a paper saved from the client's conversation. */
    chatOrigin: Nullable<FinanceCrmPaperChatOrigin>;

    /** The member of staff who added it, or saved it from the conversation. Null for what the client sent. */
    addedByUserId: Nullable<UUID>;

    /** The client's person who sent it. For a link: whoever the link was emailed to, who may have passed it on. */
    sentByContactName: Nullable<string>;

    /** Who looked at it, and when. */
    checkedByUserId: Nullable<UUID>;
    checkedAt: Nullable<IsoDateTime>;

    /** Whether the client's people see it on their page. */
    isSharedWithClient: boolean;

    /** The same file is already here for this client, under this id. */
    sameAsPaperId: Nullable<UUID>;

    jobId: Nullable<UUID>;
    requestId: Nullable<UUID>;
    requestItemId: Nullable<UUID>;

    createdAt: IsoDateTime;
}

/** `GET /papers`, newest first. `state=new` is the inbox. */
export type FinanceCrmPapersPage = CursorPage<FinanceCrmPaper>;

/**
 * The fields beside the file in `POST /papers` (`multipart/form-data`, field `file`). Naming a request's item answers it;
 * naming a job keeps the paper with it, as a filing receipt is.
 */
export interface AddFinanceCrmPaperFields {
    clientId: UUID;
    kind: FinanceCrmPaperKind;
    month?: string;
    jobId?: UUID;
    requestItemId?: UUID;

    /** `true` or `false`, as a form sends it. Defaults to false. */
    isSharedWithClient?: boolean;
}

/** `PATCH /papers/:id`. A field left out is left alone. */
export interface UpdateFinanceCrmPaperBody {
    kind?: FinanceCrmPaperKind;
    month?: Nullable<string>;
    jobId?: Nullable<UUID>;
    requestItemId?: Nullable<UUID>;
    isSharedWithClient?: boolean;
}

/** `POST /papers/:id/return`. The client's people read the reason. */
export interface ReturnFinanceCrmPaperBody {
    reason: string;
}
