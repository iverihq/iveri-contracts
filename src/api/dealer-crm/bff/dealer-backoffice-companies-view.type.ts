import type { Nullable } from '../../../type/nil.type.js';
import type { Paginated } from '../../../type/paginated.type.js';
import type { BackofficeOverview, BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { DealerBackofficeCompanyPart } from './dealer-backoffice-company-part.type.js';
import type { DealerBackofficeViewGap } from './dealer-backoffice-view-gap.enum.js';

/** One company on the list: its counts, who it is and its licence, side by side. */
export interface DealerBackofficeCompanyRow extends BackofficeTenantSummary, DealerBackofficeCompanyPart {}

/**
 * `GET /api/v1/screens/companies?page=&limit=&search=` of `dealer-crm-backoffice-bff`. Paged as `dealer-crm-api` pages it.
 * A search needs identity, so while identity is down a search fails and the plain list does not.
 */
export interface DealerBackofficeCompaniesView extends Paginated<DealerBackofficeCompanyRow> {
    /** The totals over **every** company, whatever the search and the page. Read only while `overviewGap` is null. */
    overview: Nullable<BackofficeOverview>;
    /** Why the totals are missing, or null when they were read. */
    overviewGap: Nullable<DealerBackofficeViewGap>;
}
