import type { Nullable } from '../../../type/nil.type.js';

import type { TaxiWebViewGap } from './taxi-web-view-gap.enum.js';

/**
 * A part of a taxi-web screen view the screen can be drawn without. Exactly one of `data` and `gap` is null: the part as
 * its service answered it, or why it is missing.
 *
 * `taxi-web-bff` answers the rest of the screen when one part fails; only the part the screen cannot be drawn without
 * (the offer list itself) fails the whole view.
 */
export interface TaxiWebViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<TaxiWebViewGap>;
}
