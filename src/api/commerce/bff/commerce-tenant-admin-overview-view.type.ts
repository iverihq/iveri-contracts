import type { IsoDateTime } from '../../../type/iso-date-time.type.js';
import type { OrderDispatchSummary } from '../order-dispatch-summary.type.js';

import type { CommerceTenantAdminOrderCounts } from './commerce-tenant-admin-order-counts.type.js';
import type { CommerceTenantAdminRunningLow } from './commerce-tenant-admin-running-low.type.js';
import type { CommerceTenantAdminViewPart } from './commerce-tenant-admin-view-part.type.js';

/**
 * The shop panel's overview (commerce-tenant-admin-web), in one answer from `commerce-tenant-admin-bff`, where it used to
 * be seven reads.
 *
 * The orders are the screen and fail it whole: `orderCounts`, `recentOrderTimes` and `latestOrders`. What is to
 * be sent, the product count and what is running low are parts, so a slow catalogue read still leaves the orders on screen.
 *
 * `TOrder` is `commerce-api`'s own order answer, passed on unchanged (the panel types it from `commerce-api`'s OpenAPI
 * document), as in `CommerceTenantAdminFulfillmentRow`.
 */
export interface CommerceTenantAdminOverviewView<TOrder = unknown> {
    orderCounts: CommerceTenantAdminOrderCounts;
    /** When each of the latest orders was placed (their `createdAt`), newest first, at most `recentOrderLimit`. */
    recentOrderTimes: IsoDateTime[];
    /** The most orders `recentOrderTimes` was read from, which the trend chart says it is drawn from. */
    recentOrderLimit: number;
    /** The newest few orders as `commerce-api` answers them, for the overview's table of recent orders. */
    latestOrders: TOrder[];
    toSend: CommerceTenantAdminViewPart<OrderDispatchSummary>;
    productCount: CommerceTenantAdminViewPart<number>;
    runningLow: CommerceTenantAdminViewPart<CommerceTenantAdminRunningLow>;
}
