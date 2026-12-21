import type { SalesReportFigures } from './sales-report-figures.type.js';

/** One day or month of a sales report. A period without orders is present, with zeroes. */
export interface SalesReportPeriod extends SalesReportFigures {
    /** `YYYY-MM-DD` for a day, `YYYY-MM` for a month, in the shop's time zone. */
    period: string;
}
