import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmNoticeAudience } from './finance-crm-notice-audience.enum.js';

/** One text the firm tells many clients at once. It is not changed afterwards, only taken back. */
export interface FinanceCrmNotice {
    id: UUID;
    title: string;
    text: string;
    audience: FinanceCrmNoticeAudience;
    dutyRuleId: Nullable<UUID>;

    /** The last day it is shown to clients. Null shows it until it is taken back. */
    shownUntil: Nullable<string>;
    isEmailed: boolean;

    /** The clients it was for when it was posted. A client who joins later does not get it. */
    clientCount: number;

    /** Clients of whom at least one person has read it. */
    readClientCount: number;

    /** Clients with nobody who has joined their page, so nobody there can read it. */
    unreachableClientCount: number;
    postedByUserId: UUID;
    withdrawnAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/** `GET /notices`, newest first. */
export type FinanceCrmNoticesPage = CursorPage<FinanceCrmNotice>;

/** `POST /notices`. */
export interface PostFinanceCrmNoticeBody {
    /** Chosen by the page, so that a double tap or a retry is one notice. */
    id: UUID;
    title: string;
    text: string;
    audience: FinanceCrmNoticeAudience;

    /** With `duty`. */
    dutyRuleId?: Nullable<UUID>;

    /** With `chosen`, at most `noticeChosenClients`. */
    clientIds?: UUID[];
    shownUntil?: Nullable<string>;

    /** Also email the clients' people that there is something to read. The email holds neither the title nor the text. */
    isEmailed: boolean;
}

/** `GET /notices/audience?audience=&dutyRuleId=`: how many it would reach. */
export interface FinanceCrmNoticeReach {
    clientCount: number;
    unreachableClientCount: number;
}

/** Whether one client has read it. */
export interface FinanceCrmNoticeClient {
    clientId: UUID;
    clientName: string;
    hasPeople: boolean;
    readAt: Nullable<IsoDateTime>;
}

/** `GET /notices/:id/clients`: those who have not read it first. */
export interface FinanceCrmNoticeClients {
    items: FinanceCrmNoticeClient[];

    /** Whether the list was cut short. */
    isCutShort: boolean;
}

/** A notice as a client's person reads it. */
export interface FinanceCrmPortalNotice {
    id: UUID;
    title: string;
    text: string;
    createdAt: IsoDateTime;

    /** Whether this person has read it. `PUT /portal/notices/:id/read` says so. */
    isRead: boolean;
}

/** `GET /portal/notices?clientId=`: those still shown, newest first. */
export interface FinanceCrmPortalNotices {
    items: FinanceCrmPortalNotice[];
}
