import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmFeeChargeKind } from './finance-crm-fee-charge-kind.enum.js';
import type { FinanceCrmFeeBalance } from './finance-crm-fee.type.js';

/** A charge as the client's people read it. */
export interface FinanceCrmPortalFeeCharge {
    id: UUID;
    kind: FinanceCrmFeeChargeKind;
    month: Nullable<string>;
    title: Nullable<string>;
    amountMinor: number;
    dueOn: string;
    coveredMinor: number;
    isOverdue: boolean;
}

export interface FinanceCrmPortalFeePayment {
    id: UUID;
    amountMinor: number;
    paidOn: string;
}

/**
 * `GET /portal/fees?clientId=`, for the people the firm chose; a 404 for anybody else. It is the firm's own record, neither
 * an invoice nor proof of payment, and a screen that shows it says so. No note, reason or cancelled line is in it.
 */
export interface FinanceCrmPortalFees {
    clientId: UUID;
    balance: FinanceCrmFeeBalance;

    /** The monthly fee charged for this month. */
    monthlyMinor: Nullable<number>;
    charges: FinanceCrmPortalFeeCharge[];
    payments: FinanceCrmPortalFeePayment[];
}
