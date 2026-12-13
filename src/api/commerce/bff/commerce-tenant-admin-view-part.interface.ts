import type { Nullable } from '../../../type/nil.type.js';

import type { CommerceTenantAdminViewGap } from './commerce-tenant-admin-view-gap.interface.js';

/**
 * A part of a commerce panel screen view that the screen can be drawn without. Exactly one of `data` and `gap` is
 * null: the part as `commerce-api` answered it, or why it is missing.
 *
 * `commerce-tenant-admin-bff` answers the rest of the screen when one part fails; only the part the screen cannot be
 * drawn without fails the whole view. A licence refusal (`licence-inactive`) is never a gap: it refuses the whole view,
 * so the panel's licence pause sees it.
 */
export interface CommerceTenantAdminViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<CommerceTenantAdminViewGap>;
}
