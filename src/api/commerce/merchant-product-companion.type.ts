import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** A product the merchant says goes well with another, as the panel's own list shows it. */
export interface MerchantProductCompanion {
    productId: UUID;
    name: string;
    slug: string;
    /** False means archived: kept in the list, and not shown to shoppers. */
    isActive: boolean;
    /** False means nothing of it can be bought now, so shoppers do not see it here. */
    isInStock: boolean;
    /** When it goes on sale; shoppers do not see it here before then. Null, or past, means it is. */
    availableFrom: Nullable<IsoDateTime>;
}
