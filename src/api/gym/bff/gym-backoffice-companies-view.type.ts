import type { Paginated } from '../../../type/paginated.type.js';

import type { GymBackofficeCompanyRow } from './gym-backoffice-company-row.type.js';

/**
 * A page of Gym's backoffice company list in one answer from `gym-backoffice-bff`: `gym-api`'s page,
 * each company named by identity, and the whole page's Gym licences from one billing request. Paged as
 * `gym-api` pages it.
 */
export type GymBackofficeCompaniesView = Paginated<GymBackofficeCompanyRow>;
