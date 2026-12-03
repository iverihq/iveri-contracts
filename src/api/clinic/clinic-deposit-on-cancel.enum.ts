/**
 * What became of a paid online deposit when the client cancelled the visit themselves.
 *
 * `null` on a visit nobody cancelled, one with no paid deposit, and one the clinic cancelled: reception gives a deposit
 * back by hand, so nothing was decided for them.
 *
 * - `kept`: the clinic keeps it, because it gives nothing back automatically or the visit was cancelled too late. The
 *   clinic can still give it back by hand, and the visit then reads `refunded`.
 * - `refund-pending`: asked of the bank, not yet confirmed. The clinic keeps asking on its own.
 * - `refunded`: the bank gave the money back.
 * - `refund-failed`: the bank refused; the client should contact the clinic.
 */
export enum ClinicDepositOnCancel {
    KEPT = 'kept',
    REFUND_PENDING = 'refund-pending',
    REFUNDED = 'refunded',
    REFUND_FAILED = 'refund-failed',
}
