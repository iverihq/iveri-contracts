import type { IsoDateTime } from '../../../type/iso-date-time.type.js';

import type { CommerceTenantAdminOrderCounts } from './commerce-tenant-admin-order-counts.interface.js';
import type { CommerceTenantAdminRunningLow } from './commerce-tenant-admin-running-low.interface.js';
import type { CommerceTenantAdminViewPart } from './commerce-tenant-admin-view-part.interface.js';

/**
 * The shop panel's overview (commerce-tenant-admin-web), in one answer from `commerce-tenant-admin-bff`, where it used to
 * be seven reads.
 *
 * The orders are the screen and fail it whole: `orderCounts` and `recentOrderTimes`. The product count and what is
 * running low are parts, so a slow catalogue read still leaves the orders on screen.
 */
export interface CommerceTenantAdminOverviewView {
    orderCounts: CommerceTenantAdminOrderCounts;
    /** When each of the latest orders was placed (their `createdAt`), newest first, at most `recentOrderLimit`. */
    recentOrderTimes: IsoDateTime[];
    /** The most orders `recentOrderTimes` was read from, which the trend chart says it is drawn from. */
    recentOrderLimit: number;
    productCount: CommerceTenantAdminViewPart<number>;
    runningLow: CommerceTenantAdminViewPart<CommerceTenantAdminRunningLow>;
}
