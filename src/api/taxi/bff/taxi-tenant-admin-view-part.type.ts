import type { Nullable } from '../../../type/nil.type.js';

import type { TaxiTenantAdminViewGap } from './taxi-tenant-admin-view-gap.enum.js';

/**
 * A part of a taxi company panel screen view that the screen can be drawn without. Exactly one of `data` and `gap` is
 * null: the part as its service answered it, or why it is missing.
 *
 * `taxi-tenant-admin-bff` answers the rest of the screen when one part fails; only the part the screen cannot be drawn
 * without fails the whole view. A licence refusal (`licence-inactive`) is never a gap: it refuses the whole view, so the
 * panel's licence pause sees it.
 */
export interface TaxiTenantAdminViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<TaxiTenantAdminViewGap>;
}
