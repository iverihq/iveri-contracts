import type { Nullable } from '../../../type/nil.type.js';
import type { PlatformTenant, ProductLicence } from '../../platform/platform.type.js';

import type { FinanceCrmBackofficeViewGap } from './finance-crm-backoffice-view-gap.enum.js';

/** Who an accounting firm is and the licence it holds. Each is drawn or marked on its own, so neither blanks a screen. */
export interface FinanceCrmBackofficeCompanyPart {
    /** Identity's company: name, slug and status. Read only while `companyGap` is null. */
    company: Nullable<PlatformTenant>;
    /** Why `company` is missing, or null when it was read. */
    companyGap: Nullable<FinanceCrmBackofficeViewGap>;
    /**
     * The accounting CRM's licence billing says decides (not cancelled, else the newest cancelled), or null when the
     * firm never held one. Read only while `licenceGap` is null.
     */
    licence: Nullable<ProductLicence>;
    /** Why the licence could not be read (billing down or refusing), or null when it was. */
    licenceGap: Nullable<FinanceCrmBackofficeViewGap>;
}
