/**
 * Every order placed in the report's days, so the report can be checked against the orders list:
 * `placed = counted + unpaid + cancelled`.
 */
export interface SalesReportOrderCounts {
    placed: number;
    /** In the figures: paid, or needing no payment and not cancelled. */
    counted: number;
    /** Not in the figures: owed a payment that has not arrived, and not cancelled. */
    unpaid: number;
    /** Not in the figures: cancelled without any money having arrived. */
    cancelled: number;
}
