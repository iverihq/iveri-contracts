import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { ConduitBackofficeCompanyPart } from './conduit-backoffice-company-part.type.js';

/**
 * One company on conduit-backoffice-web's list, from `conduit-backoffice-bff`: its figures from `conduit-api`,
 * identity's name for it and its Conduit licence from billing, side by side.
 */
export interface ConduitBackofficeCompanyRow extends BackofficeTenantSummary, ConduitBackofficeCompanyPart {}
