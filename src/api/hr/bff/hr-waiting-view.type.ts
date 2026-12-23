import type { Nullable } from '../../../type/nil.type.js';
import type { HrAttendanceCorrectionsPage } from '../hr-attendance.type.js';
import type { HrMyDocumentRequest } from '../hr-document-request.type.js';
import type { HrMyPolicy } from '../hr-document.type.js';
import type { HrEquipmentAssignment } from '../hr-equipment.type.js';
import type { HrExpenseClaimsPage } from '../hr-expense.type.js';
import type { HrMyInterview } from '../hr-interview.type.js';
import type { HrCourseAssignment } from '../hr-learning.type.js';
import type { HrChecklistTask } from '../hr-onboarding.type.js';
import type { HrReview } from '../hr-performance.type.js';
import type { HrProbationDue } from '../hr-probation.type.js';
import type { HrMySurvey } from '../hr-survey.type.js';
import type { HrTripsPage } from '../hr-trip.type.js';

/** How many of the team's submitted expense claims a waiting card reads: enough to count, never a full page. */
export const HR_WAITING_TEAM_CLAIMS = 50;

/**
 * The lists a person's "waiting for you" card counts, each exactly as `hr-api` answers it at `/me/...`.
 *
 * Shared by the website's and the app's home: the client counts (what is open, unanswered or undecided), so the count
 * can never disagree with the screen it opens. The four team lists are null for somebody who manages nobody, because
 * `hr-api` is not asked for them.
 */
export interface HrWaitingView {
    tasks: HrChecklistTask[];
    policies: HrMyPolicy[];
    reviews: HrReview[];
    reviewsToWrite: HrReview[];
    surveys: HrMySurvey[];
    learning: HrCourseAssignment[];
    equipment: HrEquipmentAssignment[];
    /** Papers HR asked the reader for (`/me/document-requests`): the card counts those still with the reader. */
    documentRequests: HrMyDocumentRequest[];
    /** Interviews the reader helps with (`/me/interviews`): the card counts those that began and have no opinion yet. */
    interviews: HrMyInterview[];
    /** Shift corrections waiting on the reader (`/me/team-attendance/corrections`). */
    teamCorrections: Nullable<HrAttendanceCorrectionsPage>;
    /** Submitted claims of the people whose time off the reader decides (`/me/team/expenses?status=submitted`). */
    teamClaims: Nullable<HrExpenseClaimsPage>;
    /** Trips of the same people nobody has decided (`/me/team/trips?status=pending`). */
    teamTrips: Nullable<HrTripsPage>;
    /** Probation endings among the reader's reports (`/me/team/probation`). */
    teamProbation: Nullable<HrProbationDue[]>;
}
