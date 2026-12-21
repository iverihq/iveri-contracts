import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { UniboxBackofficeCompanyPart } from './unibox-backoffice-company-part.type.js';

/**
 * One company on unibox-backoffice-web's list, from `unibox-backoffice-bff`: its figures from `unibox-api`,
 * identity's name for it and its Unibox licence from billing, side by side.
 */
export interface UniboxBackofficeCompanyRow extends BackofficeTenantSummary, UniboxBackofficeCompanyPart {}
