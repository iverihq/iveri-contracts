import type { UsagePlan } from '../../billing/usage.type.js';

/**
 * One of Baasi's plans on sale, as chat-backoffice-web's plans pages read it: billing's plan in the shape a company's
 * usage names it, with whether it is the plan an app gets when nobody chose one.
 */
export interface ChatBackofficeOfferedPlan extends UsagePlan {
    isDefault: boolean;
}
