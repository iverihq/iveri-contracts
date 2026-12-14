import type { MobilityWorker } from '../../mobility/mobility-worker.type.js';
import type { DeliveryCourierActivityList } from '../delivery-admin.type.js';

import type { DeliveryTenantAdminViewPart } from './delivery-tenant-admin-view-part.type.js';

/**
 * The delivery company panel's couriers page in one answer from `delivery-tenant-admin-bff`: every worker Mobility
 * lists for the company (it pages them, a hundred at a time) beside each courier's jobs today from `delivery-api`.
 *
 * The workers are the screen and fail it whole; the day's activity is a part.
 */
export interface DeliveryTenantAdminCouriersView {
    /**
     * Every worker the company has enrolled, both services, up to a thousand. A driver who also carries parcels is one
     * worker with two services, which is why the others are here too: enrolling one adds delivery to them.
     */
    workers: MobilityWorker[];
    /** Each courier's jobs since `since` (the start of the company's day). */
    activity: DeliveryTenantAdminViewPart<DeliveryCourierActivityList>;
}
