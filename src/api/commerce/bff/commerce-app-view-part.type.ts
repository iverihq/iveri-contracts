import type { Nullable } from '../../../type/nil.type.js';

import type { CommerceAppViewGap } from './commerce-app-view-gap.enum.js';

/**
 * A part of a commerce-app screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null:
 * the part as the shopfront answered it, or why it is missing.
 *
 * `commerce-app-bff` answers the rest of the screen when one part fails; only the part the screen is about fails the
 * whole view (with the shopfront's own status, so a 404 product and a 503 shop reach the app as they came).
 */
export interface CommerceAppViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<CommerceAppViewGap>;
}
