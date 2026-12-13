import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { ClinicBackofficeCompanyPart } from './clinic-backoffice-company-part.type.js';

/**
 * One company on clinic-backoffice-web's list, from `clinic-backoffice-bff`: its figures from `clinic-api`,
 * identity's name for it and its Clinic licence from billing, side by side.
 */
export interface ClinicBackofficeCompanyRow extends BackofficeTenantSummary, ClinicBackofficeCompanyPart {}
