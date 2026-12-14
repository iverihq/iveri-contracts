import type { MobilityWorker } from '../../mobility/mobility-worker.type.js';
import type { TaxiBoard, TaxiDailyReport } from '../taxi-admin.type.js';

import type { TaxiTenantAdminViewPart } from './taxi-tenant-admin-view-part.type.js';

/**
 * The taxi company panel's overview (taxi-tenant-admin-web) in one answer from `taxi-tenant-admin-bff`, where it used to
 * be the board, every page of Mobility's workers, today's report and the reported problems: four services' worth of
 * reads at three cadences.
 *
 * The board is the screen and fails it whole. The drivers (Mobility), today's figures and the count of problems waiting
 * are parts, so a Mobility outage or a dispatcher without the drivers grant still sees the rides.
 */
export interface TaxiTenantAdminOverviewView {
    /** `taxi-api`'s board since the start of the company's day (`since`, which only the browser knows). */
    board: TaxiBoard;
    /** Every worker the company has enrolled in Mobility, both services, as the drivers page lists them. */
    workers: TaxiTenantAdminViewPart<MobilityWorker[]>;
    /** One day of the daily report, cut in the browser's zone. */
    today: TaxiTenantAdminViewPart<TaxiDailyReport>;
    /** How many problems passengers reported that nobody has dealt with yet. */
    openIssueCount: TaxiTenantAdminViewPart<number>;
}
