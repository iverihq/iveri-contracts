import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCostKind } from './dealer-cost-kind.enum.js';
import type { DealerCostPayer } from './dealer-cost-payer.enum.js';
import type { DealerMoney, DealerTotal, DealerValuedMoney } from './dealer-money.type.js';

/**
 * Money spent, or expected to be spent, on a car. An estimate turns real when the bill arrives, and both amounts stay
 * side by side. A real cost never changes: a mistake is corrected by a line of its own that takes it back.
 */
export interface DealerCost {
    id: UUID;
    carId: UUID;
    kind: DealerCostKind;
    supplierName: Nullable<string>;
    note: Nullable<string>;
    planned: Nullable<DealerMoney>;
    /** Null while it is only an estimate. */
    real: Nullable<DealerValuedMoney>;
    /** The day of the bill, whose rate values it. */
    spentOn: Nullable<string>;
    /** The day the supplier must be paid by. */
    dueOn: Nullable<string>;
    paidOn: Nullable<string>;
    paidBy: Nullable<DealerCostPayer>;
    /** The line this one takes back. */
    correctsCostId: Nullable<UUID>;
    isCorrected: boolean;
    /** Recorded after the car was handed over, so it counts in the month it arrived. */
    isAfterHandover: boolean;
    /** The shared bill this is a part of, and its shipment. A part is paid and taken back only through its bill. */
    shipmentCostId: Nullable<UUID>;
    shipmentId: Nullable<UUID>;
    /** The job on the car this was spent on. */
    workItemId: Nullable<UUID>;
    /** The value of a car taken in part payment. Changed only through that payment. */
    isTradeIn: boolean;
    recordedByUserId: UUID;
    recordedAt: IsoDateTime;
}

/** `GET /cars/:carId/costs`. */
export interface DealerCarCosts {
    items: DealerCost[];
    /** True for somebody who may see only the costs of bringing the car here; the totals are then of those alone. */
    isImportOnly: boolean;
    real: DealerTotal;
    /** Every line at its real amount where there is one, and at its estimate where there is not. */
    expected: DealerTotal;
}

/** `POST /cars/:carId/costs`: an estimate (`plannedMinor`), a bill (`amountMinor` and `spentOn`), or both. */
export interface CreateDealerCostRequest {
    kind: DealerCostKind;
    currency: string;
    plannedMinor?: Nullable<number>;
    amountMinor?: Nullable<number>;
    spentOn?: Nullable<string>;
    dueOn?: Nullable<string>;
    paidOn?: Nullable<string>;
    supplierName?: Nullable<string>;
    note?: Nullable<string>;
    /** A job on the same car. */
    workItemId?: Nullable<UUID>;
}

/** `POST /costs/:costId/bill`: the bill for an estimate arrived. */
export interface SettleDealerCostRequest {
    amountMinor: number;
    currency: string;
    spentOn: string;
    dueOn?: Nullable<string>;
    paidOn?: Nullable<string>;
}

export interface PayDealerCostRequest {
    paidOn: string;
}

/** Takes a cost or a charge back with a line of its own. */
export interface CorrectDealerLineRequest {
    note: string;
}
