import type { Paginated } from '../../../type/paginated.type.js';

import type { SocialBackofficeCompanyRow } from './social-backoffice-company-row.type.js';

/**
 * A page of Social's backoffice company list in one answer from `social-backoffice-bff`: social-api's page, each
 * company named by identity. Paged as social-api pages it.
 */
export type SocialBackofficeCompaniesView = Paginated<SocialBackofficeCompanyRow>;
