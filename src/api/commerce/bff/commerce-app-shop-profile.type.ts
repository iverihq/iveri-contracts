import type { Nullable } from '../../../type/nil.type.js';
import type { ShopBreak } from '../shop-break.type.js';
import type { ShopNotice } from '../shop-notice.type.js';

import type { CommerceAppDeliveryPrice } from './commerce-app-delivery-price.type.js';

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
    /** Set while the shop takes no new orders. Absent from a shopfront older than breaks, which reads as null. */
    currentBreak?: Nullable<ShopBreak>;
    /** The shop's own line above every page. Absent from a shopfront older than notices, which reads as null. */
    notice?: Nullable<ShopNotice>;
}
