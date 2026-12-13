import type { Nullable } from '../../../type/nil.type.js';

import type { ClinicTenantAdminViewGap } from './clinic-tenant-admin-view-gap.enum.js';

/**
 * A part of a clinic panel screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null:
 * the part as `clinic-api` answered it, or why it is missing.
 *
 * `clinic-tenant-admin-bff` answers the rest of the screen when one part fails; only the part the screen cannot be drawn
 * without fails the whole view. A licence refusal (`licence-inactive`) is never a gap: it refuses the whole view, so the
 * panel's licence pause sees it.
 */
export interface ClinicTenantAdminViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<ClinicTenantAdminViewGap>;
}
