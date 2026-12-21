import type { SalesReportDiscountCode } from './sales-report-discount-code.type.js';
import type { SalesReportFigures } from './sales-report-figures.type.js';
import type { SalesReportPeriod } from './sales-report-period.type.js';
import type { SalesReportProduct } from './sales-report-product.type.js';

/** Everything a sales report says about one currency. Currencies are never added together. */
export interface SalesReportCurrency {
    currency: string;
    totals: SalesReportFigures;
    /** Cancelled orders whose payment has not been given back yet; still inside `netMinor`. */
    awaitingRefundOrders: number;
    awaitingRefundMinor: number;
    periods: SalesReportPeriod[];
    /** Best sellers by pieces, at most `SALES_REPORT_MAX_PRODUCTS`. */
    products: SalesReportProduct[];
    /** How many products sold in all, which may be more than `products` lists. */
    productCount: number;
    discountCodes: SalesReportDiscountCode[];
}
