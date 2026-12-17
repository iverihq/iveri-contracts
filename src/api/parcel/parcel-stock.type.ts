import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelCostSplitBasis } from './parcel-cost-split-basis.enum.js';
import type { ParcelStockMovementKind } from './parcel-stock-movement-kind.enum.js';

/**
 * One item of a parcel in a stock receipt. A request names the items it puts into stock, each at most once; an item it
 * leaves out stays the household's (`quantity` 0) and still takes its share of the parcel's costs, so the business
 * carries only its part. A split by weight needs every item's weight, and a manual split every item's share, so those
 * name every item.
 */
export interface ParcelStockReceiptLineRequest {
    /** The order item the parcel holds: with the parcel, it names the parcel's line (a parcel holds an item once). */
    orderItemId: UUID;
    /** The whole line's weight in grams (all its units). The split is by weight only when every line gives one. */
    weightGrams?: Nullable<number>;
    /** With `basis: manual`: this line's share of the shared costs, basis points; the lines add up to 10000. */
    shareBasisPoints?: Nullable<number>;
    /** The variant the units go into; required when `quantity` is above 0. */
    variantId?: Nullable<UUID>;
    /**
     * Units put into stock, at most what the parcel holds of the item less what earlier receipts of the parcel already
     * put into stock (`ParcelLandedCostLine.receivedQuantity`); 0 or absent keeps them personal.
     */
    quantity?: number;
    /** Where the units are kept ("shelf 2", "home"). */
    location?: Nullable<string>;
}

export interface ParcelStockReceiptRequest {
    parcelId: UUID;
    /** `YYYY-MM-DD`, when the units went into stock; the parcel's arrival, else today, when absent. */
    date?: Nullable<string>;
    /**
     * Absent: by weight when every line has one, else by value. Only the parcel's first receipt chooses the split: a
     * later receipt of the same parcel shares its costs as the first did, and a split it gives is refused
     * (`split-fixed`).
     */
    basis?: Nullable<ParcelCostSplitBasis>;
    /**
     * The items going into stock. A whole parcel goes in one request (every item with its `quantity`), or item by
     * item over several receipts. A preview may send none: it answers every item of the parcel with `quantity` 0.
     */
    lines: ParcelStockReceiptLineRequest[];
}

/**
 * A parcel's shared costs, each in lari at the rate of the day it was paid (an unpaid fee or charge: the receipt's day),
 * minor units. The shop's shipping is an order's, shared over that order's items by what each cost, and only the part
 * for the items in this parcel is counted. Charges are the parcel's own customs duty, insurance and transport-fee
 * charges; a charge on a whole flight is not in it.
 */
export interface ParcelSharedCosts {
    shopShippingMinor: number;
    transportFeeMinor: number;
    customsDutyMinor: number;
    insuranceMinor: number;
    totalMinor: number;
    /** The forwarder has not set the parcel's fee yet: the landed cost will grow when it does. */
    isFeeMissing: boolean;
}

/** One item's landed cost: what it cost plus its share of the parcel's costs, lari minor units. */
export interface ParcelLandedCostLine {
    orderItemId: UUID;
    orderId: UUID;
    name: string;
    variantName: Nullable<string>;
    article: Nullable<string>;
    /** Units of the item in this parcel. */
    parcelQuantity: number;
    weightGrams: Nullable<number>;
    /** What the units in this parcel cost, in lari at the order's day. */
    goodsMinor: number;
    shareBasisPoints: number;
    sharedCostMinor: number;
    /** `goodsMinor + sharedCostMinor`. */
    landedMinor: number;
    /** `landedMinor / parcelQuantity`, rounded. */
    unitLandedMinor: number;
    /** Units of the item earlier receipts of this parcel already put into stock (by any business of the household). */
    receivedQuantity: number;
    /** Units put into stock by this receipt and their cost (`landedMinor` scaled to them). */
    stockQuantity: number;
    stockCostMinor: number;
    variantId: Nullable<UUID>;
    /** A variant whose product's article or whose SKU equals the item's article, to offer in a form. */
    suggestedVariantId: Nullable<UUID>;
}

/** How a parcel's costs land on its items. A preview answers this without writing anything. */
export interface ParcelLandedCost {
    parcelId: UUID;
    tracking: string;
    date: string;
    basis: ParcelCostSplitBasis;
    sharedCosts: ParcelSharedCosts;
    lines: ParcelLandedCostLine[];
    goodsMinor: number;
    landedMinor: number;
    /** What goes into stock. */
    stockCostMinor: number;
    /** An earlier receipt of this parcel chose the split, and this one shares the costs as it did. */
    isSplitFixed: boolean;
}

/**
 * Items of a parcel put into stock, with the landed cost they carry. A parcel may have several, while units of it are
 * still outside stock; until a receipt names them, a parcel's items are the household's.
 */
export interface ParcelStockReceipt {
    id: UUID;
    businessId: UUID;
    landedCost: ParcelLandedCost;
    lotIds: UUID[];
    createdAt: IsoDateTime;
}

/** Units of one variant that came in together, at one landed cost. Sales take the oldest lots first. */
export interface ParcelStockLot {
    id: UUID;
    productId: UUID;
    variantId: UUID;
    /** Null for stock entered by hand. */
    receiptId: Nullable<UUID>;
    parcelId: Nullable<UUID>;
    receivedOn: string;
    quantityReceived: number;
    costReceivedMinor: number;
    onHand: number;
    costOnHandMinor: number;
    location: Nullable<string>;
}

/** Stock entered by hand: bought locally, or what was there before Kvali. */
export interface CreateParcelStockLotRequest {
    variantId: UUID;
    receivedOn: string;
    quantity: number;
    /** What all the units cost, lari minor units. */
    costMinor: number;
    location?: Nullable<string>;
}

/** One movement of stock, with the cost it carried. Quantities and costs are negative for units going out. */
export interface ParcelStockMovement {
    id: UUID;
    lotId: UUID;
    productId: UUID;
    variantId: UUID;
    kind: ParcelStockMovementKind;
    date: string;
    quantity: number;
    costMinor: number;
    saleId: Nullable<UUID>;
    saleReturnId: Nullable<UUID>;
    note: Nullable<string>;
    createdAt: IsoDateTime;
}

/** Takes units out of stock for a reason that is not a sale: back to the shop, a gift, a write-off. */
export interface CreateParcelStockMovementRequest {
    variantId: UUID;
    kind: ParcelStockMovementKind;
    date: string;
    /** Units out, above 0. */
    quantity: number;
    note?: Nullable<string>;
}

export interface ParcelStockMovementQuery {
    productId?: UUID;
    variantId?: UUID;
    kinds?: ParcelStockMovementKind[];
    from?: string;
    to?: string;
    cursor?: string;
    limit?: number;
}

/** Pricing help for one variant: its cost on hand and the price a markup gives. Lari minor units. */
export interface ParcelPricingRow {
    productId: UUID;
    variantId: UUID;
    productName: string;
    variantName: string;
    onHand: number;
    /** What one unit on hand cost on average; null with nothing on hand (then the last lot's). */
    unitCostMinor: Nullable<number>;
    markupBasisPoints: number;
    /** `unitCostMinor` raised by the markup, rounded to whole lari minor units. */
    suggestedPriceMinor: Nullable<number>;
    currentPriceMinor: Nullable<number>;
    /** What the current price earns over cost, as a share of the price, basis points. */
    currentMarginBasisPoints: Nullable<number>;
}

export interface ParcelPricingQuery {
    productId?: UUID;
    /** Absent: the business's default. */
    markupBasisPoints?: number;
}

/** One item of an arrived parcel and how much of it is in stock. */
export interface ParcelStockArrivalLine {
    orderItemId: UUID;
    orderId: UUID;
    name: string;
    variantName: Nullable<string>;
    article: Nullable<string>;
    /** Units of the item in the parcel. */
    parcelQuantity: number;
    /** Units already put into stock by receipts of the parcel. */
    receivedQuantity: number;
}

/**
 * A parcel that has arrived with units not yet in stock, for the Stock tab's "arrived, not in stock yet". Parcels arrived
 * (`arrived` or `delivered`) on or after the business's `arrivalsSince`, newest first, without those the business kept
 * for the household.
 */
export interface ParcelStockArrival {
    parcelId: UUID;
    tracking: string;
    /** `YYYY-MM-DD`. */
    arrivedOn: Nullable<string>;
    lines: ParcelStockArrivalLine[];
    unitCount: number;
    receivedUnitCount: number;
    /** `unitCount - receivedUnitCount`, above 0. */
    waitingUnitCount: number;
    receiptIds: UUID[];
    /** The business set the parcel aside for the household; it is listed only when asked for (`includeKept`). */
    isKept: boolean;
}

export interface ParcelStockArrivalQuery {
    /** Also the parcels kept for the household. */
    includeKept?: boolean;
    cursor?: string;
    limit?: number;
}

/** How much is waiting to go into stock, for a badge. */
export interface ParcelStockArrivalSummary {
    parcelCount: number;
    waitingUnitCount: number;
}
