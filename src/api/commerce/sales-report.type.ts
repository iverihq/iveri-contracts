import type { SalesReportCurrency } from './sales-report-currency.type.js';
import type { SalesReportGranularity } from './sales-report-granularity.enum.js';
import type { SalesReportOrderCounts } from './sales-report-order-counts.type.js';

/**
 * What a shop sold and earned over a stretch of days, by the day each order was placed. A refund counts against the day
 * its order was placed, not the day the money went back. Names no shopper.
 */
export interface SalesReport {
    /** First and last day, `YYYY-MM-DD`, both included, in `timeZone`. */
    from: string;
    to: string;
    /** The shop's IANA time zone, which decides where a day begins. */
    timeZone: string;
    granularity: SalesReportGranularity;
    orderCounts: SalesReportOrderCounts;
    /** One entry per currency that has counted orders, the largest number of orders first. */
    currencies: SalesReportCurrency[];
}
