import type { IsoDateTime } from '../../../type/iso-date-time.type.js';
import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';

import type { CommerceAppImage } from './commerce-app-image.type.js';
import type { CommerceAppVariant } from './commerce-app-variant.type.js';

/**
 * A product as `commerce-storefront-api` publishes it to a shopper, deliberately narrower than Commerce's own
 * catalogue. `fromPriceMinor` is the lowest price a shopper can pay (a variant's own price or the product's).
 */
export interface CommerceAppProduct {
    id: UUID;
    name: string;
    slug: string;
    description: Nullable<string>;
    currency: string;
    fromPriceMinor: number;
    /** The "was" price of the form `fromPriceMinor` comes from; null unless above it. */
    fromCompareAtPriceMinor: Nullable<number>;
    /** Whether a shopper can buy it now: false while sold out, and while only announced. */
    inStock: boolean;
    /** When it goes on sale, while that is still ahead; null once it can be bought. */
    availableFrom: Nullable<IsoDateTime>;
    images: CommerceAppImage[];
    variants: CommerceAppVariant[];
}
