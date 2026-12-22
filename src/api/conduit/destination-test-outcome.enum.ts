/**
 * What a test request to a destination says about a real delivery.
 *
 * Worded as the gateway's own decision rather than as a status code: a 401 and a 503 are both "it did not work", and
 * one is given up on at once while the other is tried again.
 */
export enum DestinationTestOutcome {
    /** The receiver answered 2xx. A delivery would be done. */
    ACCEPTED = 'accepted',

    /** No answer, or one that is worth another try (5xx, 408, 425, 429). A delivery would be retried. */
    WOULD_RETRY = 'would-retry',

    /** An answer or an address nothing but a change will fix. A delivery would be dead-lettered on its first attempt. */
    WOULD_DEAD_LETTER = 'would-dead-letter',
}
