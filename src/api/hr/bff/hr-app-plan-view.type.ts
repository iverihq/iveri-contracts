import type { UUID } from '../../../type/uuid.type.js';
import type { HrLeavePlan } from '../hr-planning.type.js';
import type { HrLeaveType } from '../hr-time-off.type.js';

/**
 * The HR phone app's form for planning days in one year (this one or next), or moving a plan, in one answer from
 * `hr-app-bff`.
 *
 * Every field is the form, so any of them failing fails the view. `employeeId` lets a saved plan's clashes say which
 * days are the person's own. `leaveTypes` are the company's, active and not, as `hr-api` answers them.
 */
export interface HrAppPlanView {
    year: number;
    employeeId: UUID;
    leaveTypes: HrLeaveType[];
    plans: HrLeavePlan[];
}
