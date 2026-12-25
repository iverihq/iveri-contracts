import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { RestaurantBillStatus } from './restaurant-bill-status.enum.js';
import type { RestaurantChannel } from './restaurant-channel.enum.js';
import type { RestaurantOrder } from './restaurant-order.type.js';
import type { RestaurantPaymentMethod } from './restaurant-payment-method.enum.js';

/** Some or all portions of one line on a bill: two of five plates of khinkali. */
export interface RestaurantBillDish {
    /** The line of an order on the bill. */
    lineId: UUID;
    /** At least one, and never more than the line holds. */
    quantity: number;
}

export interface RestaurantPayment {
    id: UUID;
    billId: UUID;
    method: RestaurantPaymentMethod;
    /** Negative for a refund. */
    amountMinor: number;
    tipMinor: number;
    /**
     * The cash the diner handed over, when the till recorded it: at least the amount and the tip. Null for a card, an
     * online payment, a refund, and cash taken without counting what was handed over.
     */
    tenderedMinor: number | null;
    /** What was given back from `tenderedMinor`, worked out by the server. Null whenever `tenderedMinor` is. */
    changeMinor: number | null;
    /** What was paid for, dish by dish. Empty for a payment of an amount, an online payment and a refund. */
    dishes: RestaurantBillDish[];
    /** The payment a refund gives back. */
    refundOfId: UUID | null;
    note: string | null;
    recordedByUserId: UUID | null;
    createdAt: IsoDateTime;
}

/**
 * Moving a party to another table (`POST /bills/:id/move`): the bill, its orders and what the table asked for go with
 * them. At a table where somebody is already sitting the two bills are joined, and only when `joinBillId` names the bill
 * staff saw there, so a table taken or cleared meanwhile is refused (`floor-changed`) rather than joined by surprise.
 */
export interface MoveRestaurantBillRequest {
    tableId: UUID;
    joinBillId?: UUID | null;
}

/** Where a bill went when it was joined with another table's. */
export interface RestaurantBillJoinedInto {
    billId: UUID;
    tableLabel: string | null;
}

/** What a table has run up, or what one takeaway adds up to. */
export interface RestaurantBill {
    id: UUID;
    branchId: UUID;
    tableId: UUID | null;
    tableLabel: string | null;
    channel: RestaurantChannel;
    status: RestaurantBillStatus;
    currency: string;
    subtotalMinor: number;
    serviceChargeBasisPoints: number;
    serviceChargeMinor: number;
    deliveryFeeMinor: number;
    discountMinor: number;
    totalMinor: number;
    /** Net of refunds. */
    paidMinor: number;
    /** What is still owing, never below zero. */
    balanceMinor: number;
    tipMinor: number;
    orders: RestaurantOrder[];
    payments: RestaurantPayment[];
    /**
     * The portions already paid for by name, one entry per line. A payment given back in full pays for nothing any more;
     * one given back in part still does. Money paid as an amount is in `paidMinor` and names no dish.
     */
    paidDishes: RestaurantBillDish[];
    openedAt: IsoDateTime;
    closedAt: IsoDateTime | null;
    /** Set on a bill whose orders were joined onto another; it is cancelled and holds nothing. */
    joinedInto: RestaurantBillJoinedInto | null;
}

/** A bill as a line in a list. */
export interface RestaurantBillSummary {
    id: UUID;
    branchId: UUID;
    tableLabel: string | null;
    channel: RestaurantChannel;
    status: RestaurantBillStatus;
    currency: string;
    totalMinor: number;
    paidMinor: number;
    balanceMinor: number;
    openedAt: IsoDateTime;
    closedAt: IsoDateTime | null;
}

export interface RecordRestaurantPaymentRequest {
    method: RestaurantPaymentMethod.CASH | RestaurantPaymentMethod.CARD;
    amountMinor: number;
    tipMinor?: number;
    /** Cash only: what the diner handed over, at least `amountMinor` plus `tipMinor`. The change is the rest. */
    tenderedMinor?: number | null;
    note?: string | null;
    /**
     * The dishes this pays for. `amountMinor` is then what the server says they cost: their part of the bill's total,
     * so with the service charge, and never more than is owing. A portion already paid for is refused
     * (`dish-already-paid`), and an amount that is not that sum any more too (`bill-changed`).
     */
    dishes?: RestaurantBillDish[];
}

export interface RefundRestaurantPaymentRequest {
    amountMinor: number;
    reason: string;
}

/** One way of paying over a day. Refunds are netted out, so `cash` is what the drawer should hold. */
export interface RestaurantTakingsByMethod {
    method: RestaurantPaymentMethod;
    amountMinor: number;
    tipMinor: number;
    count: number;
}

export interface RestaurantDailyTakings {
    branchId: UUID;
    /** The business day, in the branch's own calendar. */
    date: string;
    currency: string;
    totalMinor: number;
    tipMinor: number;
    byMethod: RestaurantTakingsByMethod[];
    refundsMinor: number;
    billsSettled: number;
    /** Bills from that day still owing something. */
    billsOpen: number;
    openBalanceMinor: number;
}

export interface RestaurantSalesByChannel {
    channel: RestaurantChannel;
    orderCount: number;
    salesMinor: number;
}

export interface RestaurantSalesByItem {
    itemId: UUID;
    name: Record<string, string>;
    quantity: number;
    salesMinor: number;
}

export interface RestaurantSalesByHour {
    /** In the branch's zone, 0 to 23. */
    hour: number;
    orderCount: number;
    salesMinor: number;
}

export interface RestaurantSalesByDay {
    date: string;
    orderCount: number;
    salesMinor: number;
}

export interface RestaurantSalesReport {
    branchId: UUID;
    from: string;
    to: string;
    currency: string;
    orderCount: number;
    salesMinor: number;
    averageOrderMinor: number;
    byChannel: RestaurantSalesByChannel[];
    byDay: RestaurantSalesByDay[];
    byHour: RestaurantSalesByHour[];
    topItems: RestaurantSalesByItem[];
}
