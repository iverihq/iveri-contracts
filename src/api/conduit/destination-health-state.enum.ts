/** How a destination has been answering, judged by its attempts in the window asked for. */
export enum DestinationHealthState {
    /** No attempt in the window. It says nothing about the receiver. */
    NO_ATTEMPTS = 'no-attempts',

    HEALTHY = 'healthy',

    /** More than {@link UNSTEADY_FAILURE_SHARE} of its attempts failed, and the latest ones did not all fail. */
    UNSTEADY = 'unsteady',

    /** Its latest attempts, at least {@link FAILING_AFTER_ATTEMPTS} of them, all failed. */
    FAILING = 'failing',
}

/** Failed attempts in a row, up to now, that make a destination `failing`. */
export const FAILING_AFTER_ATTEMPTS = 3;

/** The share of failed attempts above which a destination is `unsteady`. */
export const UNSTEADY_FAILURE_SHARE = 0.05;
