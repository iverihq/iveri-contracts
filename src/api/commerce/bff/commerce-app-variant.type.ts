import type { UUID } from '../../../type/uuid.type.js';

/**
 * One variant of a product, as the shopfront publishes it. **No stock count**: whether a shopper can buy it is all the
 * shopfront says, because how many are left tells anybody who asks what a merchant holds.
 */
export interface CommerceAppVariant {
    id: UUID;
    name: string;
    options: Record<string, string>;
    priceMinor: number;
    inStock: boolean;
}
