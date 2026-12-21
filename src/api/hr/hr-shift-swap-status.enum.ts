/**
 * Where a swap stands. `open`, `answered` and `agreed` are live and hold their shifts, so a shift is in one live swap
 * at a time; the rest have ended.
 */
export enum HrShiftSwapStatus {
    /** Offered to a colleague or the team, and nobody has answered. */
    OPEN = 'open',
    /** A colleague would take it for a shift of theirs, and waits for the person who offered to say yes. */
    ANSWERED = 'answered',
    /** Both sides agree, and it waits for whoever plans the rota. Nobody's shift has moved yet. */
    AGREED = 'agreed',
    /** The planner approved it and the shifts changed hands. */
    APPROVED = 'approved',
    /** The planner said no, with a reason; everybody keeps their own shift. */
    DECLINED = 'declined',
    /** The colleague it was offered to by name said no. */
    REFUSED = 'refused',
    /** The person who offered it took it back. */
    WITHDRAWN = 'withdrawn',
    /** A shift in it was changed, taken off the rota or began before the swap was approved. */
    LAPSED = 'lapsed',
}
