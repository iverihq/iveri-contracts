import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelFeeBasis } from './parcel-fee-basis.enum.js';
import type { ParcelLinkMethod } from './parcel-link-method.enum.js';
import type { ParcelAmount, ParcelMoney } from './parcel-money.type.js';
import type { ParcelPaidDeclared } from './parcel-paid-declared.type.js';
import type { ParcelShippingMode } from './parcel-shipping-mode.enum.js';
import type { ParcelStatus } from './parcel-status.enum.js';
import type { ParcelForwarderSync } from './parcel-tracking.type.js';

/** Which order items are in a parcel, with how many: many-to-many, since shops split orders and sellers combine them. */
export interface ParcelItem {
    orderItemId: UUID;
    orderId: UUID;
    quantity: number;
    method: ParcelLinkMethod;
    linkedAt: IsoDateTime;
}

/** The forwarder's transport fee. `billed` keeps the forwarder's own price when it set it in another currency. */
export interface ParcelFee extends ParcelAmount {
    isPaid: boolean;
    paidOn: Nullable<string>;
    billed: Nullable<ParcelMoney>;
}

/** One line of a forwarder's item-by-item declaration (Inex declares per item). */
export interface ParcelDeclarationLine {
    description: string;
    category: Nullable<string>;
    quantity: Nullable<number>;
    valueMinor: Nullable<number>;
}

/**
 * A parcel's declaration. Kvali prepares the values; sending them to the forwarder stays the person's act, recorded
 * with `isSent`. `note` records a correction made outside the forwarder.
 */
export interface ParcelDeclaration {
    isSent: boolean;
    sentAt: Nullable<IsoDateTime>;
    sentByUserId: Nullable<UUID>;
    shopDomain: Nullable<string>;
    forwarderCategoryId: Nullable<UUID>;
    /** The forwarder's category wording, when no catalogue row matches it. */
    categoryLabel: Nullable<string>;
    valueMinor: Nullable<number>;
    currency: Nullable<string>;
    description: Nullable<string>;
    lines: Nullable<ParcelDeclarationLine[]>;
    note: Nullable<string>;
    attachmentIds: UUID[];
    /** What the forwarder's declaration names the parcel by: its tracking, or an order number typed by mistake. */
    reference: Nullable<string>;
}

export interface SaveParcelDeclarationRequest {
    isSent: boolean;
    shopDomain?: Nullable<string>;
    forwarderCategoryId?: Nullable<UUID>;
    categoryLabel?: Nullable<string>;
    valueMinor?: Nullable<number>;
    currency?: Nullable<string>;
    description?: Nullable<string>;
    lines?: Nullable<ParcelDeclarationLine[]>;
    note?: Nullable<string>;
    attachmentIds?: UUID[];
    /** Left out, kept. */
    reference?: Nullable<string>;
}

/** One box with its own tracking number at one forwarder account. */
export interface Parcel {
    id: UUID;
    forwarderAccountId: UUID;
    personId: UUID;
    forwarderId: UUID;
    warehouseId: Nullable<UUID>;
    countryCode: Nullable<string>;
    mode: Nullable<ParcelShippingMode>;
    /** Unique per forwarder account, compared without spaces and in upper case. */
    tracking: string;
    otherTrackings: string[];
    /** The forwarder's own id for the parcel. */
    forwarderRef: Nullable<string>;
    status: ParcelStatus;
    weightGrams: Nullable<number>;
    /** The box's volumetric weight, as the forwarder measured it. */
    volumetricWeightGrams: Nullable<number>;
    /** Which weight the forwarder billed the fee by, when it says. */
    feeBilledBy: Nullable<ParcelFeeBasis>;
    flight: Nullable<string>;
    receivedOn: Nullable<string>;
    eta: Nullable<string>;
    arrivedOn: Nullable<string>;
    fee: Nullable<ParcelFee>;
    /** Before the forwarder sets a fee: the tariff times the weight, shown apart as "≈". */
    estimatedFee: Nullable<ParcelMoney>;
    items: ParcelItem[];
    declaration: Nullable<ParcelDeclaration>;
    /** The value customs counts for it: the declared value, or the items' price paid when none is declared yet. */
    customsValue: Nullable<ParcelAmount>;
    customsValueIsEstimate: boolean;
    /** Its declaration beside what its orders say was paid. */
    paidDeclared: ParcelPaidDeclared;
    /** What the forwarder's tracking says; absent or null while the parcel is not tracked. */
    forwarderSync?: Nullable<ParcelForwarderSync>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface SaveParcelRequest {
    forwarderAccountId: UUID;
    warehouseId?: Nullable<UUID>;
    tracking: string;
    otherTrackings?: string[];
    forwarderRef?: Nullable<string>;
    status: ParcelStatus;
    weightGrams?: Nullable<number>;
    /** Left out, an update keeps it. */
    volumetricWeightGrams?: Nullable<number>;
    /** Left out, an update keeps it. */
    feeBilledBy?: Nullable<ParcelFeeBasis>;
    flight?: Nullable<string>;
    receivedOn?: Nullable<string>;
    eta?: Nullable<string>;
    arrivedOn?: Nullable<string>;
    fee?: Nullable<SaveParcelFeeRequest>;
}

export interface SaveParcelFeeRequest {
    amountMinor: number;
    currency: string;
    isPaid: boolean;
    paidOn?: Nullable<string>;
    billed?: Nullable<ParcelMoney>;
}

/** Ties order items to a parcel. A quantity beyond what an item has left unassigned is refused. */
export interface LinkParcelItemsRequest {
    items: { orderItemId: UUID; quantity: number }[];
    method?: ParcelLinkMethod;
}

/** A link Kvali proposes and a person confirms, with why. */
export interface ParcelMatchSuggestion {
    parcelId: UUID;
    orderItemId: UUID;
    orderId: UUID;
    quantity: number;
    /** 0 to 100. */
    score: number;
    /** Message keys naming what agreed: `match.room`, `match.dates`, `match.price`, `match.weight`. */
    reasonKeys: string[];
}

/** The filters a parcel list takes, as query parameters. */
export interface ParcelListQuery {
    personId?: UUID;
    countryCode?: string;
    shopId?: UUID;
    forwarderId?: UUID;
    forwarderAccountId?: UUID;
    status?: ParcelStatus;
    mode?: ParcelShippingMode;
    flight?: string;
    declared?: boolean;
    feeUnpaid?: boolean;
    /** True keeps parcels whose declaration does not agree with what was paid (any finding but matches). */
    declaredDiffers?: boolean;
    from?: string;
    to?: string;
    q?: string;
    cursor?: string;
    limit?: number;
}
