import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { CommerceBackofficeCompanyPart } from './commerce-backoffice-company-part.type.js';

/**
 * One company on commerce-backoffice-web's list, from `commerce-backoffice-bff`: its figures from `commerce-api`,
 * identity's name for it and its Commerce licence from billing, side by side.
 */
export interface CommerceBackofficeCompanyRow extends BackofficeTenantSummary, CommerceBackofficeCompanyPart {}
