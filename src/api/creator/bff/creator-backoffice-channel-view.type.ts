import type { Nullable } from '../../../type/nil.type.js';
import type { PlatformTenant, ProductLicence } from '../../platform/index.js';
import type { CreatorBackofficeChannelDetail } from '../creator-backoffice.type.js';

import type { CreatorBackofficeViewGap } from './creator-backoffice-view-gap.enum.js';

/** `GET /api/v1/screens/channels/:channelId` of `creator-backoffice-bff`, and the answer of every decision on a channel. */
export interface CreatorBackofficeChannelView extends CreatorBackofficeChannelDetail {
    company: Nullable<PlatformTenant>;
    companyGap: Nullable<CreatorBackofficeViewGap>;
    /** Null with no gap: the company never held a licence for this product. */
    licence: Nullable<ProductLicence>;
    licenceGap: Nullable<CreatorBackofficeViewGap>;
}
