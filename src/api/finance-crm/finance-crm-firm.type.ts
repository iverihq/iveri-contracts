import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { FinanceCrmFirmClosure } from './finance-crm-firm-closure.type.js';

/** `GET /firm`: how the firm works. A firm that never saved any reads the defaults. */
export interface FinanceCrmFirm {
    /** IANA name; every "today" and every deadline is a day here. */
    timeZone: string;

    /** Today, as `YYYY-MM-DD` in that zone, so no screen takes it from the reader's clock. */
    today: string;

    /** The firm wants work finished this many working days before the legal date. */
    internalDaysBefore: number;

    /** How many days before a legal date people are reminded of what is not filed, largest first, e.g. `[5, 1]`. */
    reminderDaysBefore: number[];

    /**
     * When a client is reminded of papers that have not come, in days from the request's `dueOn`: `[-2, 1, 4]` is two
     * days before and one and four after. Empty never reminds.
     */
    paperReminderDays: number[];

    /**
     * How many years a client who left is kept, from the end of the last year the firm has anything of theirs for.
     * The firm's own choice, never a statement of what the law asks.
     */
    keepYears: number;

    /**
     * When a client is emailed that a payment to the firm is late, in days after the day it was due: `[3, 14]`. Empty, as at
     * first, never writes.
     */
    feeReminderDays: number[];

    /** Whether staff may type time on jobs. */
    tracksTime: boolean;

    /**
     * What an hour of work costs the firm on average, in tetri, as its owner typed it. Null when they typed none, **and for
     * whoever may not read fees**.
     */
    hourCostMinor: Nullable<number>;

    /** Null unless the firm asked to leave. */
    closure: Nullable<FinanceCrmFirmClosure>;

    /** Null until settings are saved. */
    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /firm`. */
export interface UpdateFinanceCrmFirmBody {
    timeZone: string;
    internalDaysBefore: number;
    reminderDaysBefore: number[];

    /** Left out leaves them alone. */
    paperReminderDays?: number[];

    /** Left out leaves it alone. */
    keepYears?: number;

    /** Left out leaves them alone. */
    feeReminderDays?: number[];

    /** Left out leaves it alone. */
    tracksTime?: boolean;

    /** Left out leaves it alone; null takes it away. Only for whoever may manage fees. */
    hourCostMinor?: Nullable<number>;
}
