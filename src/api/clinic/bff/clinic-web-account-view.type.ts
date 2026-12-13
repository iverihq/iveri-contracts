import type { Nullable } from '../../../type/nil.type.js';
import type { ClinicClient } from '../clinic-client.type.js';
import type { MyClinicAppointment } from '../clinic-my-appointment.type.js';

/**
 * The account page's visits on the clinic's website, in one answer (`GET /views/account` on `clinic-web-bff`).
 *
 * The page read the client's details and then, only once they existed, their visits: two calls one after the other.
 * Both parts come from `clinic-api` with the client's own token and the page cannot be drawn without either, so a
 * failure of either fails the view, and a refusal (`licence-inactive` among them) comes back as `clinic-api` gave it.
 */
export interface ClinicWebAccountView {
    /** `null` until somebody has given the clinic their details, which is a normal state and not an error. */
    client: Nullable<ClinicClient>;
    /** Newest first, as `clinic-api` lists them; empty, and never asked for, while `client` is `null`. */
    appointments: MyClinicAppointment[];
}
