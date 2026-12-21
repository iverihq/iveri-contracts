/**
 * Where a client's request for an earlier time stands.
 *
 * `clinic-api` stores `waiting`, `closed` and `withdrawn`. It reads the other two from the facts: `booked` once the
 * client holds a visit of that treatment at that branch booked after they asked (online or at the desk), and `expired`
 * once the last day they asked for has passed in the branch's zone.
 */
export enum ClinicWaitlistStatus {
    WAITING = 'waiting',
    BOOKED = 'booked',
    EXPIRED = 'expired',
    /** Reception closed it, having called the client or found it no longer needed. */
    CLOSED = 'closed',
    /** The client took it back. */
    WITHDRAWN = 'withdrawn',
}
