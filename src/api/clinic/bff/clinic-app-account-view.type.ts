import type { Nullable } from '../../../type/nil.type.js';
import type { ClinicClient } from '../clinic-client.type.js';
import type { MyClinicAppointment } from '../clinic-my-appointment.type.js';
import type { MyClinicPayment, MyClinicWallet } from '../clinic-payment.type.js';

import type { ClinicAppNextSession } from './clinic-app-next-session.type.js';
import type { ClinicAppViewPart } from './clinic-app-view-part.type.js';

/**
 * The account tab as it opens, in one answer from `clinic-app-bff`, for the signed-in client.
 *
 * - **`client` is `null` until somebody has given the clinic their details** (`clinic-api`'s 404), which is a normal
 *   state: the visits are then empty and every part is empty data, because there is nothing to read.
 * - **The client's details and visits are the screen**: any other refusal of either (a 401, a lapsed clinic's 403
 *   `licence-inactive`) is the whole answer, with `clinic-api`'s own status.
 * - **`nextSessions` holds one entry per treatment among the completed visits**, so a long history costs the phone one
 *   request instead of one per treatment.
 */
export interface ClinicAppAccountView {
    client: Nullable<ClinicClient>;
    appointments: MyClinicAppointment[];
    wallet: ClinicAppViewPart<MyClinicWallet>;
    payments: ClinicAppViewPart<MyClinicPayment[]>;
    nextSessions: ClinicAppNextSession[];
}
