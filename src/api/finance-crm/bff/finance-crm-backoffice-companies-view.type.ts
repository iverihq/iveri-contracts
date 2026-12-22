import type { Paginated } from '../../../type/paginated.type.js';

import type { FinanceCrmBackofficeCompanyRow } from './finance-crm-backoffice-company-row.type.js';

/**
 * `GET /api/companies` of `finance-crm-backoffice-bff`: a page of accounting firms, each with its name from identity and
 * its licence from billing. Paged as `finance-crm-api` pages it.
 */
export type FinanceCrmBackofficeCompaniesView = Paginated<FinanceCrmBackofficeCompanyRow>;
