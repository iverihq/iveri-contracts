import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelShippingMode } from './parcel-shipping-mode.enum.js';
import type { ParcelShopReadMode } from './parcel-shop-read-mode.enum.js';
import type { ParcelWarehouseAddressSource } from './parcel-warehouse-address-source.enum.js';

/** Text in every language Kvali speaks, keyed by locale code (`ka`, `en`, `ru`). */
export type ParcelLocalizedText = Record<string, string>;

/**
 * Who keeps a catalogue row. Iveri's staff keep the shared catalogue (`householdId` null); a household may add a shop,
 * forwarder or category only it sees, which staff can later promote.
 */
export interface ParcelCatalogueOwnership {
    /** Null for the shared catalogue. */
    householdId: Nullable<UUID>;
}

export interface ParcelCountry {
    /** ISO 3166-1 alpha-2, upper case. */
    code: string;
    name: ParcelLocalizedText;
    defaultCurrency: string;
}

export interface ParcelShop extends ParcelCatalogueOwnership {
    id: UUID;
    name: string;
    /** Lower-case domains the shop sells from, the first being its main one: `pinduoduo.com`, `yangkeduo.com`. */
    domains: string[];
    countryCode: string;
    currency: string;
    logoUrl: Nullable<string>;
    readModes: ParcelShopReadMode[];
    createdAt: IsoDateTime;
}

export interface SaveParcelShopRequest {
    name: string;
    domains: string[];
    countryCode: string;
    currency: string;
    readModes?: ParcelShopReadMode[];
}

export interface ParcelForwarder extends ParcelCatalogueOwnership {
    id: UUID;
    /** Stable key the import file names: `kiwipost`. Lower-case kebab-case. */
    key: string;
    name: string;
    siteUrl: Nullable<string>;
    /** Countries it ships from. */
    countryCodes: string[];
    logoUrl: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface SaveParcelForwarderRequest {
    key: string;
    name: string;
    siteUrl?: Nullable<string>;
    countryCodes: string[];
}

/**
 * A forwarder's address in one country for one way of shipping.
 *
 * Address lines carry `{room}` where the person's room code goes (`KW {room}`, `TRUCK KCH {room}`), because each
 * forwarder writes the room in its own place.
 */
export interface ParcelWarehouse {
    id: UUID;
    forwarderId: UUID;
    /** The import file's name for it: `kiwipost:CN:air`. */
    key: string;
    countryCode: string;
    mode: ParcelShippingMode;
    /** Lines with `{room}` (the account's room code) and `{name}` (its person's name) where the forwarder puts them. */
    addressTemplate: string[];
    /** Where the address comes from; a demo address is never one to give a shop. */
    addressSource: ParcelWarehouseAddressSource;
    /** Where the forwarder publishes it (verified), or says where to find it (not-published); null for a demo. */
    addressSourceUrl: Nullable<string>;
    /** The day it was read there, `YYYY-MM-DD`. */
    addressReadOn: Nullable<string>;
    /** Usual days from the warehouse to Tbilisi, from past parcels; null until there are some. */
    usualDays: Nullable<number>;
}

export interface SaveParcelWarehouseRequest {
    countryCode: string;
    mode: ParcelShippingMode;
    addressTemplate: string[];
    /** Left out: demo on a new warehouse, kept on an update. Verified and not-published need `addressSourceUrl`. */
    addressSource?: ParcelWarehouseAddressSource;
    /** Left out, kept on an update; a demo holds none. */
    addressSourceUrl?: Nullable<string>;
    /** Left out, kept on an update; a demo holds none. */
    addressReadOn?: Nullable<string>;
}

/** Price per kilogram for one warehouse from a date. An account's own tariff overrides the catalogue's. */
export interface ParcelTariff {
    id: UUID;
    warehouseId: UUID;
    /** Null for the forwarder's public tariff; set for a tariff one forwarder account was given. */
    forwarderAccountId: Nullable<UUID>;
    pricePerKgMinor: number;
    currency: string;
    minimumWeightGrams: number;
    roundingStepGrams: number;
    /**
     * Cubic centimetres per kilogram when the forwarder bills a box by its volume (5000 or 6000 are usual): the fee is
     * then charged on the larger of the weight and length × width × height ÷ this. Null when the tariff states none.
     */
    volumetricDivisor: Nullable<number>;
    validFrom: string;
}

export interface SaveParcelTariffRequest {
    pricePerKgMinor: number;
    currency: string;
    minimumWeightGrams: number;
    roundingStepGrams: number;
    volumetricDivisor?: Nullable<number>;
    /** `YYYY-MM-DD`. */
    validFrom: string;
}

/** A destination country's duty-free limit, counted per person and, as the flags say, per flight and per platform. */
export interface ParcelCustomsRule {
    id: UUID;
    countryCode: string;
    limitMinor: number;
    currency: string;
    countsPerFlight: boolean;
    countsPerPlatform: boolean;
    validFrom: string;
}

export interface SaveParcelCustomsRuleRequest {
    countryCode: string;
    limitMinor: number;
    currency: string;
    countsPerFlight: boolean;
    countsPerPlatform: boolean;
    validFrom: string;
}

/** NBG's official rate for one currency on one day, as Kvali stored it. */
export interface ParcelExchangeRate {
    currency: string;
    /** The day asked for, `YYYY-MM-DD`. */
    date: string;
    /** Lari per one unit, after dividing NBG's quoted rate by its `quantity`. A decimal string. */
    ratePerUnit: string;
    /** NBG's own `validFromDate`, which is earlier than `date` on a day it published nothing. */
    validFromDate: string;
}

/** A spending category: a default one (`key` set, named by the client) or the household's own (`name` set). */
export interface ParcelCategory extends ParcelCatalogueOwnership {
    id: UUID;
    /** Default categories only: `clothes`, `shoes`, `accessories`, `electronics`, `home`, `beauty`, `sport`, … */
    key: Nullable<string>;
    name: Nullable<string>;
}

export interface SaveParcelCategoryRequest {
    name: string;
}

/** A forwarder's declaration category (bag, accessories, sports equipment), mapped to a spending category. */
export interface ParcelForwarderCategory {
    id: UUID;
    forwarderId: UUID;
    /** The forwarder's own wording, as its form shows it. */
    label: string;
    categoryId: Nullable<UUID>;
}

export interface SaveParcelForwarderCategoryRequest {
    label: string;
    categoryId?: Nullable<UUID>;
}
