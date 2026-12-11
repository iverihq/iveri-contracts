import type { Nullable } from '../../../type/nil.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { UsagePlanAssignment, UsageSummary } from '../../billing/usage.type.js';

import type { ChatBackofficeOfferedPlan } from './chat-backoffice-offered-plan.type.js';
import type { ChatBackofficeViewGap } from './chat-backoffice-view-gap.enum.js';

/**
 * `GET /screens/plans/:appId` on chat-backoffice-bff: one app's month against its plan, which plan it is on and why,
 * and the plans it could be moved to. Billing's three parts are required; chat-api's name is optional, as on the list.
 */
export interface ChatBackofficeAppPlanView {
    appId: UUID;
    name: Nullable<string>;
    nameGap: Nullable<ChatBackofficeViewGap>;
    usage: UsageSummary;
    assignment: UsagePlanAssignment;
    /** Cheapest first; only Baasi's, only those on sale, the app's own included. */
    offeredPlans: ChatBackofficeOfferedPlan[];
}

/** `PUT /plans/:appId` on chat-backoffice-bff; the BFF names the product, which is always Baasi. Answers the assignment. */
export interface ChatBackofficeMovePlanRequest {
    planCode: string;
}
