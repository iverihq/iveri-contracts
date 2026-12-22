/**
 * Where one piece of work stands. **Late and waiting are not here**: both are worked out when read (`isLate`,
 * `isWaiting`), because a stored "late" is wrong the morning after a deadline moves.
 */
export enum FinanceCrmJobState {
    TO_DO = 'to-do',
    IN_PROGRESS = 'in-progress',
    /** Ready for the client's reviewer. */
    IN_REVIEW = 'in-review',
    /** Somebody says they filed it. Never "accepted": the product did not see it happen. */
    FILED = 'filed',
    /** A one-off job finished. A deadline's job is `filed` instead. */
    DONE = 'done',
    /** Somebody says nothing had to be filed for this period, with their reason. */
    NOT_NEEDED = 'not-needed',
}
