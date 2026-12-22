import type { CommerceAppCategory } from './commerce-app-category.type.js';
import type { CommerceAppProduct } from './commerce-app-product.type.js';
import type { CommerceAppProductsPage } from './commerce-app-products-page.type.js';
import type { CommerceAppShopProfile } from './commerce-app-shop-profile.type.js';
import type { CommerceAppViewPart } from './commerce-app-view-part.type.js';

/**
 * The home tab as it opens, in one answer from `commerce-app-bff`: the shop's newest products, the ones the merchant
 * features, its own name and delivery price, and its aisles. Public: a shopper browses before they are anybody.
 *
 * **The newest products are the screen**: the shopfront's 503 (a shop it cannot reach, or one whose licence lapsed,
 * never saying which) is the whole answer, and the app shows its calm "shop isn't available" state. The featured
 * and announced products, the profile and the aisles are parts, so one being unreadable costs only its row.
 */
export interface CommerceAppHomeView {
    newest: CommerceAppProductsPage;
    /** The merchant's own picks that can be bought now, in their order; empty when they picked none. */
    featured: CommerceAppViewPart<CommerceAppProduct[]>;
    /** What the shop has announced and does not sell yet, soonest first; empty when nothing is. */
    comingSoon: CommerceAppViewPart<CommerceAppProduct[]>;
    shop: CommerceAppViewPart<CommerceAppShopProfile>;
    categories: CommerceAppViewPart<CommerceAppCategory[]>;
}
