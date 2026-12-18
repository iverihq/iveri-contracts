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
    /** The business whose money this is; null for the household's own (see `ParcelBusiness`). */
    businessId: Nullable<UUID>;
}

export interface SaveParcelMoneyAccountRequest {
    name: string;
    kind: ParcelMoneyAccountKind;
    currency: string;
    lastFour?: Nullable<string>;
    openingBalanceMinor?: number;
    /** Set when the account is created; a business route sets its own. Fixed afterwards. */
    businessId?: Nullable<UUID>;
}

/**
 * The part of a ledger entry in the categories a list was filtered by, split as Spending splits it: the whole entry
 * when its own category (or its order's) is one of them, else, for an order's goods, shipping or refund naming none, the
 * share of its items in those categories by what each cost. Summed over a filtered list, the lari shares equal the
 * overview's total under the same filters (transfers aside, which are never spending).
 */
export interface ParcelLedgerCategoryShare {
    /** In the entry's own currency, minor units; negative for a refund. */
    amountMinor: number;
    /** In lari, minor units; null while the entry's rate is pending, as `lari.amountMinor` is. */
    lariMinor: Nullable<number>;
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
    /**
     * The business whose books hold the entry: written by a sale, a sale return or an expense, or paid from or into one of
     * the business's money accounts (transfers never). Null for the household's own. A household figure leaves out
     * every entry with one.
     */
    businessId: Nullable<UUID>;
    saleId: Nullable<UUID>;
    saleReturnId: Nullable<UUID>;
    expenseId: Nullable<UUID>;
    /**
     * Present only when the list was filtered by category (`categoryIds` or `categoryId`): how much of this entry is in
     * those categories, for a client to show "60 ₾ of 100 ₾ in Clothes" and to sum.
     */
    categoryShare?: ParcelLedgerCategoryShare;
    /** The bank statement line attached to this entry, when one is. */
    bankLineId?: Nullable<UUID>;
    /** The shared cost this entry belongs to (its own, or its order's), when shared between people. */
    costSplitId?: Nullable<UUID>;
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
