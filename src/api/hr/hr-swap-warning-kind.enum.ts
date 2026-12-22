/** What a planner should see before approving a swap, about the person a shift would go to. */
export enum HrSwapWarningKind {
    /** Time off, waiting or agreed, touches that day. The planner may approve it knowingly (`acceptAway`). */
    AWAY = 'away',
    /** They already have a shift then, published or not. Approving is refused until the planner moves one of them. */
    OVERLAP = 'overlap',
    /** They said they cannot work then. The planner may approve it all the same, with nothing more to say. */
    OUTSIDE_AVAILABILITY = 'outside-availability',
}
