import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmAskKind } from './finance-crm-ask-kind.enum.js';
import type { FinanceCrmAskState } from './finance-crm-ask-state.enum.js';

/** Something a client's person asked the firm for, as staff read it. */
export interface FinanceCrmAsk {
    id: UUID;
    clientId: UUID;
    clientName: string;
    kind: FinanceCrmAskKind;
    text: string;

    /** The day the client would like it by: a wish, not a promise. */
    wantedOn: Nullable<string>;
    state: FinanceCrmAskState;

    /** Open, and `wantedOn` has passed on the firm's calendar. */
    isLate: boolean;
    askedByName: string;
    takenByUserId: Nullable<UUID>;

    /** What the firm answered. Every person of the client reads it. */
    answer: Nullable<string>;

    /** A paper given with the answer. It is shared with the client. */
    answerPaperId: Nullable<UUID>;
    closedByUserId: Nullable<UUID>;
    closedAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/** `GET /asks?isOpen=&clientId=`: the open ones oldest first, the closed ones newest first. */
export type FinanceCrmAsksPage = CursorPage<FinanceCrmAsk>;

/** `POST /asks/:id/answer`. `isDeclined` closes it as not done, and then the answer has to say why. */
export interface AnswerFinanceCrmAskBody {
    answer?: Nullable<string>;
    paperId?: Nullable<UUID>;
    isDeclined?: boolean;
}

/** The same, as the client's people read it. */
export interface FinanceCrmPortalAsk {
    id: UUID;
    kind: FinanceCrmAskKind;
    text: string;
    wantedOn: Nullable<string>;
    state: FinanceCrmAskState;
    askedByName: string;

    /** Whether the reader asked for it, and so may withdraw it. */
    isMine: boolean;
    answer: Nullable<string>;
    answerPaperId: Nullable<UUID>;
    answerPaperName: Nullable<string>;
    closedAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/** `GET /portal/asks?clientId=`: the open ones, then those closed lately. */
export interface FinanceCrmPortalAsks {
    items: FinanceCrmPortalAsk[];
}

/** `POST /portal/asks`. */
export interface AddFinanceCrmPortalAskBody {
    /** Chosen by the page, so that a double tap or a retry is one ask. */
    id: UUID;
    clientId: UUID;
    kind: FinanceCrmAskKind;
    text: string;
    wantedOn?: Nullable<string>;
}
