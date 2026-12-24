import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCostKind } from './dealer-cost-kind.enum.js';
import type { DealerMoney } from './dealer-money.type.js';
import type { DealerMovementKind } from './dealer-movement-kind.enum.js';
import type { DealerPaymentMethod } from './dealer-payment.enum.js';
import type { DealerReportCar } from './dealer-report.type.js';

/** `GET /reports/movements` and `GET /reports/unpaid-bills` need `dealer-crm:cost:read` and `dealer-crm:payment:read`. */
export interface DealerReportShipment {
    id: UUID;
    /** Its number, else its vessel or booking; null when it has none of them. */
    name: Nullable<string>;
}

/** Money that came to the company or left it. The amount is always above zero, and the kind says which way it went. */
export interface DealerMovement extends DealerMoney {
    id: UUID;
    kind: DealerMovementKind;
    /** The day it was paid, `YYYY-MM-DD`. */
    paidOn: string;
    /** How a client paid or was paid back. Null for a bill: how the company paid is not recorded. */
    method: Nullable<DealerPaymentMethod>;
    /** What a bill was for. Null for a client's money. */
    costKind: Nullable<DealerCostKind>;
    supplierName: Nullable<string>;
    dealId: Nullable<UUID>;
    /** Null for a bill, and without `dealer-crm:client:read`. */
    clientName: Nullable<string>;
    /** Null for a shared bill, and while a deal has no car yet. */
    car: Nullable<DealerReportCar>;
    /** Only for a shared bill. */
    shipment: Nullable<DealerReportShipment>;
    note: Nullable<string>;
}

export interface DealerReceivedByMethod {
    method: DealerPaymentMethod;
    amountMinor: number;
}

/** One currency's money. Currencies are never added together. */
export interface DealerMovementTotal {
    currency: string;
    inMinor: number;
    outMinor: number;
    /** `inMinor` by how clients paid it, only the ways used. Money given back is not taken off. */
    received: DealerReceivedByMethod[];
}

/**
 * `GET /reports/movements?from=&to=` (`DealerReportQuery`): what came in and went out between two days, both included.
 * A line taken back is left out with its correction. So is what never passed through the company: a client's payment
 * straight to a supplier, and a car given in part payment.
 */
export interface DealerMovementReport {
    from: string;
    to: string;
    /** Counts every movement, whatever the list below holds. */
    totals: DealerMovementTotal[];
    /** The latest first, at most `DEALER_LIMITS.movementRows`. */
    movements: DealerMovement[];
    isCut: boolean;
}

/** A bill the company has and nobody marked paid. */
export interface DealerUnpaidBill extends DealerMoney {
    id: UUID;
    costKind: DealerCostKind;
    supplierName: Nullable<string>;
    /** The day of the bill. */
    spentOn: string;
    dueOn: Nullable<string>;
    /** One of the two is set. */
    car: Nullable<DealerReportCar>;
    shipment: Nullable<DealerReportShipment>;
}

export interface DealerUnpaidBillTotal {
    currency: string;
    owedMinor: number;
    /** The part whose day has passed. */
    overdueMinor: number;
}

/** `GET /reports/unpaid-bills`: what the company owes today. */
export interface DealerUnpaidBillReport {
    /** The company's own day this was worked out on. */
    asOf: string;
    /** Counts every bill, whatever the list below holds. */
    totals: DealerUnpaidBillTotal[];
    /** The nearest day first, those with no day last; at most `DEALER_LIMITS.listRows`. */
    bills: DealerUnpaidBill[];
    isCut: boolean;
}
