import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { FinanceCrmFiledNotice } from './finance-crm-filed-notice.type.js';
import type { FinanceCrmJobState } from './finance-crm-job-state.enum.js';
import type { FinanceCrmStandInNow } from './finance-crm-stand-in.type.js';

/** One piece of work for one client: a deadline's period, or a one-off. */
export interface FinanceCrmJob {
    id: UUID;
    clientId: UUID;
    clientName: string;

    /** The deadline it came from and its name. Both null for a one-off, which has `title` instead. */
    dutyRuleId: Nullable<UUID>;
    dutyName: Nullable<LocalizedText>;
    title: Nullable<string>;

    /** The days the work is about: a month, a quarter or a year. Null for a one-off. */
    periodStart: Nullable<string>;
    periodEnd: Nullable<string>;

    /** The last day by law, already moved off a day off. Null only for a one-off without a date. */
    legalDate: Nullable<string>;

    /** When the firm wants it finished. */
    internalDate: Nullable<string>;

    /** Nobody has confirmed the deadline yet, so the date may be wrong. */
    isDateUnconfirmed: boolean;

    state: FinanceCrmJobState;

    /** Open, and its legal date has passed. */
    isLate: boolean;

    /** Open, and something is still to come from the client: `waitingFor`, or a request for it lacks a paper. */
    isWaiting: boolean;

    /** Papers asked for this job that have not come, over its open requests. */
    missingPaperCount: number;

    /** What is awaited, as staff wrote it, and since when. */
    waitingFor: Nullable<string>;
    waitingSince: Nullable<string>;

    /** Who does it: the person named on the job, or else the client's accountant. Null when neither is. */
    assigneeUserId: Nullable<UUID>;

    /** The person named on the job itself, null while it follows the client's accountant. */
    ownAssigneeUserId: Nullable<UUID>;

    /** Who stands in now for `assigneeUserId`. Only while that person is the client's accountant. */
    standIn: Nullable<FinanceCrmStandInNow>;

    reviewerUserId: Nullable<UUID>;

    stepCount: number;
    doneStepCount: number;

    /** Set when filed. The number is the one rs.ge gave, as the person typed it. */
    filingNumber: Nullable<string>;
    filedOn: Nullable<string>;

    /** Who marked it filed, done or not needed, and when. */
    finishedByUserId: Nullable<UUID>;
    finishedAt: Nullable<IsoDateTime>;
    notNeededReason: Nullable<string>;

    updatedAt: IsoDateTime;
}

export interface FinanceCrmJobStep {
    id: UUID;
    title: string;
    isDone: boolean;
    doneByUserId: Nullable<UUID>;
    doneAt: Nullable<IsoDateTime>;
}

/** `GET /jobs/:id`. */
export interface FinanceCrmJobDetail extends FinanceCrmJob {
    note: Nullable<string>;
    steps: FinanceCrmJobStep[];

    /** Where the deadline comes from, for a job made by one. */
    sourceName: Nullable<string>;
    sourceUrl: Nullable<string>;

    /** What is doubtful about the deadline. */
    dutyNote: Nullable<LocalizedText>;

    /** What the client was told about it, once it is filed. */
    filedNotice: Nullable<FinanceCrmFiledNotice>;
}

/** `GET /jobs`, nearest legal date first; the ones without a date last. */
export type FinanceCrmJobsPage = CursorPage<FinanceCrmJob>;

/** `POST /jobs`: a one-off, such as answering a letter. */
export interface CreateFinanceCrmJobBody {
    clientId: UUID;
    title: string;
    legalDate?: Nullable<string>;
    assigneeUserId?: Nullable<UUID>;
    templateId?: Nullable<UUID>;
    note?: Nullable<string>;
}

/** `PATCH /jobs/:id`. A field left out is left alone. */
export interface UpdateFinanceCrmJobBody {
    /** Between the three open states. Finishing has its own routes. */
    state?: FinanceCrmJobState.TO_DO | FinanceCrmJobState.IN_PROGRESS | FinanceCrmJobState.IN_REVIEW;

    internalDate?: Nullable<string>;

    /** Needs `finance-crm:client:manage` unless it is the caller themself. Null follows the client's accountant. */
    assigneeUserId?: Nullable<UUID>;

    /** What the client still has to send; null when it has come. */
    waitingFor?: Nullable<string>;

    note?: Nullable<string>;
}

/** `POST /jobs/:id/file`. */
export interface FileFinanceCrmJobBody {
    filingNumber?: Nullable<string>;

    /** Defaults to today. */
    filedOn?: string;
}

/** `POST /jobs/:id/not-needed`. */
export interface FinanceCrmJobNotNeededBody {
    reason: string;
}

/** `POST /jobs/:id/steps`. */
export interface AddFinanceCrmJobStepBody {
    title: string;
}

/** `PATCH /jobs/:id/steps/:stepId`. */
export interface UpdateFinanceCrmJobStepBody {
    isDone: boolean;
}

/** An open job whose deadline has moved since it was made. The job keeps its old date until a person accepts. */
export interface FinanceCrmDateChange {
    job: FinanceCrmJob;
    newLegalDate: string;
    newInternalDate: string;
}

/** `GET /jobs/date-changes`. */
export interface FinanceCrmDateChanges {
    items: FinanceCrmDateChange[];
}

/** `POST /jobs/date-changes/accept`. */
export interface AcceptFinanceCrmDateChangesBody {
    jobIds: UUID[];
}

export interface AcceptFinanceCrmDateChangesResponse {
    changedCount: number;
}
