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

/**
 * `GET /portal/contact?clientId=`: what the firm has written down about the signed-in person at this company, as far as
 * it is theirs to know. What the firm decides about them, such as who is asked for papers, is not in it.
 */
export interface FinanceCrmPortalContact {
    clientId: UUID;
    name: string;

    /** Read only. It is what lets them in, so only the firm changes it. */
    email: Nullable<string>;
    phone: Nullable<string>;

    /** The language the firm's emails and messages reach them in. */
    localeCode: string;
}

/**
 * `PUT /portal/contact?clientId=`: the person corrects it. All three are sent, `phone: null` takes the number away. It
 * changes this company only, and is written to the firm's access log as `contact-changed`.
 */
export interface SaveFinanceCrmPortalContactBody {
    name: string;
    phone: Nullable<string>;
    localeCode: string;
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
