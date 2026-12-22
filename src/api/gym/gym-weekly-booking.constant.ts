/** How many weeks ahead a member sees, and can skip, in a class they are booked into every week. */
export const GYM_WEEKLY_BOOKING_WEEKS_AHEAD = 6;

/**
 * How many weeks in a row can be refused before the weekly booking stops by itself. A frozen membership and a closed day
 * do not count: both end on their own.
 */
export const GYM_WEEKLY_BOOKING_MAX_REFUSED_WEEKS = 4;

/** How many days a weekly booking that stopped by itself stays on the member's list, so they read why. */
export const GYM_WEEKLY_BOOKING_ENDED_SHOWN_DAYS = 14;
