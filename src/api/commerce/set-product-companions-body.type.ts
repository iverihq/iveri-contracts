import type { UUID } from '../../type/uuid.type.js';

/** The whole list of what goes well with a product, in the order shoppers see it. Empty clears it. */
export interface SetProductCompanionsBody {
    productIds: UUID[];
}
