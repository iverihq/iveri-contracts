import type { HrOverview } from '../hr-employee.type.js';
import type { HrTimeOffSummary } from '../hr-time-off.type.js';

import type { HrViewPart } from './hr-view-part.type.js';

/**
 * The HR panel's overview (hr-tenant-admin-web), in one answer from `hr-tenant-admin-bff`.
 *
 * `overview` is the screen and fails it whole. `timeOffSummary` is the band saying how many requests wait: a part,
 * so somebody without `hr:time-off:read` (`not-allowed`) or a slow time-off read still sees the headcount.
 */
export interface HrTenantAdminOverviewView {
    overview: HrOverview;
    timeOffSummary: HrViewPart<HrTimeOffSummary>;
}
