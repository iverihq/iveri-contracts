/**
 * What became of a captured request, over every destination it was meant for.
 *
 * Only the latest delivery to each destination counts, so a request sent again after it failed reads by how the second
 * one went. When destinations differ, the one somebody has to act on wins: failed, then waiting, then cancelled, then
 * delivered.
 */
export enum CaptureOutcome {
    /** Every destination took it. */
    DELIVERED = 'delivered',

    /** On its way, being tried again, or held by a paused destination. */
    WAITING = 'waiting',

    /** At least one destination never took it: its delivery is a dead letter. */
    FAILED = 'failed',

    /** Somebody stopped it before it was sent. */
    CANCELLED = 'cancelled',

    /**
     * Stored, and sent to nobody: no route took it, its signature was refused, or it repeats an earlier one. The
     * capture's own `signatureVerdict` and `repeatOfCaptureId` say which.
     */
    NOT_PASSED_ON = 'not-passed-on',
}
