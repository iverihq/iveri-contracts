import type { Nullable } from '../../../type/nil.type.js';

import type { ClinicAppViewGap } from './clinic-app-view-gap.enum.js';

/**
 * A part of a clinic-app screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null: the
 * part as `clinic-api` answered it, or why it is missing.
 *
 * `clinic-app-bff` answers the rest of the screen when one part fails; only the part the screen is about fails the
 * whole view, with `clinic-api`'s own status (a lapsed clinic's 404 or 403 `licence-inactive` reaches the app as it
 * came).
 */
export interface ClinicAppViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<ClinicAppViewGap>;
}
