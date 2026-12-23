/**
 * What can be wrong for long enough that somebody has to know.
 *
 * Each is a state with a beginning and an end, never a single failed request: a receiver that misses one try and takes
 * the next is not a problem.
 */
export enum ConduitProblemKind {
    /** A destination holds its deliveries by itself, because its receiver is down. */
    DESTINATION_HELD = 'destination-held',

    /** Deliveries to a destination ran out of attempts, and none has got through to it since. */
    DELIVERIES_FAILED = 'deliveries-failed',

    /** Sends through a connection ran out of attempts, and none has got through since. */
    DISPATCHES_FAILED = 'dispatches-failed',

    /** An endpoint with an alarm has had no webhook for longer than its hours. */
    ENDPOINT_SILENT = 'endpoint-silent',
}
