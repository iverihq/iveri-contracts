import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelCostSplitMethod } from './parcel-cost-split-method.enum.js';

/** One person's part of a shared cost. */
export interface ParcelCostSplitPart {
    personId: UUID;
    /** In the split's currency, minor units; the parts add up to its total exactly. */
    amountMinor: number;
    /** The part as basis points of the total (10000 is all of it). */
    shareBasisPoints: number;
    /** In lari at the entries' own rates; null while one of them is pending. */
    lariMinor: Nullable<number>;
}

/**
 * A cost shared between the household's people, on one ledger entry or on an order (its goods, the shop's shipping and
 * its refunds, shared the same way). Who paid is owed every other person's part. A split never changes a household
 * figure: Overview, Money and Reports count the entry once, as before.
 */
export interface ParcelCostSplit {
    id: UUID;
    ledgerEntryId: Nullable<UUID>;
    orderId: Nullable<UUID>;
    method: ParcelCostSplitMethod;
    payerPersonId: UUID;
    /** The entry's day, or the order's. */
    date: string;
    /** What is shared, in its currency: the entry, or the order's own entries together (refunds taken off). */
    totalMinor: number;
    currency: string;
    lariMinor: Nullable<number>;
    /** The shop, the forwarder or the entry's note, for a person to recognise it. */
    label: string;
    parts: ParcelCostSplitPart[];
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/**
 * Share an entry or an order. `equal` needs only the people; `amount` gives each an `amountMinor` adding up to the
 * total; `share` gives each `shareBasisPoints` adding up to 10000. A person appears once; the payer need not have a part.
 */
export interface SaveParcelCostSplitRequest {
    method: ParcelCostSplitMethod;
    payerPersonId: UUID;
    parts: { personId: UUID; amountMinor?: number; shareBasisPoints?: number }[];
}

/** Money one person gave another to settle what they owed, in lari. */
export interface ParcelSettlement {
    id: UUID;
    fromPersonId: UUID;
    toPersonId: UUID;
    /** Lari, minor units. */
    amountMinor: number;
    date: string;
    fromMoneyAccountId: Nullable<UUID>;
    toMoneyAccountId: Nullable<UUID>;
    /** The transfer written between the two accounts when both were named. */
    transferEntryId: Nullable<UUID>;
    note: Nullable<string>;
    createdAt: IsoDateTime;
}

/**
 * Record a settle-up. Naming both money accounts (each in lari) also writes a transfer between them, which is never
 * spending.
 */
export interface CreateParcelSettlementRequest {
    fromPersonId: UUID;
    toPersonId: UUID;
    amountMinor: number;
    date?: Nullable<string>;
    fromMoneyAccountId?: Nullable<UUID>;
    toMoneyAccountId?: Nullable<UUID>;
    note?: Nullable<string>;
}

/** Where one person stands, in lari. Positive `balanceMinor` is owed to them; negative they owe. */
export interface ParcelPersonBalance {
    personId: UUID;
    /** Others' parts of what this person paid. */
    paidForOthersMinor: number;
    /** This person's parts of what others paid. */
    owesMinor: number;
    /** Settlements this person paid and received. */
    settledPaidMinor: number;
    settledReceivedMinor: number;
    balanceMinor: number;
}

/** Who owes whom, fewest payments first. */
export interface ParcelDebt {
    fromPersonId: UUID;
    toPersonId: UUID;
    amountMinor: number;
}

/** The household's shared costs, in lari. Splits whose rate is pending are counted in `pendingCount`, not in a sum. */
export interface ParcelSharedCostsSummary {
    people: ParcelPersonBalance[];
    debts: ParcelDebt[];
    splitCount: number;
    pendingCount: number;
}
