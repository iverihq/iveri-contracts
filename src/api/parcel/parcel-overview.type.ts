import type { Nullable } from '../../type/nil.type.js';

import type { ParcelExportFormat } from './parcel-export-format.enum.js';
import type { ParcelMoneyFilterQuery } from './parcel-filter.type.js';
import type { ParcelOverviewTable } from './parcel-overview-table.enum.js';

/**
 * The overview's query. `from` and `to` are `YYYY-MM-DD`, both included; leave either out for no bound (all time is
 * neither). Presets (this month, the last 3 or 12 months, this year) are the client's to turn into dates.
 */
export interface ParcelOverviewQuery extends ParcelMoneyFilterQuery {
    from?: string;
    to?: string;
}

/** `GET …/overview/export`: one of the overview's tables as a file. */
export interface ParcelOverviewExportQuery extends ParcelOverviewQuery {
    table: ParcelOverviewTable;
    format?: ParcelExportFormat;
}

/**
 * Money in lari minor units, from the ledger's converted amounts (paid only; transfers are not spending). An amount
 * whose day has no rate yet is in none of these and is counted in `pendingCount`, never guessed.
 */
export interface ParcelOverviewAmounts {
    /** Goods + shop shipping + transport + customs + other − refunds. */
    totalMinor: number;
    goodsMinor: number;
    /** What shops charged to ship to the forwarder's warehouse. */
    shopShippingMinor: number;
    /** Forwarders' fees, paid. */
    transportMinor: number;
    customsMinor: number;
    /** Insurance, home delivery and other charges. */
    otherMinor: number;
    /** Money given back, as a positive number; taken off `totalMinor`. */
    refundsMinor: number;
    /** Amounts here still waiting for a rate. */
    pendingCount: number;
}

/** The headline figures. */
export interface ParcelOverviewFigures extends ParcelOverviewAmounts {
    /** Orders placed in the period. */
    purchaseCount: number;
    /** Their items, each line counted by its quantity. */
    itemCount: number;
    /** Parcels of the period (by arrival, else reception, else when recorded) and their weight. */
    parcelCount: number;
    weightGrams: number;
    /** Paid transport per kilogram, over the parcels that have both a paid fee in the period and a weight. */
    transportPerKgMinor: Nullable<number>;
}

/**
 * One slice of a breakdown. An order's goods are split over its items by what each cost when the items have
 * different categories, so a slice can hold part of an order.
 */
export interface ParcelOverviewSlice extends ParcelOverviewAmounts {
    /** An id, a country code, or `PARCEL_FILTER_NONE` for what the dimension does not name. */
    key: string;
    /** A name shown as it is; null when the client names it from `labelKey` or `key`. */
    label: Nullable<string>;
    /** A default category's catalogue key, for the client to translate; else null. */
    labelKey: Nullable<string>;
}

/** A country with its shops. */
export interface ParcelOverviewCountrySlice extends ParcelOverviewSlice {
    shops: ParcelOverviewSlice[];
}

/** One month of spending, `YYYY-MM`. Every month of the range is listed, empty ones as zeros. */
export interface ParcelOverviewMonth extends ParcelOverviewAmounts {
    month: string;
}

/** The spending overview: figures, breakdowns (largest first) and spending by month, all under the same filters. */
export interface ParcelOverview {
    query: ParcelOverviewQuery;
    figures: ParcelOverviewFigures;
    byCategory: ParcelOverviewSlice[];
    /** Country → Shop. */
    byCountry: ParcelOverviewCountrySlice[];
    byPerson: ParcelOverviewSlice[];
    byForwarder: ParcelOverviewSlice[];
    byMoneyAccount: ParcelOverviewSlice[];
    byMonth: ParcelOverviewMonth[];
}
