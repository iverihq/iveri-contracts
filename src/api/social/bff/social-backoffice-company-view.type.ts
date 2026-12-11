import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';

import type { SocialBackofficeCompanyPart } from './social-backoffice-company-part.type.js';

/**
 * One company's page in Social's backoffice, in one answer from `social-backoffice-bff`.
 *
 * `activity` is the screen: without social-api's figures and records there is nothing to show, so its failure (an
 * outage or a refusal) is the whole answer's. Identity's name is drawn or marked on its own.
 */
export interface SocialBackofficeCompanyView extends SocialBackofficeCompanyPart {
    activity: BackofficeTenantDetail;
}
