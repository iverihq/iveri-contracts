import type { Paginated } from '../../../type/paginated.type.js';

import type { TaxiBackofficeCompanyRow } from './taxi-backoffice-company-row.type.js';

/**
 * A page of Taxi's backoffice company list in one answer from `taxi-backoffice-bff`: every company with a ride
 * (`taxi-api`) or a taxi driver (Mobility, one request), most recently active first, paged by the BFF; each company on
 * the page named by identity and the whole page's Taxi licences from one billing request. With Mobility down, the
 * companies that only have drivers are missing and every row's drivers are marked.
 */
export type TaxiBackofficeCompaniesView = Paginated<TaxiBackofficeCompanyRow>;
