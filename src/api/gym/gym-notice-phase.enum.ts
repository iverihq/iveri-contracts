/** Where a notice stands on the calendar of the branch it is about (the gym's own when it is for every branch). */
export enum GymNoticePhase {
    /** Its first day has not come, so members do not see it yet. */
    SCHEDULED = 'scheduled',
    /** Members and visitors read it now. */
    SHOWING = 'showing',
    /** Its last day has passed. */
    ENDED = 'ended',
}
