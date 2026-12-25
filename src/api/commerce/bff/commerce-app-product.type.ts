import type { IsoDateTime } from '../../../type/iso-date-time.type.js';
import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { ProductDetail } from '../product-detail.type.js';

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
    /**
     * The last day the sale prices hold, `YYYY-MM-DD` in the shop's time zone, while a sale with an end runs. Null for any
     * other product, and absent from an older shopfront.
     */
    saleEndsOn?: Nullable<string>;
    /** The moment those prices end, so an open screen reads the product again then. Set exactly when `saleEndsOn` is. */
    saleEndsAt?: Nullable<IsoDateTime>;
    /** Whether a shopper can buy it now: false while sold out, and while only announced. */
    inStock: boolean;
    /** When it goes on sale, while that is still ahead; null once it can be bought. */
    availableFrom: Nullable<IsoDateTime>;
    /**
     * Within how many calendar days the shop sends it, counted from the payment: the product's own number or the shop's.
     * Null when neither says one, and then nothing is said. A basket is sent within the longest of its products', and
     * says nothing when one of them is null.
     */
    dispatchDays: Nullable<number>;
    /** Only on one product's own read, `[]` for none; lists leave it out. */
    details?: ProductDetail[];
    images: CommerceAppImage[];
    variants: CommerceAppVariant[];
}
