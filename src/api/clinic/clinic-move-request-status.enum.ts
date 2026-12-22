/** Where a clinic's question about moving a visit stands. `closed` is read from the facts and never stored. */
export enum ClinicMoveRequestStatus {
    /** The client has not answered, and still can. */
    WAITING = 'waiting',
    /** The client chose one of the times, and the visit moved to it. */
    ACCEPTED = 'accepted',
    /** None of the times suits the client. The visit stays where it was, and somebody calls. */
    DECLINED = 'declined',
    /** The clinic took the question back. */
    WITHDRAWN = 'withdrawn',
    /**
     * Nobody answered and it no longer matters: the visit was moved another way, cancelled, checked in or has begun, or
     * the last offered time has passed.
     */
    CLOSED = 'closed',
}
