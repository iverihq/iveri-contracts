import type { Nullable } from '../../../type/nil.type.js';
import type { BackofficeTenantDetail } from '../../platform/backoffice.type.js';
import type { PlatformTenant, ProductLicence } from '../../platform/platform.type.js';

import type { HrViewGap } from './hr-view-gap.enum.js';
import type { HrViewPart } from './hr-view-part.type.js';

/**
 * One company's page in HR's backoffice, in one answer from `hr-backoffice-bff`.
 *
 * `activity` is the screen: without `hr-api`'s figures and records there is nothing to show, so its failure (an outage
 * or a refusal) is the whole answer's. Identity's name and billing's licence are drawn or marked on their own.
 */
export interface HrBackofficeCompanyView {
    activity: BackofficeTenantDetail;
    /** Identity's company: name, slug and status. A gap when identity could not be asked for it. */
    company: HrViewPart<PlatformTenant>;
    /** The HR licence that decides, or null when the company never held one. Read only while `licenceGap` is null. */
    licence: Nullable<ProductLicence>;
    /** Why the licence could not be read (billing down or refusing), or null when it was. */
    licenceGap: Nullable<HrViewGap>;
}
