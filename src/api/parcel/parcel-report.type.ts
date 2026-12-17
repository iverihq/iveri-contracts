import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelMoneyFilterQuery } from './parcel-filter.type.js';
import type { ParcelLedgerKind } from './parcel-ledger-kind.enum.js';
import type { ParcelLedgerEntry } from './parcel-ledger.type.js';
import type { ParcelReportGroup } from './parcel-report-group.enum.js';
import type { ParcelStatus } from './parcel-status.enum.js';

/**
 * The query a spending report takes. `from` and `to` are `YYYY-MM-DD`, both included. The singular filters still work
 * and join their plural one (`ParcelMoneyFilterQuery`).
 */
export interface ParcelSpendingReportQuery extends ParcelMoneyFilterQuery {
    from: string;
    to: string;
    groupBy: ParcelReportGroup;
    personId?: UUID;
    categoryId?: UUID;
    countryCode?: string;
    shopId?: UUID;
    forwarderId?: UUID;
}

/**
 * One group of a spending report, every figure in lari minor units. Goods and transport are kept apart and together;
 * fees are always three numbers: paid, owed (set and not paid) and estimated (before weighing). Amounts whose rate is
 * still pending are counted in `pendingCount`, never guessed into the totals.
 */
export interface ParcelReportRow {
    /** The group's id or key: a month `YYYY-MM`, a person's id, a kind… */
    key: string;
    /** A name the client shows as it is (a person, a shop); null when the client names `key` itself. */
    label: Nullable<string>;
    goodsMinor: number;
    shopShippingMinor: number;
    transportPaidMinor: number;
    transportOwedMinor: number;
    transportEstimatedMinor: number;
    customsMinor: number;
    otherMinor: number;
    refundsMinor: number;
    /** Everything paid, refunds taken off. Owed and estimated are not in it. */
    totalPaidMinor: number;
    entryCount: number;
    pendingCount: number;
}

export interface ParcelSpendingReport {
    query: ParcelSpendingReportQuery;
    rows: ParcelReportRow[];
    total: ParcelReportRow;
    /**
     * Ledger amounts of the period, under the filters, still waiting for a rate (unweighed fee estimates are not
     * counted), the same figure as the overview's, for "N amounts waiting for a rate".
     */
    pendingRateCount: number;
}

/** One total of a monthly statement, in lari and in the original currency. */
export interface ParcelStatementTotal {
    key: string;
    label: Nullable<string>;
    lariMinor: number;
    /** Per original currency, minor units. */
    byCurrency: Record<string, number>;
}

/** A month's statement: every entry, and totals by person, category, kind and currency. */
export interface ParcelMonthlyStatement {
    month: string;
    isClosed: boolean;
    entries: ParcelLedgerEntry[];
    byPerson: ParcelStatementTotal[];
    byCategory: ParcelStatementTotal[];
    byKind: (ParcelStatementTotal & { kind: ParcelLedgerKind })[];
    byCurrency: ParcelStatementTotal[];
    totalLariMinor: number;
    pendingCount: number;
}

/**
 * One parcel's part of a customs room. A box holding goods from several shops counts in one room per shop's platform
 * (`isShare`): undeclared, each item at what was paid for it; declared, the declared value split by what each shop's
 * items cost, so the parts add up to the declared value.
 */
export interface ParcelCustomsRoomParcel {
    parcelId: UUID;
    /** At the warehouse, in transit or arrived: a parcel counts until it is delivered. */
    status: ParcelStatus;
    /** This parcel's part in lari, minor units; null while a rate is pending. */
    lariMinor: Nullable<number>;
    /** The part is what was paid for the items, because nothing was declared yet. */
    isEstimate: boolean;
    /** Only part of the parcel counts here: it holds goods from several shops. */
    isShare: boolean;
}

/**
 * How much of the duty-free limit one person has used on one open flight, grouped as the rule counts (per platform
 * for Georgia). A flight is open while any of its parcels is at the warehouse, in transit or arrived and not yet
 * delivered. A parcel with no flight yet counts in the `flight: null` room.
 */
export interface ParcelCustomsRoom {
    personId: UUID;
    flight: Nullable<string>;
    /** The shop domain the rule counts per; null when the rule does not count per platform. */
    platform: Nullable<string>;
    limitMinor: number;
    usedMinor: number;
    remainingMinor: number;
    /** Whole percent of the limit used. */
    percent: number;
    /** Some value is the order's price paid, because nothing was declared yet. */
    isEstimate: boolean;
    /** Some amount had no rate yet, so `usedMinor` is short of it. */
    hasPendingRate: boolean;
    parcelIds: UUID[];
    /** Each parcel's part, in `parcelIds` order. */
    parcels: ParcelCustomsRoomParcel[];
}
