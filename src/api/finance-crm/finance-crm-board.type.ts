import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { FinanceCrmJobState } from './finance-crm-job-state.enum.js';
import type { FinanceCrmJob } from './finance-crm-job.type.js';
import type { FinanceCrmStandInNow } from './finance-crm-stand-in.type.js';

/** `GET /today`: the caller's own work, and that of the accountants they stand in for now. */
export interface FinanceCrmToday {
    today: string;

    /** Open and past their legal date, oldest first. */
    late: FinanceCrmJob[];

    /** Due within the next days, nearest first; `isWaiting` says which are waiting for the client. */
    upcoming: FinanceCrmJob[];

    /** The last day `upcoming` reaches. */
    upcomingUntil: string;

    /** Others' jobs waiting for the caller's review. */
    toReview: FinanceCrmJob[];

    /** Of every job of the caller due this calendar month. */
    monthTotalCount: number;
    monthFinishedCount: number;

    /** Over the clients the caller looks after: papers nobody has looked at, and requests past their day. */
    newPaperCount: number;
    overdueRequestCount: number;

    /** What clients asked for and nobody has taken, and what the caller took and has not answered. */
    newAskCount: number;
    takenAskCount: number;

    /** Whether a list was cut short; the full one is `GET /jobs`. */
    isCutShort: boolean;
}

/** One duty heading of the month. */
export interface FinanceCrmMonthColumn {
    dutyRuleId: UUID;
    name: LocalizedText;

    /** The dates its jobs fall due this month, usually one. */
    legalDates: string[];
    isDateUnconfirmed: boolean;
}

/** One client under one duty. */
export interface FinanceCrmMonthCell {
    jobId: UUID;
    dutyRuleId: UUID;
    state: FinanceCrmJobState;
    isLate: boolean;
    isWaiting: boolean;
    legalDate: string;
    periodStart: Nullable<string>;
    periodEnd: Nullable<string>;
    assigneeUserId: Nullable<UUID>;
}

export interface FinanceCrmMonthRow {
    clientId: UUID;
    clientName: string;
    accountantUserId: Nullable<UUID>;

    /** Who stands in now for the accountant. */
    standIn: Nullable<FinanceCrmStandInNow>;

    cells: FinanceCrmMonthCell[];

    /** The client's one-off jobs due this month. */
    otherOpenCount: number;
    otherFinishedCount: number;
}

/** `GET /month?month=2027-01`: every client the caller may see against every duty due in that calendar month. */
export interface FinanceCrmMonth {
    month: string;
    today: string;
    columns: FinanceCrmMonthColumn[];
    rows: FinanceCrmMonthRow[];

    /** Counts over the rows, before any filter by state. */
    finishedCount: number;
    openCount: number;
    lateCount: number;
    waitingCount: number;
}

/** One person's work before one legal date. */
export interface FinanceCrmTeamDate {
    legalDate: string;
    openCount: number;
    waitingCount: number;
    finishedCount: number;
}

export interface FinanceCrmTeamMember {
    /** Null for work nobody has: the client has no accountant and the job names nobody. */
    userId: Nullable<UUID>;
    clientCount: number;
    openCount: number;
    lateCount: number;
    dates: FinanceCrmTeamDate[];
}

/** `GET /team`: who has how much left before each date. */
export interface FinanceCrmTeam {
    today: string;
    until: string;

    /** Every legal date in the window, nearest first, so each row can be drawn against the same columns. */
    legalDates: string[];
    members: FinanceCrmTeamMember[];
}
