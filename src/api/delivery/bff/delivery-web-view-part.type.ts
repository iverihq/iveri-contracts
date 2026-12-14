import type { Nullable } from '../../../type/nil.type.js';

import type { DeliveryWebViewGap } from './delivery-web-view-gap.enum.js';

/**
 * A part of a delivery-web screen view the screen can be drawn without. Exactly one of `data` and `gap` is null: the
 * part as its service answered it, or why it is missing.
 *
 * `delivery-web-bff` answers the rest of the screen when one part fails; only the part the screen cannot be drawn
 * without (the offer list itself) fails the whole view.
 */
export interface DeliveryWebViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<DeliveryWebViewGap>;
}
