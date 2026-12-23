import type { Paginated } from '../../../type/paginated.type.js';
import type { QueueBackofficeCompany } from '../queue-backoffice.type.js';

import type { QueueBackofficeCompanyPart } from './queue-backoffice-company-part.type.js';

export interface QueueBackofficeCompanyRow extends QueueBackofficeCompany, QueueBackofficeCompanyPart {}

/**
 * `GET /api/v1/screens/companies?page=&limit=&search=` of `queue-backoffice-bff`. Paged as `queue-api` pages it. A
 * search needs identity, so while identity is down a search fails and the plain list does not.
 */
export type QueueBackofficeCompaniesView = Paginated<QueueBackofficeCompanyRow>;
