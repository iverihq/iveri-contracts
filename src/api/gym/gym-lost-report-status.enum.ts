/** What became of something a member says they lost. */
export enum GymLostReportStatus {
    /** The gym is looking. */
    OPEN = 'open',
    /** The gym has it and keeps it for the member. */
    FOUND = 'found',
    /** Handed over. */
    RETURNED = 'returned',
    NOT_FOUND = 'not-found',
    /** The member took the report back. */
    WITHDRAWN = 'withdrawn',
}
