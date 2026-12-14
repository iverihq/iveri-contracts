import type { BackofficeTenantSummary } from '../../platform/backoffice.type.js';

import type { TaxiBackofficeCompanyPart } from './taxi-backoffice-company-part.type.js';

/**
 * One company on taxi-backoffice-web's list, from `taxi-backoffice-bff`: its ride figures from `taxi-api`, identity's
 * name for it, its Taxi licence from billing and its drivers from Mobility, side by side. `metrics` holds `taxi-api`'s
 * ride figures only (zeroes for a company with drivers and no ride); the driver figures are `drivers`, so a Mobility
 * outage is marked rather than missing. `lastActivityAt` is the later of its last ride's change and its drivers'.
 */
export interface TaxiBackofficeCompanyRow extends BackofficeTenantSummary, TaxiBackofficeCompanyPart {}
