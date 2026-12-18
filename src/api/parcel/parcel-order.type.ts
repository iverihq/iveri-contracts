import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelCategorySource } from './parcel-category-source.enum.js';
import type { ParcelLariValue } from './parcel-money.type.js';
import type { ParcelOrderStatus } from './parcel-order-status.enum.js';
import type { ParcelPaidDeclared } from './parcel-paid-declared.type.js';
import type { ParcelShippingMode } from './parcel-shipping-mode.enum.js';
import type { ParcelStatus } from './parcel-status.enum.js';

/** One shipment a shop reports for an order, with the tracking matching reads first. */
export interface ParcelShopShipment {
    tracking: Nullable<string>;
    carrier: Nullable<string>;
    shopShipmentId: Nullable<string>;
    shippedOn: Nullable<string>;
    deliveredOn: Nullable<string>;
    shopStatus: Nullable<string>;
}

/**
 * One line of an order. `listPriceMinor` and `pricePaidMinor` are for the whole line (all of `quantity`), not per unit.
 */
export interface ParcelOrderItem {
    id: UUID;
    orderId: UUID;
    name: string;
    variant: Nullable<string>;
    quantity: number;
    listPriceMinor: Nullable<number>;
    pricePaidMinor: number;
    article: Nullable<string>;
    photoUrl: Nullable<string>;
    photoAttachmentId: Nullable<UUID>;
    link: Nullable<string>;
    categoryId: Nullable<UUID>;
    categorySource: Nullable<ParcelCategorySource>;
    /** How many of `quantity` are already in parcels. */
    assignedQuantity: number;
}

export interface SaveParcelOrderItemRequest {
    name: string;
    variant?: Nullable<string>;
    quantity: number;
    listPriceMinor?: Nullable<number>;
    pricePaidMinor: number;
    article?: Nullable<string>;
    photoUrl?: Nullable<string>;
    link?: Nullable<string>;
    categoryId?: Nullable<UUID>;
}

/** One purchase from one shop. Amounts are in the order's own currency. */
export interface ParcelOrder {
    id: UUID;
    shopId: UUID;
    shopAccountId: Nullable<UUID>;
    /** The shop's order number, unique per shop in a household. */
    number: string;
    orderedOn: string;
    personId: UUID;
    seller: Nullable<string>;
    currency: string;
    goodsTotalMinor: Nullable<number>;
    discountMinor: Nullable<number>;
    shippingMinor: Nullable<number>;
    totalPaidMinor: number;
    totalPaidLari: ParcelLariValue;
    status: ParcelOrderStatus;
    /**
     * The shop's own word for the order's state (`ready_for_delivery_home`), kept as it was read; `status` is Kvali's
     * reading of it. Null when the shop's word was one of Kvali's.
     */
    shopStatus: Nullable<string>;
    /**
     * The country of the shop's storefront the order was bought from, ISO 3166-1 alpha-2 (`GR` for zara.com/gr), or
     * null when nothing says. A shop stays one row; its storefronts differ per order.
     */
    storefrontCountryCode: Nullable<string>;
    shipToForwarderAccountId: Nullable<UUID>;
    shipToWarehouseId: Nullable<UUID>;
    /** The order's country and way of shipping, from its ship-to warehouse. */
    countryCode: Nullable<string>;
    mode: Nullable<ParcelShippingMode>;
    categoryId: Nullable<UUID>;
    shipments: ParcelShopShipment[];
    items: ParcelOrderItem[];
    attachmentIds: UUID[];
    /**
     * Computed, never stored: the shop says it reached the warehouse more than `notYetArrivedDays` ago and no parcel
     * holds any of its items.
     */
    isNotYetArrived: boolean;
    /** Where its items are now, from their parcels; empty while none is in a parcel. */
    parcelStatuses: ParcelStatus[];
    /** What it paid beside its part of its parcels' declarations. */
    paidDeclared: ParcelPaidDeclared;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface SaveParcelOrderRequest {
    shopId: UUID;
    shopAccountId?: Nullable<UUID>;
    number: string;
    orderedOn: string;
    personId: UUID;
    seller?: Nullable<string>;
    currency: string;
    goodsTotalMinor?: Nullable<number>;
    discountMinor?: Nullable<number>;
    shippingMinor?: Nullable<number>;
    totalPaidMinor: number;
    status: ParcelOrderStatus;
    /** Left out, an update keeps it. */
    shopStatus?: Nullable<string>;
    /** ISO 3166-1 alpha-2. Left out, it is kept on an update and derived from the shop account or links on a create. */
    storefrontCountryCode?: Nullable<string>;
    shipToForwarderAccountId?: Nullable<UUID>;
    shipToWarehouseId?: Nullable<UUID>;
    categoryId?: Nullable<UUID>;
    shipments?: ParcelShopShipment[];
    /** The order's lines. Sent whole on save; a line left out of an update is removed if no parcel holds it. */
    items: SaveParcelOrderItemRequest[];
}

/**
 * The filters an order list takes, as query parameters. Every one is optional; `q` searches the order number, shop,
 * item names, articles and trackings.
 */
export interface ParcelOrderListQuery {
    personId?: UUID;
    countryCode?: string;
    shopId?: UUID;
    forwarderId?: UUID;
    status?: ParcelOrderStatus;
    mode?: ParcelShippingMode;
    from?: string;
    to?: string;
    minTotalMinor?: number;
    maxTotalMinor?: number;
    notYetArrived?: boolean;
    /** True keeps orders whose part of their parcels' declarations does not agree with what was paid. */
    declaredDiffers?: boolean;
    q?: string;
    cursor?: string;
    limit?: number;
}
