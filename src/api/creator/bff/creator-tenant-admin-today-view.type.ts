import type { Nullable } from '../../../type/nil.type.js';
import type { CreatorChannel } from '../creator-channel.type.js';
import type { CreatorMessages, CreatorSummary } from '../creator-money.type.js';

/** `GET /api/v1/screens/today` of `creator-tenant-admin-bff`: the panel's first page in one answer. */
export interface CreatorTenantAdminTodayView {
    /** Null for a company that has not made its channel yet: the page then begins with making one. */
    channel: Nullable<CreatorChannel>;
    waiting: Nullable<CreatorMessages>;
    /** Null for a moderator, who sees no money. */
    summary: Nullable<CreatorSummary>;
}
