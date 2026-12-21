/**
 * What a set of orders sold and earned, in one currency's minor units.
 *
 * `goodsMinor - discountMinor + deliveryMinor = totalMinor`, and `totalMinor - refundedMinor = netMinor`.
 */
export interface SalesReportFigures {
    /** Orders that count: paid ones, and ones that never needed a payment and were not cancelled. */
    orders: number;
    /** Pieces in counted orders that were not cancelled: goods of a cancelled order went back on the shelf. */
    units: number;
    /** Goods at the price they were sold at, before a discount code. */
    goodsMinor: number;
    discountMinor: number;
    deliveryMinor: number;
    /** What the orders came to: what shoppers paid. */
    totalMinor: number;
    refundedOrders: number;
    refundedMinor: number;
    netMinor: number;
}
