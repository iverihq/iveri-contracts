import type { Nullable } from '../../../type/nil.type.js';
import type { PlatformTenant, ProductLicence } from '../../platform/platform.type.js';

import type { QueueBackofficeViewGap } from './queue-backoffice-view-gap.enum.js';

/** Who a company is and the licence it holds. Each is drawn or marked on its own, so neither blanks a screen. */
export interface QueueBackofficeCompanyPart {
    /** Identity's company: name, slug and status. Read only while `companyGap` is null. */
    company: Nullable<PlatformTenant>;
    /** Why `company` is missing, or null when it was read. */
    companyGap: Nullable<QueueBackofficeViewGap>;
    /**
     * The queue's licence billing says decides (not cancelled, else the newest cancelled), or null when the company
     * never held one. Read only while `licenceGap` is null.
     */
    licence: Nullable<ProductLicence>;
    /** Why the licence could not be read, or null when it was. */
    licenceGap: Nullable<QueueBackofficeViewGap>;
}
