import type { UUID } from '../../type/uuid.type.js';

/** One form of a product (a size, a colour) in a sales report. */
export interface SalesReportVariant {
    variantId: UUID;
    name: string;
    units: number;
    goodsMinor: number;
}
