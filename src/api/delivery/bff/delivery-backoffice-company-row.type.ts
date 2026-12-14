import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { DeliveryBackofficeCompanyPart } from './delivery-backoffice-company-part.type.js';

/**
 * One company on delivery-backoffice-web's list, from `delivery-backoffice-bff`: its job figures from `delivery-api`,
 * identity's name for it, its Delivery licence from billing and its couriers from Mobility, side by side. `metrics`
 * holds `delivery-api`'s figures only; the courier figures are `couriers`, so a Mobility outage is marked rather than
 * missing.
 */
export interface DeliveryBackofficeCompanyRow extends BackofficeTenantSummary, DeliveryBackofficeCompanyPart {}
