import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { CommerceBackofficeCompanyPart } from './commerce-backoffice-company-part.type.js';

/**
 * One company's page in Commerce's backoffice, in one answer from `commerce-backoffice-bff`.
 *
 * `activity` is the screen: without `commerce-api`'s figures and records there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name and billing's licence are drawn or marked on their own.
 */
export interface CommerceBackofficeCompanyView extends CommerceBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
