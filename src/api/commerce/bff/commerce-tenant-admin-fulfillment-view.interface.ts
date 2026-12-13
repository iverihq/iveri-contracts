import type { CommerceTenantAdminFulfillmentRow } from './commerce-tenant-admin-fulfillment-row.interface.js';

/**
 * The shop panel's Fulfillment page, in one answer from `commerce-tenant-admin-bff`, where it used to be the order list
 * and then one read per shipment.
 *
 * The rows are the confirmed and fulfilled orders among the latest, newest first, or the one order the page was opened
 * at (`?orderId=`). The orders fail the view whole; a shipment that could not be read is a gap on its own row.
 */
export interface CommerceTenantAdminFulfillmentView<TOrder = unknown, TFulfillment = unknown> {
    rows: CommerceTenantAdminFulfillmentRow<TOrder, TFulfillment>[];
}
