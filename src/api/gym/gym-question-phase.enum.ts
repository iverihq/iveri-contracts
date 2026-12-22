/** Where a question to the members stands, on the calendar of its branch (the gym's own when it is for every branch). */
export enum GymQuestionPhase {
    /** Its first day has not come, so members do not see it yet. */
    SCHEDULED = 'scheduled',
    OPEN = 'open',
    /** Its last day has passed, or the gym closed it. It cannot open again. */
    CLOSED = 'closed',
}
