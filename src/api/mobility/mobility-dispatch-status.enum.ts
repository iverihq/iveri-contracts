/** Closed lifecycle owned by Mobility; vertical products never write this field directly. */
export enum MobilityDispatchStatus {
    PENDING = 'pending',
    SEARCHING = 'searching',
    OFFERED = 'offered',
    ASSIGNED = 'assigned',
    /**
     * Whoever accepted gave it back, so this search is over and the product may start another for the same subject. Only
     * `POST /assignments/:assignmentId/hand-back` leads here; a plain release leaves the dispatch `assigned`.
     */
    HANDED_BACK = 'handed-back',
    EXPIRED = 'expired',
    CANCELLED = 'cancelled',
    FAILED = 'failed',
}
