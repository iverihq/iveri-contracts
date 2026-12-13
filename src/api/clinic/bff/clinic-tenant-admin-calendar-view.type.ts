import type { ClinicAppointment } from '../clinic-appointment.type.js';
import type { ClinicVisitBalance } from '../clinic-payment.type.js';

import type { ClinicTenantAdminViewPart } from './clinic-tenant-admin-view-part.type.js';

/**
 * Reception's calendar for one branch over a window (clinic-tenant-admin-web), in one answer from
 * `clinic-tenant-admin-bff`, where it used to be two reads: the visits and what each visit has been paid.
 *
 * The visits are the screen and fail it whole. The balances are a part: somebody who may not read payments (a
 * specialist) gets `not-allowed`, and the cards then say nothing about money rather than "not paid".
 */
export interface ClinicTenantAdminCalendarView {
    appointments: ClinicAppointment[];
    balances: ClinicTenantAdminViewPart<ClinicVisitBalance[]>;
}
