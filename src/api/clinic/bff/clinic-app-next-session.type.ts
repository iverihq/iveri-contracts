import type { UUID } from '../../../type/uuid.type.js';
import type { MyClinicBookingStatus } from '../clinic-my-appointment.type.js';

import type { ClinicAppViewPart } from './clinic-app-view-part.type.js';

/** When a treatment the client has finished may be booked again, as `clinic-api` decides it for them. */
export interface ClinicAppNextSession {
    treatmentId: UUID;
    bookingStatus: ClinicAppViewPart<MyClinicBookingStatus>;
}
