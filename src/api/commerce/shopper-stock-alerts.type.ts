import type { UUID } from '../../type/uuid.type.js';

/** What a signed-in shopper asked to be told about on one product's page. */
export interface ShopperStockAlerts {
    /** False when this shop sends no emails, so a client offers nothing it could not keep. */
    isOffered: boolean;
    /** The product's variants the shopper waits for. One leaves the list when its email goes out. */
    variantIds: UUID[];
}
