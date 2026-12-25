import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';
import type { DeliveryUndeliveredReason } from '../delivery/delivery-undelivered-reason.enum.js';

import type { RestaurantChannel } from './restaurant-channel.enum.js';
import type { RestaurantDeliveryState } from './restaurant-delivery-state.enum.js';
import type { RestaurantOrderPaymentStatus } from './restaurant-order-payment-status.enum.js';
import type { RestaurantDinerOrderProblem } from './restaurant-order-problem.type.js';
import type { RestaurantOrderStatus } from './restaurant-order-status.enum.js';
import type { RestaurantOrderLineRequest } from './restaurant-order.type.js';
import type { RestaurantPayWith } from './restaurant-pay-with.enum.js';

/** A pin on the map and the words a driver reads. There is no address search, so the pin is what counts. */
export interface RestaurantDeliveryAddress {
    address: string;
    details: string | null;
    latitude: number;
    longitude: number;
}

export interface RestaurantDeliveryAddressRequest {
    address: string;
    details?: string | null;
    latitude: number;
    longitude: number;
}

export interface PlaceRestaurantOrderRequest {
    branchId: UUID;
    /** Takeaway or delivery. A table's order goes through its code. */
    channel: RestaurantChannel;
    lines: RestaurantOrderLineRequest[];
    note?: string | null;
    /** When it should be ready. Null or absent means as soon as it can be. */
    requestedFor?: IsoDateTime | null;
    payWith: RestaurantPayWith;
    customerName: string;
    customerPhone: string;
    /** Required for delivery, refused otherwise. */
    deliveryAddress?: RestaurantDeliveryAddressRequest | null;
    /**
     * Where the bank's page sends the diner back to after an online payment. Only an address on one of the restaurant's
     * own allowed origins is used; anything else, or nothing, returns them to the restaurant's website. Arriving there
     * says nothing about the payment: the order is read again.
     */
    returnUrl?: string | null;
    /**
     * The total the diner was shown, delivery and offers included. It is never what is charged: an order that would cost
     * more is refused with `price-changed`, and one that costs less is placed at the lower price. Left out: not checked.
     */
    expectedTotalMinor?: number | null;
}

/** Opening the payment page again, optionally naming where the bank's page returns to (as on placing). */
export interface PayRestaurantOrderRequest {
    returnUrl?: string | null;
}

/**
 * Everything the server would charge for a basket, before anybody commits to it. It prices a dish outside its hours, because
 * the time is often chosen after; `order-times` with the basket's `itemIds` says when all of it is served.
 */
export interface RestaurantOrderQuoteRequest {
    branchId: UUID;
    channel: RestaurantChannel;
    lines: RestaurantOrderLineRequest[];
    deliveryAddress?: RestaurantDeliveryAddressRequest | null;
}

export interface RestaurantOrderQuote {
    subtotalMinor: number;
    discountMinor: number;
    deliveryFeeMinor: number;
    totalMinor: number;
    currency: string;
    /** Short of the branch's minimum for delivery. Null when it is met or does not apply. */
    shortOfMinimumMinor: number | null;
}

export interface RestaurantDinerOrderLineOption {
    optionId: UUID;
    groupName: LocalizedText;
    name: LocalizedText;
}

export interface RestaurantDinerOrderLine {
    id: UUID;
    itemId: UUID;
    name: LocalizedText;
    quantity: number;
    options: RestaurantDinerOrderLineOption[];
    note: string | null;
    /** What was charged, after any promotion. */
    lineTotalMinor: number;
    discountMinor: number;
}

/** An order as the person who placed it sees it. It names no staff, table, station or provider. */
export interface RestaurantDinerOrder {
    trackingToken: string;
    number: number;
    branchId: UUID;
    branchName: LocalizedText;
    branchAddress: LocalizedText;
    branchPhone: string | null;
    channel: RestaurantChannel;
    status: RestaurantOrderStatus;
    paymentStatus: RestaurantOrderPaymentStatus;
    deliveryState: RestaurantDeliveryState | null;
    /** Why the courier could not hand it over, for the diner's own sentence. The courier's note is never here. */
    deliveryUndeliveredReason: DeliveryUndeliveredReason | null;
    deliveryAddress: RestaurantDeliveryAddress | null;
    customerName: string | null;
    note: string | null;
    requestedFor: IsoDateTime | null;
    /** When it is expected to be ready, for the diner to plan around. Staff may have changed it. */
    expectedAt: IsoDateTime | null;
    /** The time first given, once staff have changed it. Null while `expectedAt` is still that one. */
    firstExpectedAt: IsoDateTime | null;
    subtotalMinor: number;
    discountMinor: number;
    deliveryFeeMinor: number;
    totalMinor: number;
    currency: string;
    lines: RestaurantDinerOrderLine[];
    placedAt: IsoDateTime;
    readyAt: IsoDateTime | null;
    completedAt: IsoDateTime | null;
    cancelledAt: IsoDateTime | null;
    /** Whether the person collecting it can say now that they are here, or change or take back what they said. */
    canSayArrived: boolean;
    /** From when they can, `RESTAURANT_ARRIVAL_MINUTES_BEFORE` before it is expected. Null for an order nobody collects. */
    arrivalFrom: IsoDateTime | null;
    /** When they said they are here, or null. */
    arrivedAt: IsoDateTime | null;
    /** How to find them, in their own words. Null when they gave none. */
    arrivalNote: string | null;
    /** Whether a checkout can still be opened for it. */
    canPay: boolean;
    /** Whether the person who placed it can still say how it was. */
    canReview: boolean;
    /** Whether they can say now that something was wrong with it. */
    canReportProblem: boolean;
    /** Until when they can, once it is completed; null before that and for an order nobody can report on. */
    problemReportUntil: IsoDateTime | null;
    /** What they said was wrong, with the restaurant's answer once there is one. */
    problem: RestaurantDinerOrderProblem | null;
    /**
     * The Baasi conversation with the restaurant about this order, for the diner who placed it while signed in, once it
     * is open. Null on a guest's order, on a link followed without the account, and before it opens. It stays set after
     * the order ends, because the two can still read it.
     */
    chatConversationId: UUID | null;
}

export interface RestaurantOrderPlaced {
    order: RestaurantDinerOrder;
    /** Null when paying at the restaurant, or when the provider could not be reached yet. */
    checkoutUrl: string | null;
}

export interface RestaurantOrderCheckout {
    checkoutUrl: string;
}

export interface RestaurantDinerOrderPage {
    items: RestaurantDinerOrder[];
    total: number;
}

/**
 * When an order can be ready. Every time offered falls in the branch's opening hours and, asked with a basket's `itemIds`,
 * in the hours of every dish named: a dish is judged at the moment the kitchen would start on it.
 */
export interface PublicRestaurantOrderTimes {
    channel: RestaurantChannel;
    isAccepting: boolean;
    isOpenNow: boolean;
    canOrderNow: boolean;
    /** The soonest it could be ready if ordered now. */
    earliestAt: IsoDateTime | null;
    times: IsoDateTime[];
    /**
     * The branch is busy and takes no order for a time before this, so `canOrderNow` is false and `times` start after
     * it. Null when it is not paused.
     */
    pausedUntil: IsoDateTime | null;
    /**
     * Of the dishes asked about, the ones not served if ordered now, which makes `canOrderNow` false. With no `times`
     * left either, the dishes are never served together at a time that can be ordered for.
     */
    notServedNowItemIds: UUID[];
}

export interface PublicRestaurantDeliveryQuote {
    isDeliverable: boolean;
    distanceMeters: number;
    feeMinor: number;
    minimumOrderMinor: number;
    freeOverMinor: number | null;
    prepMinutes: number;
    currency: string;
}
