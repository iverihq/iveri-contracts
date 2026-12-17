import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelLariValue } from './parcel-money.type.js';
import type { ParcelSaleChannel } from './parcel-sale-channel.enum.js';

/** One line of a sale: units of one variant at one price. `totalMinor` is in the sale's currency. */
export interface ParcelSaleItem {
    id: UUID;
    productId: UUID;
    variantId: UUID;
    productName: string;
    variantName: string;
    quantity: number;
    unitPriceMinor: number;
    totalMinor: number;
    /** What the units cost at landed cost, lari minor units, taken from the oldest lots first. */
    costMinor: number;
    returnedQuantity: number;
}

export interface ParcelSaleReturnItem {
    saleItemId: UUID;
    quantity: number;
    /** What the buyer gets back for these units, in the sale's currency. */
    refundMinor: number;
    /** Their cost back in stock (0 when they were not put back), lari minor units. */
    costMinor: number;
}

/**
 * A buyer bringing units back. Put back in stock they return at the cost they left with; not put back (damaged) they
 * stay a cost of the sale. A refund paid to the buyer is a ledger entry in the business's books.
 */
export interface ParcelSaleReturn {
    id: UUID;
    saleId: UUID;
    date: string;
    items: ParcelSaleReturnItem[];
    refundMinor: number;
    isRestocked: boolean;
    isRefunded: boolean;
    refundedOn: Nullable<string>;
    moneyAccountId: Nullable<UUID>;
    note: Nullable<string>;
    createdAt: IsoDateTime;
}

/**
 * A sale to a buyer through a channel. Revenue is the items plus what the buyer paid for delivery, less refunds;
 * profit takes off the cost of the goods (net of units put back) and what the business paid for delivery. Money moves
 * in the ledger only once paid: an unpaid sale is owed by its buyer.
 */
export interface ParcelSale {
    id: UUID;
    businessId: UUID;
    date: string;
    channel: ParcelSaleChannel;
    buyerName: Nullable<string>;
    /** A phone, a profile link: how to reach the buyer. */
    buyerContact: Nullable<string>;
    currency: string;
    items: ParcelSaleItem[];
    /** What the buyer paid for delivery, in the sale's currency. */
    deliveryChargedMinor: number;
    /** What the business paid a courier, in the sale's currency; a selling cost. */
    deliveryCostMinor: number;
    /** Items and delivery charged. */
    totalMinor: number;
    /** The label of how the buyer paid ("cash", "TBC transfer"). */
    paymentMethod: Nullable<string>;
    moneyAccountId: Nullable<UUID>;
    isPaid: boolean;
    paidOn: Nullable<string>;
    returns: ParcelSaleReturn[];
    /** `totalMinor` in lari at the sale's day. */
    revenue: ParcelLariValue;
    /** Refunds of its returns, lari minor units. */
    refundsMinor: number;
    /** Goods sold less units put back, lari minor units. */
    costOfGoodsMinor: number;
    sellingCostsMinor: number;
    /** Null while the sale's rate is pending. */
    profitMinor: Nullable<number>;
    note: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface SaveParcelSaleItemRequest {
    variantId: UUID;
    quantity: number;
    unitPriceMinor: number;
}

/** A new sale takes its units out of stock, oldest first; there must be enough on hand (`stock-short`). */
export interface CreateParcelSaleRequest {
    date: string;
    channel: ParcelSaleChannel;
    buyerName?: Nullable<string>;
    buyerContact?: Nullable<string>;
    /** ISO 4217; lari when absent. */
    currency?: string;
    items: SaveParcelSaleItemRequest[];
    deliveryChargedMinor?: number;
    deliveryCostMinor?: number;
    paymentMethod?: Nullable<string>;
    /** One of the business's money accounts (`not-a-business-account` otherwise). */
    moneyAccountId?: Nullable<UUID>;
    isPaid: boolean;
    paidOn?: Nullable<string>;
    note?: Nullable<string>;
}

/** Changes what a sale says without moving stock. To change its items, delete it (units go back) and sell again. */
export interface UpdateParcelSaleRequest {
    date?: string;
    channel?: ParcelSaleChannel;
    buyerName?: Nullable<string>;
    buyerContact?: Nullable<string>;
    deliveryChargedMinor?: number;
    deliveryCostMinor?: number;
    paymentMethod?: Nullable<string>;
    moneyAccountId?: Nullable<UUID>;
    isPaid?: boolean;
    paidOn?: Nullable<string>;
    note?: Nullable<string>;
}

export interface CreateParcelSaleReturnRequest {
    date: string;
    items: { saleItemId: UUID; quantity: number; refundMinor: number }[];
    /** The units go back on the shelf; false when they are damaged. */
    isRestocked: boolean;
    isRefunded: boolean;
    refundedOn?: Nullable<string>;
    moneyAccountId?: Nullable<UUID>;
    note?: Nullable<string>;
}

export interface ParcelSaleListQuery {
    from?: string;
    to?: string;
    channels?: ParcelSaleChannel[];
    productId?: UUID;
    isPaid?: boolean;
    /** The buyer's name or contact, case ignored. */
    q?: string;
    cursor?: string;
    limit?: number;
}
