import type { Nullable } from '../../../type/nil.type.js';

import type { TaxiAppViewGap } from './taxi-app-view-gap.enum.js';

/**
 * A part of a taxi-app screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null: the
 * part as its service answered it, or why it is missing.
 *
 * `taxi-app-bff` answers the rest of the screen when one part fails; only the part the screen is about (the person's
 * rides, `taxi-api`'s own data) fails the whole view, with `taxi-api`'s own status.
 */
export interface TaxiAppViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<TaxiAppViewGap>;
}
