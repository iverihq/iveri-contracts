import type { Nullable } from '../../../type/nil.type.js';
import type { PlatformTenant } from '../../platform/platform.type.js';

import type { SmsBackofficeViewGap } from './sms-backoffice-view-gap.enum.js';

/** Who a company is, from identity. Drawn or marked on its own, so it never blanks a screen. */
export interface SmsBackofficeCompanyPart {
    /** Identity's company: name, slug and status. Read only while `companyGap` is null. */
    company: Nullable<PlatformTenant>;
    /** Why `company` is missing, or null when it was read. */
    companyGap: Nullable<SmsBackofficeViewGap>;
}
