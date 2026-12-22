import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** Minutes somebody spent on a job. */
export interface FinanceCrmTimeLine {
    id: UUID;
    jobId: UUID;
    userId: UUID;
    workedOn: string;
    minutes: number;
    note: Nullable<string>;

    /** Whether the caller wrote it, and so may take it out. */
    isMine: boolean;
    createdAt: IsoDateTime;
}

/** `GET /jobs/:id/time`, and the answer of every change to it. */
export interface FinanceCrmJobTime {
    jobId: UUID;
    totalMinutes: number;

    /** Newest day first. */
    lines: FinanceCrmTimeLine[];
}

/** `POST /jobs/:id/time`. */
export interface AddFinanceCrmTimeLineBody {
    /** Made by the screen. Sent again it adds nothing and answers the same. */
    id: UUID;

    /** Today or earlier. */
    workedOn: string;

    /** 1 to `timeMinutesMax`. */
    minutes: number;
    note?: Nullable<string>;
}

/** One client in a month: the time it took beside what it was charged. */
export interface FinanceCrmTimeReportRow {
    clientId: UUID;
    clientName: string;
    minutes: number;

    /** The month's fee, and the extras due in that month. */
    chargedMinor: number;

    /** `chargedMinor` for each hour worked. Null without time. */
    perHourMinor: Nullable<number>;

    /** What the time cost at the firm's own `hourCostMinor`. Null when the firm typed none. */
    timeCostMinor: Nullable<number>;

    /** The time cost more than was charged. Never true without `hourCostMinor`. */
    isBelowCost: boolean;
}

/** `GET /reports/time?month=`: whoever paid least for an hour first. By client; it never says who worked how long. */
export interface FinanceCrmTimeReport {
    month: string;
    totalMinutes: number;
    totalChargedMinor: number;
    hourCostMinor: Nullable<number>;
    rows: FinanceCrmTimeReportRow[];
}
