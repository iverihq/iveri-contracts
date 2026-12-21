import type { MobilityWorker } from '../../mobility/mobility-worker.type.js';
import type { DeliveryBoard, DeliveryDailyReport } from '../delivery-admin.type.js';

import type { DeliveryTenantAdminViewPart } from './delivery-tenant-admin-view-part.type.js';

/**
 * The delivery company panel's overview (delivery-tenant-admin-web) in one answer from `delivery-tenant-admin-bff`,
 * where it used to be the board, every page of Mobility's workers and the last days' report: two services' worth of
 * reads at three cadences.
 *
 * The board is the screen and fails it whole. The couriers (Mobility), the recent days and the count of problems waiting are parts, so a Mobility
 * outage or somebody without the couriers grant still sees the parcels.
 */
export interface DeliveryTenantAdminOverviewView {
    /** `delivery-api`'s board since the start of the company's day (`since`, which only the browser knows). */
    board: DeliveryBoard;
    /** Every worker the company has enrolled in Mobility, both services, as the couriers page lists them. */
    workers: DeliveryTenantAdminViewPart<MobilityWorker[]>;
    /** The daily report over the days the page asked for, cut in the browser's zone. */
    recentDays: DeliveryTenantAdminViewPart<DeliveryDailyReport>;
    /** How many problems senders reported that nobody has dealt with yet. */
    openIssueCount: DeliveryTenantAdminViewPart<number>;
}
