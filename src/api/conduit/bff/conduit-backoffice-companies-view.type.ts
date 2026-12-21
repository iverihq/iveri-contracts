import type { Paginated } from '../../../type/paginated.type.js';

import type { ConduitBackofficeCompanyRow } from './conduit-backoffice-company-row.type.js';

/**
 * A page of Conduit's backoffice company list in one answer from `conduit-backoffice-bff`: `conduit-api`'s page,
 * each company named by identity, and the whole page's Conduit licences from one billing request. Paged as
 * `conduit-api` pages it.
 */
export type ConduitBackofficeCompaniesView = Paginated<ConduitBackofficeCompanyRow>;
