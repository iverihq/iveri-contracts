import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { RestaurantBackofficeCompanyPart } from './restaurant-backoffice-company-part.type.js';

/**
 * One company's page in Restaurant's backoffice, in one answer from `restaurant-backoffice-bff`.
 *
 * `activity` is the screen: without `restaurant-api`'s figures and records there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name and billing's licence are drawn or marked on their own.
 */
export interface RestaurantBackofficeCompanyView extends RestaurantBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
