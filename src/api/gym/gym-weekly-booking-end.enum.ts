/** Why a member is no longer booked into a class every week. */
export enum GymWeeklyBookingEnd {
    /** The member stopped it. */
    MEMBER = 'member',
    /** The gym stopped it for them. */
    GYM = 'gym',
    /** The class moved to another day or time, or became another class, so it is no longer what the member asked for. */
    CLASS_CHANGED = 'class-changed',
    /** The class is no longer on the weekly timetable. */
    CLASS_ENDED = 'class-ended',
    /** `GYM_WEEKLY_BOOKING_MAX_REFUSED_WEEKS` weeks in a row could not be booked. */
    NOT_BOOKED = 'not-booked',
}
