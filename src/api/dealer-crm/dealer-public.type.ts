import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerFuel, DealerGearbox, DealerMileageUnit, DealerSteeringSide } from './dealer-car-detail.enum.js';
import type { DealerDamageState } from './dealer-damage-state.enum.js';
import type { DealerLeadKind } from './dealer-lead.enum.js';
import type { DealerLocale, DealerLocalizedText } from './dealer-locale.type.js';
import type { DealerMoney } from './dealer-money.type.js';
import type { DealerPublicCarSort } from './dealer-public-car-sort.enum.js';
import type { DealerSiteLinks } from './dealer-site.type.js';
import type { DealerOfferedCarRequest } from './dealer-trade-in.type.js';
import type { DealerWantedCarRequest } from './dealer-wanted-car.type.js';

/**
 * What anybody may read about a dealer and the cars it published, under `/public/:slug`.
 *
 * **Never a cost, the lowest price, a client, a deal, an internal place, stage or note, a plate or a car's id.** A company
 * that is unknown, one whose site is off and one whose licence lapsed are one 404; so are a car that does not exist, one
 * not published and one imported for a client.
 */
export interface PublicDealerSite extends DealerSiteLinks {
    slug: string;
    companyName: string;
    companyPhone: Nullable<string>;
    email: Nullable<string>;
    about: DealerLocalizedText;
    importingInfo: DealerLocalizedText;
    address: DealerLocalizedText;
    openingHours: DealerLocalizedText;
    carCount: number;
}

export interface PublicDealerCarRow {
    /** The public number, and the car's address on the site. */
    number: string;
    make: string;
    model: string;
    year: Nullable<number>;
    engineCc: Nullable<number>;
    fuel: Nullable<DealerFuel>;
    gearbox: Nullable<DealerGearbox>;
    steeringSide: Nullable<DealerSteeringSide>;
    mileage: Nullable<number>;
    mileageUnit: Nullable<DealerMileageUnit>;
    colour: Nullable<string>;
    /** Null when the dealer asks people to ask. */
    price: Nullable<DealerMoney>;
    /** Somebody has agreed to buy it, or it is kept for somebody for a few days. Never which, or who. */
    isReserved: boolean;
    /** It has not arrived in Georgia yet. */
    isOnTheWay: boolean;
    /** `YYYY-MM` for a car on its way, when somebody said. Never a day. */
    expectedMonth: Nullable<string>;
    damageState: DealerDamageState;
    /** The leading photo. */
    photo: Nullable<PublicDealerPhoto>;
    publishedAt: IsoDateTime;
}

/**
 * The two addresses are signed and stop working within hours, so a page may show them and must not keep them. A lasting
 * one, for a link preview or an advert, is `GET /public/:slug/photos/:photoId`, which redirects to a fresh one.
 */
export interface PublicDealerPhoto {
    id: UUID;
    url: string;
    thumbnailUrl: string;
}

/** `GET /public/:slug/cars/:number`. */
export interface PublicDealerCar extends PublicDealerCarRow {
    /** Null when the dealer keeps VINs off the site. */
    vin: Nullable<string>;
    description: DealerLocalizedText;
    damageDescription: DealerLocalizedText;
    photos: PublicDealerPhoto[];
}

/** `GET /public/:slug/cars`. */
export interface PublicDealerCarQuery {
    make?: string;
    model?: string;
    yearFrom?: number;
    yearTo?: number;
    /** Both compared in `priceCurrency`, at today's rate. A car whose price is not shown is then left out. */
    priceFromMinor?: number;
    priceToMinor?: number;
    priceCurrency?: string;
    fuel?: DealerFuel;
    gearbox?: DealerGearbox;
    steeringSide?: DealerSteeringSide;
    /** True for cars still on their way, false for those already here. */
    isOnTheWay?: boolean;
    sort?: DealerPublicCarSort;
    limit?: number;
    offset?: number;
}

export type PublicDealerCarPage = Paginated<PublicDealerCarRow>;

export interface PublicDealerModelCount {
    model: string;
    count: number;
}

export interface PublicDealerMakeCount {
    make: string;
    count: number;
    models: PublicDealerModelCount[];
}

/** `GET /public/:slug/cars/filters`: only what the published cars have, so no choice finds nothing. */
export interface PublicDealerCarFilters {
    makes: PublicDealerMakeCount[];
    yearFrom: Nullable<number>;
    yearTo: Nullable<number>;
    fuels: DealerFuel[];
    gearboxes: DealerGearbox[];
    steeringSides: DealerSteeringSide[];
}

/** `POST /public/:slug/enquiries`. Answered 204 with nothing in it. */
export interface CreateDealerEnquiryRequest {
    kind: DealerLeadKind;
    name: string;
    phone: string;
    email?: Nullable<string>;
    message?: Nullable<string>;
    /** The car's public number. */
    carNumber?: Nullable<string>;
    /** The day somebody would like to come for a test drive. */
    preferredOn?: Nullable<string>;
    /** A car of their own they would give in exchange. Nothing is promised for it. */
    offeredCar?: Nullable<DealerOfferedCarRequest>;
    /** The car they are looking for. Asked for with `wanted-car`. */
    wantedCar?: Nullable<DealerWantedCarRequest>;
    localeCode?: DealerLocale;
    /** Must be true: the visitor agreed that the company keeps this to answer them. */
    isConsentGiven: boolean;
}

/**
 * The columns of `GET /public/:slug/cars.csv`, in order, and the elements of each `car` in `cars.xml`: the file a site
 * that takes one can read. `url`, `photos` and the texts are left empty where there are none.
 */
export const DEALER_CAR_FILE_COLUMNS = Object.freeze([
    'number',
    'make',
    'model',
    'year',
    'engine_cc',
    'fuel',
    'gearbox',
    'steering_side',
    'mileage',
    'mileage_unit',
    'colour',
    'vin',
    'price',
    'currency',
    'is_reserved',
    'is_on_the_way',
    'expected_month',
    'damage',
    'damage_description_ka',
    'damage_description_ru',
    'damage_description_en',
    'description_ka',
    'description_ru',
    'description_en',
    'url',
    'photos',
    'published_at',
] as const);

export type DealerCarFileColumn = (typeof DEALER_CAR_FILE_COLUMNS)[number];
