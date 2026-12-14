import type { Paginated } from '../../../type/paginated.type.js';

import type { RestaurantBackofficeCompanyRow } from './restaurant-backoffice-company-row.type.js';

/**
 * A page of Restaurant's backoffice company list in one answer from `restaurant-backoffice-bff`: `restaurant-api`'s page,
 * each company named by identity, and the whole page's Restaurant licences from one billing request. Paged as
 * `restaurant-api` pages it.
 */
export type RestaurantBackofficeCompaniesView = Paginated<RestaurantBackofficeCompanyRow>;
