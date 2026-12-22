import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** A sold-out variant and how many shoppers wait for it. **A number only**: who they are is not the shop's to read. */
export interface MerchantStockAlert {
    productId: UUID;
    productName: string;
    variantId: UUID;
    variantName: string;
    /** How many variants the product sells, so a variant is named after its product only when there are several. */
    variantCount: number;
    waitingCount: number;
    /** When the first of them asked. */
    waitingSince: IsoDateTime;
}
