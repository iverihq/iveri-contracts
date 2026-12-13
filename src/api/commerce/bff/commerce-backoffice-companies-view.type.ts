import type { Paginated } from '../../../type/paginated.type.js';

import type { CommerceBackofficeCompanyRow } from './commerce-backoffice-company-row.type.js';

/**
 * A page of Commerce's backoffice company list in one answer from `commerce-backoffice-bff`: `commerce-api`'s page,
 * each company named by identity, and the whole page's Commerce licences from one billing request. Paged as
 * `commerce-api` pages it.
 */
export type CommerceBackofficeCompaniesView = Paginated<CommerceBackofficeCompanyRow>;
