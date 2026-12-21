import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { UniboxBackofficeCompanyPart } from './unibox-backoffice-company-part.type.js';

/**
 * One company's page in Unibox's backoffice, in one answer from `unibox-backoffice-bff`.
 *
 * `activity` is the screen: without `unibox-api`'s figures and records there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name and billing's licence are drawn or marked on their own.
 */
export interface UniboxBackofficeCompanyView extends UniboxBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
