import type { Nullable } from '../../../type/nil.type.js';

import type { CommerceTenantAdminViewGap } from './commerce-tenant-admin-view-gap.interface.js';

/**
 * One order on the shop panel's Fulfillment page with its shipment, which carries the courier's state.
 *
 * `TOrder` and `TFulfillment` are `commerce-api`'s own order and fulfillment answers, passed on unchanged: their shapes
 * are `commerce-api`'s OpenAPI document, which the panel generates its types from, so they are not copied here.
 */
export interface CommerceTenantAdminFulfillmentRow<TOrder = unknown, TFulfillment = unknown> {
    order: TOrder;
    /** The order's shipment; null when none has been started, or when it could not be read (`fulfillmentGap`). */
    fulfillment: Nullable<TFulfillment>;
    /** Why the shipment is missing when it could not be read; null when it was read (or there is none). */
    fulfillmentGap: Nullable<CommerceTenantAdminViewGap>;
}
