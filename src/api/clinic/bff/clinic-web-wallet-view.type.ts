import type { MyClinicPayment, MyClinicWallet } from '../clinic-payment.type.js';

/**
 * The account page's wallet tab on the clinic's website, in one answer (`GET /views/wallet` on `clinic-web-bff`): the
 * bonus and courses a client holds and the payments they made, which the page read as two calls. Both come from
 * `clinic-api` with the client's own token; a failure of either fails the view.
 */
export interface ClinicWebWalletView {
    wallet: MyClinicWallet;
    payments: MyClinicPayment[];
}
