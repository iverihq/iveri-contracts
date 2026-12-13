import type { CommerceAppShelfItem } from './commerce-app-shelf-item.interface.js';

/**
 * Several products by slug in one answer from `commerce-app-bff`, for the screens that hold slugs and read the live
 * catalogue for everything else: the basket, the saved list and the recently viewed row. Public.
 *
 * Items come back in the order asked, one per distinct slug; at most {@link COMMERCE_APP_SHELF_MAX_SLUGS}.
 */
export interface CommerceAppShelfView {
    items: CommerceAppShelfItem[];
}
