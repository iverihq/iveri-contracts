import type { Nullable } from '../../type/nil.type.js';

/**
 * One value a filter can take, with how many rows it would keep under every other active filter (its own dimension
 * is left out, so choosing a second value never makes the first disappear).
 */
export interface ParcelFacetOption {
    /** The value to send in the filter: an id, a country code, a status, a kind, or `PARCEL_FILTER_NONE`. */
    key: string;
    /** A name to show as it is (a person, a shop); null when the client names it from `labelKey` or `key`. */
    label: Nullable<string>;
    /** A key the client translates when `label` is null: a default category's catalogue key; else null. */
    labelKey: Nullable<string>;
    count: number;
}

/** A country with the shops whose purchases came from it. */
export interface ParcelCountryFacetOption extends ParcelFacetOption {
    shops: ParcelFacetOption[];
}

/** What every list can be filtered by. Options with a count of 0 are left out; options are sorted by count. */
export interface ParcelFacetsBase {
    /** Country → Shop. A shop's count is under every filter but country and shop. */
    countries: ParcelCountryFacetOption[];
    people: ParcelFacetOption[];
    categories: ParcelFacetOption[];
    forwarders: ParcelFacetOption[];
}

/** `GET …/orders/facets`: counts are orders. */
export interface ParcelOrderFacets extends ParcelFacetsBase {
    statuses: ParcelFacetOption[];
}

/** `GET …/parcels/facets`: counts are parcels. */
export interface ParcelListFacets extends ParcelFacetsBase {
    statuses: ParcelFacetOption[];
}

/** `GET …/ledger/facets`: counts are ledger entries. */
export interface ParcelLedgerFacets extends ParcelFacetsBase {
    moneyAccounts: ParcelFacetOption[];
    kinds: ParcelFacetOption[];
}

/** `GET …/reports/facets`, for Reports and the overview: counts are ledger amounts in the period. */
export interface ParcelReportFacets extends ParcelFacetsBase {
    moneyAccounts: ParcelFacetOption[];
}
