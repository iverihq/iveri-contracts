import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelBudgetScope } from './parcel-budget-scope.enum.js';
import type { ParcelChargeKind } from './parcel-charge-kind.enum.js';
import type { ParcelLedgerKind } from './parcel-ledger-kind.enum.js';
import type { ParcelMoneyAccountKind } from './parcel-money-account-kind.enum.js';
import type { ParcelAmount, ParcelMoney } from './parcel-money.type.js';

/** Money paid outside an order (customs duty, insurance, home delivery), on a parcel or a whole flight. */
export interface ParcelCharge extends ParcelAmount {
    id: UUID;
    parcelId: Nullable<UUID>;
    flight: Nullable<string>;
    kind: ParcelChargeKind;
    isPaid: boolean;
    paidOn: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface SaveParcelChargeRequest {
    parcelId?: Nullable<UUID>;
    flight?: Nullable<string>;
    kind: ParcelChargeKind;
    amountMinor: number;
    currency: string;
    isPaid: boolean;
    paidOn?: Nullable<string>;
}

/** Where money sits. `label` names it; at most the last four digits of a card, never more. */
export interface ParcelMoneyAccount {
    id: UUID;
    name: string;
    kind: ParcelMoneyAccountKind;
    currency: string;
    lastFour: Nullable<string>;
    openingBalanceMinor: number;
    balanceMinor: number;
    isActive: boolean;
}

export interface SaveParcelMoneyAccountRequest {
    name: string;
    kind: ParcelMoneyAccountKind;
    currency: string;
    lastFour?: Nullable<string>;
    openingBalanceMinor?: number;
}

/**
 * One payment, refund or transfer. An order, a fee, a charge and a refund create their entries by themselves; only
 * amounts with no source row are entered by hand. An entry in a closed month is never edited: a correction is new.
 */
export interface ParcelLedgerEntry extends ParcelAmount {
    id: UUID;
    /** `YYYY-MM-DD`, the day the money moved: the date its rate is read for. */
    date: string;
    /** No date was known; the importer used the parcel's arrival or reception. */
    isDatedByApproximation: boolean;
    kind: ParcelLedgerKind;
    personId: Nullable<UUID>;
    categoryId: Nullable<UUID>;
    moneyAccountId: Nullable<UUID>;
    /** The other side of a transfer. */
    toMoneyAccountId: Nullable<UUID>;
    orderId: Nullable<UUID>;
    parcelId: Nullable<UUID>;
    chargeId: Nullable<UUID>;
    note: Nullable<string>;
    /** Entered by hand rather than derived from an order, fee, charge or refund. */
    isManual: boolean;
    /** A rate a person entered (what their bank charged) instead of NBG's; shown as such. */
    rateOverride: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface SaveParcelLedgerEntryRequest {
    date: string;
    amountMinor: number;
    currency: string;
    kind: ParcelLedgerKind;
    personId?: Nullable<UUID>;
    categoryId?: Nullable<UUID>;
    moneyAccountId?: Nullable<UUID>;
    toMoneyAccountId?: Nullable<UUID>;
    orderId?: Nullable<UUID>;
    parcelId?: Nullable<UUID>;
    note?: Nullable<string>;
    rateOverride?: Nullable<string>;
}

/** Changes what may change on a derived entry: its category, person, money account and rate override. */
export interface UpdateParcelLedgerEntryRequest {
    personId?: Nullable<UUID>;
    categoryId?: Nullable<UUID>;
    moneyAccountId?: Nullable<UUID>;
    note?: Nullable<string>;
    rateOverride?: Nullable<string>;
}

/** A refund: a negative entry tied to its order, and optionally the items that went back. */
export interface CreateParcelRefundRequest {
    orderId: UUID;
    date?: Nullable<string>;
    amountMinor: number;
    currency: string;
    items?: { orderItemId: UUID; quantity: number }[];
}

export interface ParcelLedgerQuery {
    month?: string;
    from?: string;
    to?: string;
    personId?: UUID;
    categoryId?: UUID;
    kind?: ParcelLedgerKind;
    moneyAccountId?: UUID;
    cursor?: string;
    limit?: number;
}

/** A monthly limit in lari, with what is spent against it this month. */
export interface ParcelBudget {
    id: UUID;
    scope: ParcelBudgetScope;
    categoryId: Nullable<UUID>;
    personId: Nullable<UUID>;
    limit: ParcelMoney;
    /** The month the spent figure is for, `YYYY-MM`. */
    month: string;
    spentMinor: number;
    /** Whole percent of the limit spent. */
    percent: number;
}

export interface SaveParcelBudgetRequest {
    scope: ParcelBudgetScope;
    categoryId?: Nullable<UUID>;
    personId?: Nullable<UUID>;
    limitMinor: number;
}
