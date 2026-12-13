import type { UUID } from '../../../type/uuid.type.js';

/** One variant on sale at or below its reorder point, sold out included, as `commerce-api` lists it. */
export interface CommerceTenantAdminRunningLowItem {
    variantId: UUID;
    productId: UUID;
    productName: string;
    variantName: string;
    /** How many variants the product sells, so a variant is named after its product only when there are several. */
    variantCount: number;
    quantityOnHand: number;
    reorderPoint: number;
}
