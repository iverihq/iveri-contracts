/**
 * Who asked for an online payment to be given back.
 *
 * - `desk`: somebody at the clinic, with the Refund button.
 * - `client-cancellation`: the clinic's own rule, when a client cancelled early enough. Nobody at the desk asked.
 */
export enum ClinicOnlineRefundOrigin {
    DESK = 'desk',
    CLIENT_CANCELLATION = 'client-cancellation',
}
