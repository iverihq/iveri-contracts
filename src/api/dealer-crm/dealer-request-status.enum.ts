/** Where an import request stands. */
export enum DealerRequestStatus {
    /** Looking for a car. */
    OPEN = 'open',
    /** A lot was won and became a car. */
    WON = 'won',
    /** The client withdrew. */
    CLOSED = 'closed',
}
