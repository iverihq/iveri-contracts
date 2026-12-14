import type { MobilityWorker } from '../../mobility/mobility-worker.type.js';
import type { TaxiDriverActivityList } from '../taxi-admin.type.js';

import type { TaxiTenantAdminViewPart } from './taxi-tenant-admin-view-part.type.js';

/**
 * The taxi company panel's drivers page in one answer from `taxi-tenant-admin-bff`: every worker Mobility lists for the
 * company (it pages them, a hundred at a time) beside each driver's rides today from `taxi-api`.
 *
 * The workers are the screen and fail it whole; the day's activity is a part.
 */
export interface TaxiTenantAdminDriversView {
    /**
     * Every worker the company has enrolled, both services, up to a thousand. A courier who also drives taxi is one
     * worker with two services, which is why the others are here too: enrolling one adds taxi to them.
     */
    workers: MobilityWorker[];
    /** Each driver's rides since `since` (the start of the company's day). */
    activity: TaxiTenantAdminViewPart<TaxiDriverActivityList>;
}
