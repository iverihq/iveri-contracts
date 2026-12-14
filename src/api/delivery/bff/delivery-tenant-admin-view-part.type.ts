import type { Nullable } from '../../../type/nil.type.js';

import type { DeliveryTenantAdminViewGap } from './delivery-tenant-admin-view-gap.enum.js';

/**
 * A part of a delivery company panel screen view that the screen can be drawn without. Exactly one of `data` and `gap`
 * is null: the part as its service answered it, or why it is missing.
 *
 * `delivery-tenant-admin-bff` answers the rest of the screen when one part fails; only the part the screen cannot be
 * drawn without fails the whole view. A licence refusal (`licence-inactive`) is never a gap: it refuses the whole view,
 * so the panel's licence pause sees it.
 */
export interface DeliveryTenantAdminViewPart<T> {
    data: Nullable<T>;
    gap: Nullable<DeliveryTenantAdminViewGap>;
}
