import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';
import type { DeliveryUndeliveredReason } from '../delivery/delivery-undelivered-reason.enum.js';

import type { RestaurantChannel } from './restaurant-channel.enum.js';
import type { RestaurantDeliveryState } from './restaurant-delivery-state.enum.js';
import type { RestaurantDeliveryAddress } from './restaurant-diner-order.type.js';
import type { RestaurantLineStatus } from './restaurant-line-status.enum.js';
import type { RestaurantOrderPaymentStatus } from './restaurant-order-payment-status.enum.js';
import type { RestaurantOrderSource } from './restaurant-order-source.enum.js';
import type { RestaurantOrderStatus } from './restaurant-order-status.enum.js';

/** What was chosen on a line, as it was named and priced when ordered. */
export interface RestaurantOrderLineOption {
    optionId: UUID;
    groupName: LocalizedText;
    name: LocalizedText;
    priceDeltaMinor: number;
}

export interface RestaurantOrderLine {
    id: UUID;
    itemId: UUID;
    stationId: UUID;
    name: LocalizedText;
    quantity: number;
    unitPriceMinor: number;
    /** After any promotion, so every sum built on it is already right. */
    lineTotalMinor: number;
    discountMinor: number;
    options: RestaurantOrderLineOption[];
    note: string | null;
    status: RestaurantLineStatus;
    startedAt: IsoDateTime | null;
    readyAt: IsoDateTime | null;
    voidedAt: IsoDateTime | null;
    voidReason: string | null;
}

export interface RestaurantOrder {
    id: UUID;
    /** Per branch and business day, so a kitchen can call it across the room. */
    number: number;
    branchId: UUID;
    billId: UUID;
    tableId: UUID | null;
    tableLabel: string | null;
    channel: RestaurantChannel;
    source: RestaurantOrderSource;
    status: RestaurantOrderStatus;
    paymentStatus: RestaurantOrderPaymentStatus;
    deliveryState: RestaurantDeliveryState | null;
    /** Why the courier could not hand it over, while it is coming back or back. Null otherwise. */
    deliveryUndeliveredReason: DeliveryUndeliveredReason | null;
    /** The courier's own words, if any. Kept only while the order is open, and never shown to the diner. */
    deliveryUndeliveredNote: string | null;
    deliveryAddress: RestaurantDeliveryAddress | null;
    customerId: UUID | null;
    customerName: string | null;
    customerPhone: string | null;
    note: string | null;
    /** When it should be ready. Null means as soon as it can be. */
    requestedFor: IsoDateTime | null;
    /** When a diner's online order is expected to be ready, as they are told. Null for a table's or a waiter's order. */
    expectedAt: IsoDateTime | null;
    /** The time first given, once staff have changed it. Null while `expectedAt` is still that one. */
    firstExpectedAt: IsoDateTime | null;
    /** When the person collecting it said they are here, or null. */
    arrivedAt: IsoDateTime | null;
    /** How to find them, in their own words. */
    arrivalNote: string | null;
    subtotalMinor: number;
    discountMinor: number;
    deliveryFeeMinor: number;
    currency: string;
    lines: RestaurantOrderLine[];
    placedAt: IsoDateTime;
    acceptedAt: IsoDateTime | null;
    readyAt: IsoDateTime | null;
    completedAt: IsoDateTime | null;
    cancelledAt: IsoDateTime | null;
    cancelReason: string | null;
    /**
     * The Baasi conversation between the diner and the restaurant's staff, once one is open: only an order a signed-in
     * diner placed for takeaway or delivery has one, never a table's. Staff take it up with `POST /orders/:id/chat`.
     */
    chatConversationId: UUID | null;
    version: number;
}

/** What is being ordered. A client never sends a price. */
export interface RestaurantOrderLineRequest {
    itemId: UUID;
    quantity: number;
    optionIds?: UUID[];
    note?: string | null;
}

/** A waiter entering an order. */
export interface CreateRestaurantOrderRequest {
    branchId: UUID;
    channel: RestaurantChannel;
    /** Required for dine-in, refused otherwise. */
    tableId?: UUID | null;
    lines: RestaurantOrderLineRequest[];
    customerName?: string | null;
    customerPhone?: string | null;
    note?: string | null;
}

export interface CancelRestaurantOrderRequest {
    reason: string;
}

export interface VoidRestaurantOrderLineRequest {
    reason: string;
}
