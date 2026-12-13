import type { CommerceTenantAdminRunningLowItem } from './commerce-tenant-admin-running-low-item.interface.js';

/** What is running low: the whole count, and the lowest few. */
export interface CommerceTenantAdminRunningLow {
    total: number;
    items: CommerceTenantAdminRunningLowItem[];
}
