import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { ConduitBackofficeCompanyPart } from './conduit-backoffice-company-part.type.js';

/**
 * One company's page in Conduit's backoffice, in one answer from `conduit-backoffice-bff`.
 *
 * `activity` is the screen: without `conduit-api`'s figures and records there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name and billing's licence are drawn or marked on their own.
 */
export interface ConduitBackofficeCompanyView extends ConduitBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
