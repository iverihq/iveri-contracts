import type { ParcelLedgerKind } from './parcel-ledger-kind.enum.js';
import type { ParcelLedgerQuery } from './parcel-ledger.type.js';
import type { ParcelOrderStatus } from './parcel-order-status.enum.js';
import type { ParcelOrderListQuery } from './parcel-order.type.js';
import type { ParcelStatus } from './parcel-status.enum.js';
import type { ParcelListQuery } from './parcel.type.js';

/** In a multi-valued filter, matches what the dimension does not name (no category, no shop…). */
export const PARCEL_FILTER_NONE = 'none';

/**
 * The filter vocabulary every list, Reports and the overview share. Each field is multi-valued: a query string sends
 * it repeated (`personIds=a&personIds=b`) or comma-separated, and a row matches when its value is any of them. Fields
 * combine with AND. An id field also takes `PARCEL_FILTER_NONE`. A shop is grouped under its country, and choosing a
 * shop narrows within its country (`countryCodes` and `shopIds` combine with AND like the rest).
 */
export interface ParcelFilterQuery {
    /** Two-letter codes, upper case. */
    countryCodes?: string[];
    shopIds?: string[];
    personIds?: string[];
    categoryIds?: string[];
    forwarderIds?: string[];
}

/** Ledger amounts also filter by the money account they were paid from. */
export interface ParcelMoneyFilterQuery extends ParcelFilterQuery {
    moneyAccountIds?: string[];
}

/** The order list's query with the shared filters; the singular fields still work and join their plural one. */
export interface ParcelOrderFilterQuery extends ParcelOrderListQuery, ParcelFilterQuery {
    statuses?: ParcelOrderStatus[];
}

/** The parcel list's query with the shared filters; a parcel's shop and category are those of the items it holds. */
export interface ParcelListFilterQuery extends ParcelListQuery, ParcelFilterQuery {
    statuses?: ParcelStatus[];
}

/** The ledger's query with the shared filters. */
export interface ParcelLedgerFilterQuery extends ParcelLedgerQuery, ParcelMoneyFilterQuery {
    kinds?: ParcelLedgerKind[];
}
