/**
 * Where giving an online payment back through the bank stands.
 *
 * - `pending`: asked of the bank and not yet confirmed. Nothing is in the ledger yet, and the clinic asks again on its
 *   own until the bank answers.
 * - `succeeded`: the bank gave the money back, and the ledger holds a negative `online` line for it.
 * - `failed`: the bank refused or could not; nothing was given back and nothing recorded.
 */
export enum ClinicOnlineRefundStatus {
    PENDING = 'pending',
    SUCCEEDED = 'succeeded',
    FAILED = 'failed',
}
