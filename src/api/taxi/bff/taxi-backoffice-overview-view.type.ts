import type { Nullable } from '../../../type/nil.type.js';
import type { BackofficeOverview } from '../../platform/backoffice.type.js';

import type { TaxiBackofficeDrivers } from './taxi-backoffice-drivers.type.js';
import type { TaxiBackofficeViewGap } from './taxi-backoffice-view-gap.enum.js';

/**
 * Taxi's totals across every company, from `taxi-backoffice-bff`: `taxi-api`'s ride figures (the screen; `metrics`
 * holds those only) and Mobility's drivers summed over every company, marked when Mobility is down. `tenantCount` is the
 * companies with a ride or a taxi driver (only those with a ride while Mobility is down).
 */
export interface TaxiBackofficeOverviewView extends BackofficeOverview {
    /** Every company's taxi drivers together. Read only while `driversGap` is null. */
    drivers: Nullable<TaxiBackofficeDrivers>;
    driversGap: Nullable<TaxiBackofficeViewGap>;
}
