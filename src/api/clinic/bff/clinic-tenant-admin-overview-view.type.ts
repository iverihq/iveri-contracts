import type { ClinicAppointment } from '../clinic-appointment.type.js';
import type { ClinicLead } from '../clinic-lead.type.js';
import type { ClinicDailyTakings } from '../clinic-payment.type.js';

import type { ClinicTenantAdminViewPart } from './clinic-tenant-admin-view-part.type.js';

/**
 * The clinic panel's overview for one branch (clinic-tenant-admin-web), in one answer from `clinic-tenant-admin-bff`,
 * where it used to be ten reads: the branch, the visits, the callback requests, the reviews and a request per day of
 * takings.
 *
 * Today's visits are the screen and fail it whole. The requests, the reviews waiting and the takings are parts, so a
 * specialist (who may not read money) or a slow ledger still sees who is coming.
 */
export interface ClinicTenantAdminOverviewView {
    /** The branch's own calendar day (`YYYY-MM-DD`), read in the branch's zone, which holds wherever the browser is. */
    today: string;
    /** Today's visits at the branch in every status, earliest first. */
    visits: ClinicAppointment[];
    /** Callback requests and questions nobody has handled yet (`new`), as `clinic-api` lists them. */
    newLeads: ClinicTenantAdminViewPart<ClinicLead[]>;
    /** How many reviews wait to be published or hidden. */
    pendingReviewCount: ClinicTenantAdminViewPart<number>;
    /** The branch's takings for `takingsDays` days ending today, oldest first, one report per day. */
    takings: ClinicTenantAdminViewPart<ClinicDailyTakings[]>;
    /** How many days `takings` covers. */
    takingsDays: number;
}
