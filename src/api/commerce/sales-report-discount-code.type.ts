/** What one discount code did in the counted orders. Their discounts add up to the report's `discountMinor`. */
export interface SalesReportDiscountCode {
    /** The code's text as the orders kept it, so a deleted code still appears. */
    code: string;
    orders: number;
    discountMinor: number;
    /** What the orders that used it came to, after the discount. */
    totalMinor: number;
}
