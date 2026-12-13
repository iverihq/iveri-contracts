import type { CommerceAppCategory } from './commerce-app-category.type.js';
import type { CommerceAppProductsPage } from './commerce-app-products-page.type.js';
import type { CommerceAppShopProfile } from './commerce-app-shop-profile.type.js';
import type { CommerceAppViewPart } from './commerce-app-view-part.type.js';

/**
 * The home tab as it opens, in one answer from `commerce-app-bff`: the shop's newest products, its own name and
 * delivery price, and its aisles. Public: a shopper browses before they are anybody.
 *
 * **The newest products are the screen**: the shopfront's 503 (a shop it cannot reach, or one whose licence lapsed,
 * never saying which) is the whole answer, and the app shows its calm "shop isn't available" state. The profile and
 * the aisles are parts, so either being unreadable costs only its row.
 */
export interface CommerceAppHomeView {
    newest: CommerceAppProductsPage;
    shop: CommerceAppViewPart<CommerceAppShopProfile>;
    categories: CommerceAppViewPart<CommerceAppCategory[]>;
}
