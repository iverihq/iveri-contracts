import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelBusinessProfitGroup } from './parcel-business-profit-group.enum.js';
import type { ParcelExportFormat } from './parcel-export-format.enum.js';
import type { ParcelLedgerKind } from './parcel-ledger-kind.enum.js';
import type { ParcelMoney } from './parcel-money.type.js';
import type { ParcelSaleChannel } from './parcel-sale-channel.enum.js';

/** Every figure of a business report is lari, minor units. `from`/`to` are `YYYY-MM-DD`, both included. */
export interface ParcelBusinessPeriodQuery {
    from?: string;
    to?: string;
}

/**
 * Profit and loss of one month (or the year), by the day each sale, return and expense belongs to, paid or not.
 * Net sales are sales less refunds; gross profit takes off the cost of the goods sold (units put back come off it);
 * profit takes off the sales' delivery costs and the expenses. Amounts still waiting for a rate are in no figure and
 * counted in `pendingCount`.
 */
export interface ParcelProfitLossRow {
    /** `YYYY-MM`, or `YYYY` for the year's total. */
    key: string;
    salesMinor: number;
    refundsMinor: number;
    netSalesMinor: number;
    costOfGoodsMinor: number;
    grossProfitMinor: number;
    sellingCostsMinor: number;
    expensesMinor: number;
    profitMinor: number;
    saleCount: number;
    unitsSold: number;
    pendingCount: number;
}

export interface ParcelProfitLoss {
    year: number;
    /** All twelve months, empty ones as zeros. */
    months: ParcelProfitLossRow[];
    total: ParcelProfitLossRow;
}

export interface ParcelProfitLossQuery {
    year: number;
}

export interface ParcelProfitQuery extends ParcelBusinessPeriodQuery {
    groupBy: ParcelBusinessProfitGroup;
}

/** Profit per sale, product, month or channel: revenue less cost of goods less selling costs. */
export interface ParcelProfitRow {
    /** A sale's or product's id, a month `YYYY-MM`, or a channel. */
    key: string;
    /** A buyer's or product's name for the client to show as it is; null when the client names `key` itself. */
    label: Nullable<string>;
    channel: Nullable<ParcelSaleChannel>;
    unitsSold: number;
    revenueMinor: number;
    costOfGoodsMinor: number;
    sellingCostsMinor: number;
    profitMinor: number;
    /** Profit as a share of revenue, basis points; null with no revenue. */
    marginBasisPoints: Nullable<number>;
}

export interface ParcelProfitReport {
    query: ParcelProfitQuery;
    rows: ParcelProfitRow[];
    total: ParcelProfitRow;
    pendingCount: number;
}

/** What went in and out of one of the business's money accounts in a period, in the account's own currency. */
export interface ParcelCashFlowRow {
    moneyAccountId: UUID;
    name: string;
    currency: string;
    openingMinor: number;
    inMinor: number;
    outMinor: number;
    closingMinor: number;
}

export interface ParcelCashFlow {
    query: ParcelBusinessPeriodQuery;
    rows: ParcelCashFlowRow[];
}

/** Stock on hand at landed cost, per variant. */
export interface ParcelStockValueRow {
    productId: UUID;
    variantId: UUID;
    productName: string;
    variantName: string;
    onHand: number;
    costMinor: number;
    /** On hand at the variant's asking price; null when it has none. */
    priceValueMinor: Nullable<number>;
}

export interface ParcelStockValue {
    /** `YYYY-MM-DD`: stock as it stood at the end of that day. */
    date: string;
    rows: ParcelStockValueRow[];
    onHand: number;
    costMinor: number;
}

export interface ParcelStockValueQuery {
    date?: string;
}

/** How well a product sells: margin, and how fast. `sortBy` orders the best first; the client reads the end for the worst. */
export interface ParcelProductPerformanceRow {
    productId: UUID;
    name: string;
    unitsSold: number;
    revenueMinor: number;
    costOfGoodsMinor: number;
    marginMinor: number;
    marginBasisPoints: Nullable<number>;
    onHand: number;
    /** Average days from a unit's receipt to its sale; null with nothing sold. */
    averageDaysToSell: Nullable<number>;
    /** Units sold per 30 days of the period. */
    unitsPer30Days: number;
}

export interface ParcelProductPerformanceQuery extends ParcelBusinessPeriodQuery {
    sortBy?: 'margin' | 'speed';
}

export interface ParcelProductPerformance {
    query: ParcelProductPerformanceQuery;
    rows: ParcelProductPerformanceRow[];
}

/** One amount owed: by a buyer to the business, or by the business. */
export interface ParcelOwedRow {
    kind: 'sale' | 'expense' | 'transport-fee' | 'charge';
    /** The sale, expense, parcel or charge. */
    id: UUID;
    date: string;
    /** A buyer's name, an expense's description, a parcel's tracking. */
    label: Nullable<string>;
    amount: ParcelMoney;
    lariMinor: Nullable<number>;
}

/**
 * Owed both ways. Buyers owe the unpaid sales (less refunds). The business owes its unpaid expenses and the unpaid
 * fees and charges of the parcels it received stock from.
 */
export interface ParcelBusinessOwed {
    receivables: ParcelOwedRow[];
    receivablesMinor: number;
    payables: ParcelOwedRow[];
    payablesMinor: number;
    pendingCount: number;
}

/**
 * One month of turnover, as a Georgian small business reports it: money received from buyers (less refunds paid) and
 * costs paid from the business's accounts, by the day money moved. Kvali files nothing and gives no tax advice.
 */
export interface ParcelTurnoverRow {
    /** `YYYY-MM`. */
    month: string;
    turnoverMinor: number;
    costsMinor: number;
    entryCount: number;
    pendingCount: number;
}

export interface ParcelTurnover {
    year: number;
    months: ParcelTurnoverRow[];
    total: ParcelTurnoverRow;
}

/**
 * Customs duty a reseller owes for one person's open flight and platform, as the customs helper counts the room.
 * `dutyRateBasisPoints` is the rule's, set by staff; with none set only the excess over the limit is known.
 */
export interface ParcelDutyOwedRow {
    personId: UUID;
    personName: string;
    flight: Nullable<string>;
    platform: Nullable<string>;
    valueMinor: number;
    limitMinor: number;
    overLimitMinor: number;
    dutyRateBasisPoints: Nullable<number>;
    dutyOwedMinor: Nullable<number>;
    isEstimate: boolean;
}

/** The business's books: its own entries, and transfers into or out of its accounts. */
export interface ParcelBusinessLedgerQuery extends ParcelBusinessPeriodQuery {
    kinds?: ParcelLedgerKind[];
    moneyAccountIds?: string[];
    cursor?: string;
    limit?: number;
}

/** A business report as a spreadsheet: the table's own query, plus the format. */
export interface ParcelBusinessExportQuery extends ParcelBusinessPeriodQuery {
    format: ParcelExportFormat;
    /** `profit-loss`. */
    year?: number;
    /** `profit`. */
    groupBy?: ParcelBusinessProfitGroup;
    /** `stock-value`. */
    date?: string;
}
