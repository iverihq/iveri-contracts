import type { Nullable } from '../../../type/nil.type.js';
import type { Paginated } from '../../../type/paginated.type.js';

import type { ChatBackofficeAppRow } from './chat-backoffice-app-row.type.js';
import type { ChatBackofficeOfferedPlan } from './chat-backoffice-offered-plan.type.js';
import type { ChatBackofficeViewGap } from './chat-backoffice-view-gap.enum.js';

/**
 * `GET /screens/plans?offset=` on chat-backoffice-bff: Baasi's plans on sale and a page of the apps billing knows for
 * Baasi (put on a plan, or using Baasi this month), each with this month's usage and its name.
 *
 * **Billing is the part the screen cannot be drawn without**: it holds both the plans and which apps exist for it, so
 * billing unreachable is the whole answer's 503. The names are chat-api's and optional: when they cannot be read,
 * `namesGap` says why and every row's `name` is null.
 */
export interface ChatBackofficePlansView {
    /** Cheapest first; only Baasi's, only those on sale. */
    offeredPlans: ChatBackofficeOfferedPlan[];
    apps: Paginated<ChatBackofficeAppRow>;
    namesGap: Nullable<ChatBackofficeViewGap>;
}
