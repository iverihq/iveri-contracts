import type { UUID } from '../../type/uuid.type.js';

import type { SalesReportVariant } from './sales-report-variant.type.js';

/** A product sold in counted orders that were not cancelled, under the name it has now. */
export interface SalesReportProduct {
    productId: UUID;
    name: string;
    orders: number;
    units: number;
    /** Before discount codes, which come off a whole order rather than one product. */
    goodsMinor: number;
    /** Every form of it that sold, best first. */
    variants: SalesReportVariant[];
}
