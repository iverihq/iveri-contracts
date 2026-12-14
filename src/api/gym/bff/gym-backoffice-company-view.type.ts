import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { GymBackofficeCompanyPart } from './gym-backoffice-company-part.type.js';

/**
 * One company's page in Gym's backoffice, in one answer from `gym-backoffice-bff`.
 *
 * `activity` is the screen: without `gym-api`'s figures and records there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name and billing's licence are drawn or marked on their own.
 */
export interface GymBackofficeCompanyView extends GymBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
