import type { Nullable } from '../../../type/nil.type.js';
import type { PlatformTenant } from '../../platform/platform.type.js';

import type { SocialBackofficeViewGap } from './social-backoffice-view-gap.enum.js';

/**
 * Who a company is, beside what it does in Social. Exactly one of the two is null: identity's company, or why it could
 * not be read.
 *
 * There is no licence here, on purpose: Social is Iveri's own network and is not sold under one.
 */
export interface SocialBackofficeCompanyPart {
    /** Identity's company: name, slug and status. */
    company: Nullable<PlatformTenant>;
    /** Why `company` is missing, or null when it was read. */
    companyGap: Nullable<SocialBackofficeViewGap>;
}
