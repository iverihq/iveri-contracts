import type { Nullable } from '../../../type/nil.type.js';

import type { DeliveryAppViewGap } from './delivery-app-view-gap.enum.js';

/**
 * A part of a delivery-app screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null:
 * the part as its service answered it, or why it is missing.
 *
 * `delivery-app-bff` answers the rest of the screen when one part fails; only the part the screen is about (the
 * courier's assigned jobs, `delivery-api`'s own data) fails the whole view, with `delivery-api`'s own status.
 */
export interface DeliveryAppViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<DeliveryAppViewGap>;
}
