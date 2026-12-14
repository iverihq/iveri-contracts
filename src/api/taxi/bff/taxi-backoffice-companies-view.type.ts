import type { Paginated } from '../../../type/paginated.type.js';

import type { TaxiBackofficeCompanyRow } from './taxi-backoffice-company-row.type.js';

/**
 * A page of Taxi's backoffice company list in one answer from `taxi-backoffice-bff`: `taxi-api`'s page, each company
 * named by identity, the whole page's Taxi licences from one billing request and every company's drivers from one
 * Mobility request. Paged as `taxi-api` pages it.
 */
export type TaxiBackofficeCompaniesView = Paginated<TaxiBackofficeCompanyRow>;
