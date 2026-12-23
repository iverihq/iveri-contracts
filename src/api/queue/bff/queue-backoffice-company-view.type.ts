import type { QueueBackofficeCompanyDetail } from '../queue-backoffice.type.js';

import type { QueueBackofficeCompanyPart } from './queue-backoffice-company-part.type.js';

/**
 * `GET /api/v1/screens/companies/:tenantId` of `queue-backoffice-bff`. `queue-api`'s answer is the screen, so the screen
 * fails without it; identity's and billing's parts do not.
 */
export interface QueueBackofficeCompanyView extends QueueBackofficeCompanyDetail, QueueBackofficeCompanyPart {}
