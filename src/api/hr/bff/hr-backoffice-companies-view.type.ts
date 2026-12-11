import type { Paginated } from '../../../type/paginated.type.js';

import type { HrBackofficeCompanyRow } from './hr-backoffice-company-row.type.js';

/**
 * A page of HR's backoffice company list in one answer from `hr-backoffice-bff`: `hr-api`'s page, each company named by
 * identity, and the whole page's HR licences from one billing request. Paged as `hr-api` pages it.
 */
export type HrBackofficeCompaniesView = Paginated<HrBackofficeCompanyRow>;
