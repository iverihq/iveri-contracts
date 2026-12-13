import type { Nullable } from '../../../type/nil.type.js';

import type { CommerceAppDeliveryPrice } from './commerce-app-delivery-price.interface.js';

/**
 * Who the shop is, as its merchant set it in the panel (`GET /catalog/shop`). Every field is null when the merchant set
 * nothing, and the app then says "shop" in its own words.
 */
export interface CommerceAppShopProfile {
    name: Nullable<string>;
    tagline: Nullable<string>;
    contactEmail: Nullable<string>;
    contactPhone: Nullable<string>;
    logoUrl: Nullable<string>;
    logoWidth: Nullable<number>;
    logoHeight: Nullable<number>;
    /** What delivery costs; null when it is free. */
    deliveryPrice: Nullable<CommerceAppDeliveryPrice>;
}
