import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { RestaurantBackofficeCompanyPart } from './restaurant-backoffice-company-part.type.js';

/**
 * One company on restaurant-backoffice-web's list, from `restaurant-backoffice-bff`: its figures from `restaurant-api`,
 * identity's name for it and its Restaurant licence from billing, side by side.
 */
export interface RestaurantBackofficeCompanyRow extends BackofficeTenantSummary, RestaurantBackofficeCompanyPart {}
