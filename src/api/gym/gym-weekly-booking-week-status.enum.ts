/** What became of one week of a class a member is booked into every week. */
export enum GymWeeklyBookingWeekStatus {
    /** Booking for that week has not opened yet; `opensAt` says when it is booked. */
    UPCOMING = 'upcoming',
    /** The member holds a place. */
    BOOKED = 'booked',
    /** The class was full, so the member is on its waiting list. */
    WAITLISTED = 'waitlisted',
    /** It could not be booked; `refusal` says why. It is not tried again. */
    NOT_BOOKED = 'not-booked',
    /** The member asked to miss this one week. */
    SKIPPED = 'skipped',
    /** It was booked, and the member or the desk gave the place up. */
    GIVEN_UP = 'given-up',
    /** The gym called that class off. */
    CALLED_OFF = 'called-off',
}
