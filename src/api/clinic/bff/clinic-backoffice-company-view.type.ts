import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { ClinicBackofficeCompanyPart } from './clinic-backoffice-company-part.type.js';

/**
 * One company's page in Clinic's backoffice, in one answer from `clinic-backoffice-bff`.
 *
 * `activity` is the screen: without `clinic-api`'s figures and records there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name and billing's licence are drawn or marked on their own.
 */
export interface ClinicBackofficeCompanyView extends ClinicBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
