import type { HrMyTimeOff } from '../hr-me.type.js';
import type { HrLeaveRequestsPage } from '../hr-time-off.type.js';

/**
 * The time-off screen's requests view: a year's balances and kinds beside the person's own requests, in one answer.
 *
 * Shared: the website's and the app's time-off screens draw the same two reads (`/me/time-off?year=` and
 * `/me/time-off/requests`). Both are `hr-api`'s and the screen means nothing without either, so neither is optional.
 */
export interface HrTimeOffView {
    timeOff: HrMyTimeOff;
    requests: HrLeaveRequestsPage;
}
