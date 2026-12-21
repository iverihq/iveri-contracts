import type { Paginated } from '../../../type/paginated.type.js';

import type { UniboxBackofficeCompanyRow } from './unibox-backoffice-company-row.type.js';

/**
 * A page of Unibox's backoffice company list in one answer from `unibox-backoffice-bff`: `unibox-api`'s page,
 * each company named by identity, and the whole page's Unibox licences from one billing request. Paged as
 * `unibox-api` pages it.
 */
export type UniboxBackofficeCompaniesView = Paginated<UniboxBackofficeCompanyRow>;
