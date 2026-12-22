import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** A variant that is sold out or announced, and how many shoppers wait for it. **A number only**: who they are is not the shop's to read. */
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
    /** When its product goes on sale, while that is still ahead; null for one that is sold out. */
    availableFrom: Nullable<IsoDateTime>;
}
