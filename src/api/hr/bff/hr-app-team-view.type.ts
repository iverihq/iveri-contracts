import type { HrAttendanceCorrectionsPage, HrAttendanceToday } from '../hr-attendance.type.js';
import type { HrTeamMember } from '../hr-me.type.js';
import type { HrTeamRequestsPage } from '../hr-planning.type.js';
import type { HrProbationDue } from '../hr-probation.type.js';
import type { HrMyStandIns } from '../hr-stand-in.type.js';
import type { HrMyTeam } from '../hr-team.type.js';

import type { HrViewPart } from './hr-view-part.type.js';

/**
 * Everything the HR phone app's team screen (a manager's or a lead's approvals) draws, in one answer from
 * `hr-app-bff`.
 *
 * `requests`, `team` and `teams` are the screen and fail it whole. The hours, corrections, probation and stand-in
 * cards are parts, each drawn or marked on its own. `hr-api` answers the team lists empty for somebody who decides
 * nothing, so the screen still works out who has reports and who leads from `team` and `teams`.
 */
export interface HrAppTeamView {
    requests: HrTeamRequestsPage;
    team: HrTeamMember[];
    teams: HrMyTeam[];
    attendanceToday: HrViewPart<HrAttendanceToday>;
    corrections: HrViewPart<HrAttendanceCorrectionsPage>;
    probation: HrViewPart<HrProbationDue[]>;
    standIns: HrViewPart<HrMyStandIns>;
}
