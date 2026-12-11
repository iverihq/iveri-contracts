import type { Nullable } from '../../../type/nil.type.js';
import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';
import type { PlatformTenant, ProductLicence } from '../../platform/platform.type.js';

import type { HrViewGap } from './hr-view-gap.enum.js';
import type { HrViewPart } from './hr-view-part.type.js';

/**
 * One company on HR's backoffice list, from `hr-backoffice-bff`: what it does in HR (`hr-api`), who it is (identity)
 * and its HR licence (billing), side by side.
 *
 * `hr-api`'s figures are the row; identity's name and billing's licence are drawn or marked on their own, so neither
 * service being down blanks the list.
 */
export interface HrBackofficeCompanyRow extends BackofficeTenantSummary {
    /** Identity's company: name, slug and status. A gap when identity could not be asked for it. */
    company: HrViewPart<PlatformTenant>;
    /**
     * The HR licence billing says decides (not cancelled, else the newest cancelled), or null when the company never
     * held one. Read only while `licenceGap` is null.
     */
    licence: Nullable<ProductLicence>;
    /** Why the licence could not be read (billing down or refusing), or null when it was. */
    licenceGap: Nullable<HrViewGap>;
}
