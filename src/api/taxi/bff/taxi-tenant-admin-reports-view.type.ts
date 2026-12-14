import type { TaxiDailyReport, TaxiDriverReport } from '../taxi-admin.type.js';

import type { TaxiTenantAdminViewPart } from './taxi-tenant-admin-view-part.type.js';

/**
 * The taxi company panel's reports page in one answer from `taxi-tenant-admin-bff`: the daily report (the screen, which
 * fails it whole) and each driver's period beside it (a part), over the same days and zone.
 */
export interface TaxiTenantAdminReportsView {
    daily: TaxiDailyReport;
    drivers: TaxiTenantAdminViewPart<TaxiDriverReport>;
}
