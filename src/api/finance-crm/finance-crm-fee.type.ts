import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmClientStatus } from './finance-crm-client-status.enum.js';
import type { FinanceCrmFeeChargeKind } from './finance-crm-fee-charge-kind.enum.js';
import type { FinanceCrmFeePaymentMethod } from './finance-crm-fee-payment-method.enum.js';

/**
 * What a client pays the firm each month. Amounts are in tetri and are what the client pays, whatever they include: the
 * product works out no tax and issues no invoice.
 */
export interface FinanceCrmFeeAgreement {
    id: UUID;
    amountMinor: number;

    /** The first month it is charged for, `2026-11`. */
    fromMonth: string;

    /** The last month it is charged for, or null while it goes on. */
    lastMonth: Nullable<string>;

    /** The day of the month it is due, 1 to `feeDueDayMax`. */
    dueDay: number;

    /** Whether that day is in the month after the one it is for. */
    isDueNextMonth: boolean;
    note: Nullable<string>;
    createdAt: IsoDateTime;
}

/** A line that was a mistake. It stays in the list and counts for nothing. */
export interface FinanceCrmFeeCancellation {
    reason: string;
    cancelledByUserId: UUID;
    cancelledAt: IsoDateTime;
}

/** Something the client owes the firm for: a month of the fee, or an extra. */
export interface FinanceCrmFeeCharge {
    id: UUID;
    kind: FinanceCrmFeeChargeKind;

    /** Set for a monthly one, which a client's page titles itself. */
    month: Nullable<string>;

    /** Set for an extra one, in the words staff typed. */
    title: Nullable<string>;
    amountMinor: number;
    dueOn: string;

    /** How much of it the payments cover. They cover the oldest day first. Worked out when read. */
    coveredMinor: number;

    /** Not fully covered, and its day has passed on the firm's calendar. */
    isOverdue: boolean;
    cancellation: Nullable<FinanceCrmFeeCancellation>;
    createdAt: IsoDateTime;
}

/** Money that came in, as staff typed it. */
export interface FinanceCrmFeePayment {
    id: UUID;
    amountMinor: number;
    paidOn: string;
    method: FinanceCrmFeePaymentMethod;
    note: Nullable<string>;
    recordedByUserId: UUID;
    cancellation: Nullable<FinanceCrmFeeCancellation>;
    createdAt: IsoDateTime;
}

/** Where a client stands with the firm. Worked out when read, never stored. */
export interface FinanceCrmFeeBalance {
    /** Charged and not covered, whether due yet or not. */
    owedMinor: number;

    /** The part of `owedMinor` whose day has passed. */
    overdueMinor: number;

    /** The day of the oldest charge that is overdue. */
    overdueSince: Nullable<string>;

    /** Paid beyond everything charged; it covers what comes next. */
    creditMinor: number;
}

/** `GET /clients/:id/fees`, and the answer of every change to them. */
export interface FinanceCrmClientFees {
    clientId: UUID;
    balance: FinanceCrmFeeBalance;

    /** The one charged for this month, or the next to begin. */
    agreement: Nullable<FinanceCrmFeeAgreement>;

    /** Every one, newest first. */
    agreements: FinanceCrmFeeAgreement[];

    /** Newest day first, at most `feeLinesShown`. */
    charges: FinanceCrmFeeCharge[];

    /** Newest day first, at most `feeLinesShown`. */
    payments: FinanceCrmFeePayment[];

    /** When the client was last emailed that a payment is late. */
    lastRemindedAt: Nullable<IsoDateTime>;

    /** How many of the client's people see fees and can be emailed. With none, nobody is reminded. */
    remindedPeopleCount: number;
}

/** One client in `GET /fees`. */
export interface FinanceCrmFeeRow {
    clientId: UUID;
    clientName: string;
    clientStatus: FinanceCrmClientStatus;

    /** The monthly fee charged for this month. */
    monthlyMinor: Nullable<number>;
    balance: FinanceCrmFeeBalance;
    lastPaidOn: Nullable<string>;
    lastRemindedAt: Nullable<IsoDateTime>;
}

/** Over the clients the caller may see, whatever the list or the search. */
export interface FinanceCrmFeeTotals {
    monthlyMinor: number;
    owedMinor: number;
    overdueMinor: number;
    behindCount: number;

    /** Typed in with a day in this month. */
    paidThisMonthMinor: number;
}

/** `GET /fees`: the longest overdue first, then by name. */
export interface FinanceCrmFeesPage extends Paginated<FinanceCrmFeeRow> {
    totals: FinanceCrmFeeTotals;
}

/**
 * `PUT /clients/:id/fee-agreement`. The one before it ends the month before `fromMonth`; the same `fromMonth` replaces that
 * agreement. Months already charged keep their amount.
 */
export interface SetFinanceCrmFeeAgreementBody {
    amountMinor: number;

    /** At most `feeMonthsBack` months back and `feeMonthsAhead` ahead. */
    fromMonth: string;
    dueDay: number;
    isDueNextMonth: boolean;
    note?: Nullable<string>;
}

/** `POST /clients/:id/fee-agreement/end`. */
export interface EndFinanceCrmFeeAgreementBody {
    /** The last month that is charged. */
    lastMonth: string;
}

/** `POST /clients/:id/fee-charges`: an extra. */
export interface AddFinanceCrmFeeChargeBody {
    /** Made by the screen. Sent again it adds nothing and answers the same. */
    id: UUID;
    title: string;
    amountMinor: number;
    dueOn: string;
}

/** `PATCH /fee-charges/:id`. A field left out is left alone. */
export interface UpdateFinanceCrmFeeChargeBody {
    amountMinor?: number;
    dueOn?: string;
}

/** `POST /clients/:id/fee-payments`. */
export interface AddFinanceCrmFeePaymentBody {
    /** Made by the screen. Sent again it adds nothing and answers the same. */
    id: UUID;
    amountMinor: number;

    /** Today or earlier. */
    paidOn: string;
    method: FinanceCrmFeePaymentMethod;
    note?: Nullable<string>;
}

/** `POST /fee-charges/:id/cancel` and `POST /fee-payments/:id/cancel`. */
export interface CancelFinanceCrmFeeLineBody {
    /** Only the firm reads it. */
    reason: string;
}
