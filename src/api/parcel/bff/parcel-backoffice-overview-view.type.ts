import type { Nullable } from '../../../type/nil.type.js';

import type { ParcelBackofficeViewGap } from './parcel-backoffice-view-gap.enum.js';
import type { ParcelViewPart } from './parcel-view-part.type.js';

/** Counts across every household, for Iveri's staff. No household's names, orders or money. */
export interface ParcelBackofficeCounts {
    households: number;
    people: number;
    orders: number;
    parcels: number;
    householdShops: number;
    householdForwarders: number;
}

/** The size of the shared catalogue. */
export interface ParcelBackofficeCatalogueCounts {
    shops: number;
    forwarders: number;
    warehouses: number;
    tariffs: number;
    customsRules: number;
    categories: number;
}

/** Imports in a window: how many ran, how many were refused or failed, and the latest exchange rate day stored. */
export interface ParcelBackofficeImportHealth {
    windowDays: number;
    succeeded: number;
    refused: number;
    failed: number;
    /** The most common refusal reasons in the window, most frequent first. */
    topReasons: { reason: string; count: number }[];
    latestRateDate: Nullable<string>;
}

export interface ParcelBackofficeOverviewView {
    counts: ParcelViewPart<ParcelBackofficeCounts, ParcelBackofficeViewGap>;
    catalogue: ParcelViewPart<ParcelBackofficeCatalogueCounts, ParcelBackofficeViewGap>;
    imports: ParcelViewPart<ParcelBackofficeImportHealth, ParcelBackofficeViewGap>;
}
