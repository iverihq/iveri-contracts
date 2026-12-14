import type { Nullable } from '../../../type/nil.type.js';

import type { GymTenantAdminViewGap } from './gym-tenant-admin-view-gap.enum.js';

/**
 * A part of a gym panel screen view that the screen can be drawn without. Exactly one of `data` and `gap` is null: the
 * part as `gym-api` answered it, or why it is missing.
 *
 * `gym-tenant-admin-bff` answers the rest of the screen when one part fails; only the part the screen cannot be drawn
 * without fails the whole view. A part the person holds no permission for is `not-allowed` without being asked for. A
 * licence refusal (`licence-inactive`) is never a gap: it refuses the whole view, so the panel's licence pause sees it.
 */
export interface GymTenantAdminViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<GymTenantAdminViewGap>;
}
