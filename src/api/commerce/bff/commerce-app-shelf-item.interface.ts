import type { Nullable } from '../../../type/nil.type.js';

import type { CommerceAppProduct } from './commerce-app-product.interface.js';
import type { CommerceAppViewGap } from './commerce-app-view-gap.enum.js';

/**
 * One product of a {@link CommerceAppShelfView}, by the slug the app asked for. Exactly one of `product` and `gap` is
 * null: `not-found` is a product the shop no longer sells (the app says so on the line), `unavailable` a read that
 * failed (the app treats the shop as unavailable for now).
 */
export interface CommerceAppShelfItem {
    slug: string;
    product: Nullable<CommerceAppProduct>;
    gap: Nullable<CommerceAppViewGap>;
}
