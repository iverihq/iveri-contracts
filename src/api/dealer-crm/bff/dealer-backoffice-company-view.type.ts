import type { DealerBackofficeCompany } from '../dealer-backoffice.type.js';

import type { DealerBackofficeCompanyPart } from './dealer-backoffice-company-part.type.js';

/**
 * `GET /api/v1/screens/companies/:tenantId` of `dealer-crm-backoffice-bff`. `dealer-crm-api`'s answer is the screen, so the
 * screen fails without it; identity's and billing's parts do not.
 */
export interface DealerBackofficeCompanyView extends DealerBackofficeCompany, DealerBackofficeCompanyPart {}
