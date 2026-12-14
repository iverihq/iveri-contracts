import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { GymBackofficeCompanyPart } from './gym-backoffice-company-part.type.js';

/**
 * One company on gym-backoffice-web's list, from `gym-backoffice-bff`: its figures from `gym-api`,
 * identity's name for it and its Gym licence from billing, side by side.
 */
export interface GymBackofficeCompanyRow extends BackofficeTenantSummary, GymBackofficeCompanyPart {}
