/** Whether a facility can be booked on a day at all. */
export enum GymFacilityDayState {
    OPEN = 'open',
    /** It has no hours on that day of the week. */
    NO_HOURS = 'no-hours',
    /** The branch is closed that day. */
    BRANCH_CLOSED = 'branch-closed',
    /** The gym has paused it. */
    PAUSED = 'paused',
    /** The gym has taken it out of use. Only the desk meets this. */
    OUT_OF_USE = 'out-of-use',
}
