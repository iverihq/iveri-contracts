import type { Paginated } from '../../../type/paginated.type.js';

import type { DeliveryBackofficeCompanyRow } from './delivery-backoffice-company-row.type.js';

/**
 * A page of Delivery's backoffice company list in one answer from `delivery-backoffice-bff`: `delivery-api`'s page,
 * each company named by identity, the whole page's Delivery licences from one billing request and every company's
 * couriers from one Mobility request. Paged as `delivery-api` pages it.
 */
export type DeliveryBackofficeCompaniesView = Paginated<DeliveryBackofficeCompanyRow>;
