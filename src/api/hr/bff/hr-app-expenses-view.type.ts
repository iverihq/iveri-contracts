import type { Nullable } from '../../../type/nil.type.js';
import type { HrExpenseClaimsPage } from '../hr-expense.type.js';

import type { HrViewPart } from './hr-view-part.type.js';

/**
 * Everything the HR phone app's expenses screen draws, in one answer from `hr-app-bff`.
 *
 * `isApprover` is `hr-api`'s (`/me/home`'s `isManager`) and fails the view: it decides which tabs the screen has.
 * `claims` are the person's own, newest first. `teamClaims` are the claims waiting on this person's decision, and
 * null for somebody who decides nobody's.
 */
export interface HrAppExpensesView {
    isApprover: boolean;
    claims: HrViewPart<HrExpenseClaimsPage>;
    teamClaims: Nullable<HrViewPart<HrExpenseClaimsPage>>;
}
