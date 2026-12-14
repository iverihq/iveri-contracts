import type { Nullable } from '../../../type/nil.type.js';
import type { PlatformTenant, ProductLicence } from '../../platform/platform.type.js';

import type { TaxiBackofficeDrivers } from './taxi-backoffice-drivers.type.js';
import type { TaxiBackofficeViewGap } from './taxi-backoffice-view-gap.enum.js';

/**
 * Who a company is, the licence it holds and its drivers, beside what it does in Taxi. Each is drawn or marked on its
 * own, so neither identity, billing nor Mobility being down blanks a screen.
 */
export interface TaxiBackofficeCompanyPart {
    /** Identity's company: name, slug and status. Read only while `companyGap` is null. */
    company: Nullable<PlatformTenant>;
    /** Why `company` is missing, or null when it was read. */
    companyGap: Nullable<TaxiBackofficeViewGap>;
    /**
     * The Taxi licence billing says decides (not cancelled, else the newest cancelled), or null when the company never
     * held one. Read only while `licenceGap` is null.
     */
    licence: Nullable<ProductLicence>;
    /** Why the licence could not be read (billing down or refusing), or null when it was. */
    licenceGap: Nullable<TaxiBackofficeViewGap>;
    /**
     * The company's taxi drivers as Mobility counts them, asked with the operator's own token; zero of each when Mobility
     * knows none. Read only while `driversGap` is null.
     */
    drivers: Nullable<TaxiBackofficeDrivers>;
    /** Why the drivers could not be counted (Mobility down or refusing), or null when they were. */
    driversGap: Nullable<TaxiBackofficeViewGap>;
}
