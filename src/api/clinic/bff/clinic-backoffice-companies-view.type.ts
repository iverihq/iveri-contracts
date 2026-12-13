import type { Paginated } from '../../../type/paginated.type.js';

import type { ClinicBackofficeCompanyRow } from './clinic-backoffice-company-row.type.js';

/**
 * A page of Clinic's backoffice company list in one answer from `clinic-backoffice-bff`: `clinic-api`'s page,
 * each company named by identity, and the whole page's Clinic licences from one billing request. Paged as
 * `clinic-api` pages it.
 */
export type ClinicBackofficeCompaniesView = Paginated<ClinicBackofficeCompanyRow>;
