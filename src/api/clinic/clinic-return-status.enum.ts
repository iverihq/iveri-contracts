/** Where an invitation to come back after a visit stands. `planned`, `due` and `booked` are read from the facts. */
export enum ClinicReturnStatus {
    /** The day is still ahead. */
    PLANNED = 'planned',
    /** The day has come, on the branch's calendar, and the client holds no later visit of this treatment. */
    DUE = 'due',
    /** The client holds, or has had, a later visit of the same treatment at any branch, so nothing is left to ask. */
    BOOKED = 'booked',
    /** The clinic decided this client need not be asked. */
    CLOSED = 'closed',
}
