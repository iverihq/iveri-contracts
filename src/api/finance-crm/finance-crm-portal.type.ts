import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmPaperKind } from './finance-crm-paper-kind.enum.js';
import type { FinanceCrmRequestItem } from './finance-crm-paper-request.type.js';
import type { FinanceCrmPaperState } from './finance-crm-paper-state.enum.js';

/** One company the signed-in person may see. */
export interface FinanceCrmPortalCompany {
    clientId: UUID;
    name: string;

    /** Items still missing over its open requests. */
    missingCount: number;

    /** Whether the firm lets this person read what the company owes it. */
    canSeeFees: boolean;

    /** Notices of the firm this person has not read. */
    unreadNoticeCount: number;
}

/**
 * `GET /portal/me`: one of a client's own people. **Reading it is what gives access**: a company whose contact has this
 * person's confirmed address joins their list. Until the address is confirmed the list is empty.
 */
export interface FinanceCrmPortalMe {
    userId: UUID;
    firmName: string;

    /** Null until the person has confirmed that they receive mail at their address. */
    confirmedEmailAddress: Nullable<string>;
    companies: FinanceCrmPortalCompany[];
}

/** A request as the client's people read it. */
export interface FinanceCrmPortalRequest {
    id: UUID;
    clientId: UUID;
    month: Nullable<string>;
    dueOn: string;
    isOverdue: boolean;
    message: Nullable<string>;
    items: FinanceCrmRequestItem[];
    closedAt: Nullable<IsoDateTime>;
}

/** `GET /portal/requests?clientId=`: every open one, then the ones closed lately. */
export interface FinanceCrmPortalRequests {
    items: FinanceCrmPortalRequest[];
}

/** A paper as the client's people read it: what this person sent, and what the firm shared with the company. */
export interface FinanceCrmPortalPaper {
    id: UUID;
    clientId: UUID;
    kind: FinanceCrmPaperKind;
    fileName: string;
    contentType: string;
    byteCount: number;
    canBeShown: boolean;
    month: Nullable<string>;

    /** Null for what the firm shared. */
    state: Nullable<FinanceCrmPaperState>;
    returnReason: Nullable<string>;

    isSentByMe: boolean;
    createdAt: IsoDateTime;
}

/** `GET /portal/papers?clientId=`, newest first. Bytes at `GET /portal/papers/:id/file`. */
export type FinanceCrmPortalPapersPage = CursorPage<FinanceCrmPortalPaper>;

/** The fields beside the file in `POST /portal/papers` (`multipart/form-data`, field `file`). */
export interface AddFinanceCrmPortalPaperFields {
    clientId: UUID;
    requestItemId?: UUID;

    /** Left out when the item says what it is; `other` when neither does. */
    kind?: FinanceCrmPaperKind;
}

/** One asked-for paper, to somebody who only holds the link. */
export interface FinanceCrmLinkItem {
    id: UUID;
    kind: FinanceCrmPaperKind;
    title: Nullable<string>;
    isStillNeeded: boolean;
}

/**
 * `GET /paper-links/:token`, with no account. An unknown link, a stopped one and one that ran out are the same 404.
 *
 * **It says what is wanted and nothing about what is there**: no file, name, number, message or reason. Read this before
 * adding a field, because the link gets passed on.
 */
export interface FinanceCrmLinkView {
    firmName: string;

    /** The workspace the firm's people and clients sign in to, for the way to the full page. */
    workspaceSlug: Nullable<string>;

    clientName: string;
    month: Nullable<string>;
    dueOn: string;
    items: FinanceCrmLinkItem[];
    expiresAt: IsoDateTime;
}

/** `POST /paper-links/:token/papers` (`multipart/form-data`: `file`, `requestItemId`): the item it answered, now. */
export type FinanceCrmLinkPaperResponse = FinanceCrmLinkItem;
