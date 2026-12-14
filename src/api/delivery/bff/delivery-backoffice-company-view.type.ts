import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { DeliveryBackofficeCompanyPart } from './delivery-backoffice-company-part.type.js';

/**
 * One company's page in Delivery's backoffice, in one answer from `delivery-backoffice-bff`.
 *
 * `activity` is the screen: without `delivery-api`'s figures and jobs there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name, billing's licence and Mobility's couriers are drawn or
 * marked on their own.
 */
export interface DeliveryBackofficeCompanyView extends DeliveryBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
