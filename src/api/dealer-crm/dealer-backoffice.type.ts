import type { BackofficeTenantSummary } from '../platform/backoffice.type.js';

/**
 * `GET /backoffice/tenants/:tenantId`: one dealer as Iveri's staff read it. **Counts and switches only**: never a client,
 * a car, a price or a cost, so it has no list of recent records as other products' backoffices do.
 */
export interface DealerBackofficeCompany extends BackofficeTenantSummary {
    /** Whether its public site is open to visitors. */
    isSitePublished: boolean;

    /** Whether it sends its clients messages. */
    areMessagesOn: boolean;
}
