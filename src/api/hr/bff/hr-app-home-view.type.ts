import type { HrAnnouncement } from '../hr-announcement.type.js';
import type { HrMyAttendance } from '../hr-attendance.type.js';
import type { HrCelebrations } from '../hr-celebration.type.js';
import type { HrCareersOpening } from '../hr-hiring.type.js';
import type { HrMyHome } from '../hr-me.type.js';
import type { HrMyStandIns } from '../hr-stand-in.type.js';
import type { HrMyWorkDays } from '../hr-work-day.type.js';

import type { HrUnreadCount } from './hr-unread-count.type.js';
import type { HrViewPart } from './hr-view-part.type.js';
import type { HrWaitingView } from './hr-waiting-view.type.js';

/**
 * Everything the HR phone app's home tab draws, in one answer from `hr-app-bff`.
 *
 * `home` is the screen: without it there is nobody to greet, so its failure (a refusal such as a paused licence, or an
 * outage) is the whole answer's. Every other card is a {@link HrViewPart} and is drawn or marked on its own, so the
 * inbox or Baasi being down never blanks home.
 */
export interface HrAppHomeView {
    home: HrMyHome;
    /** Today's clock state, for the clock card. */
    attendance: HrViewPart<HrMyAttendance>;
    /** Today, on the company's calendar, as `/me/work-days?from=&to=` answers it for that one day. */
    today: HrViewPart<HrMyWorkDays>;
    standIns: HrViewPart<HrMyStandIns>;
    celebrations: HrViewPart<HrCelebrations>;
    referralOpenings: HrViewPart<HrCareersOpening[]>;
    announcements: HrViewPart<HrAnnouncement[]>;
    waiting: HrViewPart<HrWaitingView>;
    /** HR's unread lines in the person's inbox (`hr.` only); `not-allowed` without `notification:read`. */
    notifications: HrViewPart<HrUnreadCount>;
    /** Unread messages across HR's conversations in Baasi. */
    messages: HrViewPart<HrUnreadCount>;
}
