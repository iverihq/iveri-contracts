/**
 * What cancelling a visit now would do with its online deposit, as the clinic decides it, so a client is told before
 * they confirm.
 *
 * - `none`: there is no paid deposit left to give back.
 * - `given-back`: it goes back to the client in full, because they cancel early enough.
 * - `kept-late`: the clinic gives deposits back, but not this close to the visit.
 * - `kept`: the clinic does not give deposits back when a visit is cancelled.
 */
export enum ClinicCancellationDeposit {
    NONE = 'none',
    GIVEN_BACK = 'given-back',
    KEPT_LATE = 'kept-late',
    KEPT = 'kept',
}
