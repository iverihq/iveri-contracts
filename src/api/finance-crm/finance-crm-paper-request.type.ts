import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmPaperKind } from './finance-crm-paper-kind.enum.js';
import type { FinanceCrmRequestItemState } from './finance-crm-request-item-state.enum.js';

/** One paper being asked for. */
export interface FinanceCrmRequestItemBody {
    kind: FinanceCrmPaperKind;

    /** Staff's own words, "TBC statement, both accounts". Null shows the kind's name. **Read by whoever holds the link.** */
    title?: Nullable<string>;
}

export interface FinanceCrmRequestItem {
    id: UUID;
    kind: FinanceCrmPaperKind;
    title: Nullable<string>;
    state: FinanceCrmRequestItemState;
    paperCount: number;

    /** Why the last paper was returned. Set only while the state is `returned`. */
    returnReason: Nullable<string>;
}

/** What was asked of one client: once, or for one month of a repeating request. */
export interface FinanceCrmPaperRequest {
    id: UUID;
    clientId: UUID;
    clientName: string;

    /** The month the papers are about, `YYYY-MM`. */
    month: Nullable<string>;

    /** When the client is asked to have sent everything. The firm's own wish, not a legal date. */
    dueOn: string;

    /** Open, something is missing, and `dueOn` has passed. */
    isOverdue: boolean;

    /** For the client's signed-in people. **Never shown behind a link and never emailed.** */
    message: Nullable<string>;

    /** The job that waits for it: while something is missing, the job answers `isWaiting`. */
    jobId: Nullable<UUID>;

    /** The repeating request that made it. */
    planId: Nullable<UUID>;

    items: FinanceCrmRequestItem[];

    /** Items `missing` or `returned`. */
    missingCount: number;

    /** Items `arrived`: waiting for staff to look. */
    arrivedCount: number;

    /** When it was last emailed, and how many times. */
    lastSentAt: Nullable<IsoDateTime>;
    sentCount: number;

    /** The next day a reminder goes out if something is still missing. */
    nextReminderOn: Nullable<string>;

    /** How many of the client's people it is emailed to. Zero means nobody is being asked. */
    recipientCount: number;

    /** It closes by itself once every item is checked or there is nothing to send; then `closedByUserId` is null. */
    closedAt: Nullable<IsoDateTime>;
    closedByUserId: Nullable<UUID>;

    createdByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

/** `GET /paper-requests`, nearest `dueOn` first. */
export type FinanceCrmPaperRequestsPage = CursorPage<FinanceCrmPaperRequest>;

/** `POST /paper-requests`. */
export interface CreateFinanceCrmPaperRequestBody {
    clientId: UUID;
    month?: Nullable<string>;
    dueOn: string;
    message?: Nullable<string>;
    jobId?: Nullable<UUID>;
    items: FinanceCrmRequestItemBody[];

    /** Whether to email the client's people now. Otherwise nothing goes out until somebody presses send. */
    isSentNow: boolean;
}

/** `PATCH /paper-requests/:id`. A field left out is left alone. */
export interface UpdateFinanceCrmPaperRequestBody {
    dueOn?: string;
    message?: Nullable<string>;
    jobId?: Nullable<UUID>;
}

/** `PUT /paper-requests/:id/items/:itemId/nothing-to-send` and `PUT /portal/request-items/:itemId/nothing-to-send`. */
export interface SetFinanceCrmNothingToSendBody {
    isNothingToSend: boolean;
}

/**
 * `POST /paper-requests/:id/links`: an address staff can paste into a chat. **Answered once and kept nowhere**; whoever
 * holds it can add papers to this one request and read nothing. `DELETE` on the same path stops every link of it.
 */
export interface FinanceCrmRequestLink {
    url: string;
    expiresAt: IsoDateTime;
}

/** A request that repeats every month for one client. */
export interface FinanceCrmRequestPlan {
    id: UUID;
    clientId: UUID;
    items: Required<FinanceCrmRequestItemBody>[];

    /** Days of the month **after** the one asked about: when it is sent, and when it should have come. 1 to 28. */
    sendDay: number;
    dueDay: number;

    message: Nullable<string>;

    /** The monthly deadline whose job waits for these papers. */
    dutyRuleId: Nullable<UUID>;

    /** The first month it asks about, `YYYY-MM`. */
    firstMonth: string;

    isOn: boolean;

    /** The day the next request goes out. Null while it is off or the client is not active. */
    nextSendOn: Nullable<string>;
    updatedAt: IsoDateTime;
}

/** `GET /clients/:id/request-plans`. */
export interface FinanceCrmRequestPlans {
    items: FinanceCrmRequestPlan[];
}

/**
 * `POST /clients/:id/request-plans` and `PUT /clients/:id/request-plans/:planId`. A change reaches requests made
 * afterwards, never those already sent.
 */
export interface SaveFinanceCrmRequestPlanBody {
    items: FinanceCrmRequestItemBody[];
    sendDay: number;
    dueDay: number;
    message?: Nullable<string>;
    dutyRuleId?: Nullable<UUID>;

    /** Defaults to the current month, so the first request goes out next month. */
    firstMonth?: string;
    isOn: boolean;
}
