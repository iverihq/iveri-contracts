import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';

/**
 * One aisle of the shop. Flat, with a parent id (the app decides how the tree is drawn), and `productCount` is never
 * zero, because the shopfront leaves out an aisle a shopper would find nothing in.
 */
export interface CommerceAppCategory {
    id: UUID;
    name: string;
    slug: string;
    parentId: Nullable<UUID>;
    productCount: number;
}
