import type { HrStandIn } from '../hr-stand-in.type.js';
import type { HrLeaveRequestsPage, HrTimeOffSummary } from '../hr-time-off.type.js';

import type { HrViewPart } from './hr-view-part.type.js';

/**
 * The HR panel's time-off requests page (hr-tenant-admin-web), in one answer from `hr-tenant-admin-bff`.
 *
 * `requests` (one page, filtered as the page asked) is the screen and fails it whole. The waiting count on the tab and
 * the stand-ins panel are parts, each drawn or left out on its own.
 */
export interface HrTenantAdminTimeOffView {
    requests: HrLeaveRequestsPage;
    summary: HrViewPart<HrTimeOffSummary>;
    standIns: HrViewPart<HrStandIn[]>;
}
