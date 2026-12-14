import type { DeliveryCourierReport, DeliveryDailyReport } from '../delivery-admin.type.js';

import type { DeliveryTenantAdminViewPart } from './delivery-tenant-admin-view-part.type.js';

/**
 * The delivery company panel's reports page in one answer from `delivery-tenant-admin-bff`: the daily report (the
 * screen, which fails it whole) and each courier's period beside it (a part), over the same days and zone.
 */
export interface DeliveryTenantAdminReportsView {
    daily: DeliveryDailyReport;
    couriers: DeliveryTenantAdminViewPart<DeliveryCourierReport>;
}
