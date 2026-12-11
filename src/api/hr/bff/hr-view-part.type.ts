import type { Nullable } from '../../../type/nil.type.js';

import type { HrViewGap } from './hr-view-gap.enum.js';

/**
 * A part of a screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null: the part as
 * its service answered it, or why it is missing.
 *
 * A BFF answers the rest of the screen when one part fails; only the part the screen cannot be drawn without fails the
 * whole view.
 */
export interface HrViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<HrViewGap>;
}
