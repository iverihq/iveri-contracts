import type { Nullable } from '../../../type/nil.type.js';
import type { PlatformTenant, ProductLicence } from '../../platform/platform.type.js';

import type { DeliveryBackofficeCouriers } from './delivery-backoffice-couriers.type.js';
import type { DeliveryBackofficeViewGap } from './delivery-backoffice-view-gap.enum.js';

/**
 * Who a company is, the licence it holds and its couriers, beside what it does in Delivery. Each is drawn or marked on
 * its own, so neither identity, billing nor Mobility being down blanks a screen.
 */
export interface DeliveryBackofficeCompanyPart {
    /** Identity's company: name, slug and status. Read only while `companyGap` is null. */
    company: Nullable<PlatformTenant>;
    /** Why `company` is missing, or null when it was read. */
    companyGap: Nullable<DeliveryBackofficeViewGap>;
    /**
     * The Delivery licence billing says decides (not cancelled, else the newest cancelled), or null when the company
     * never held one. Read only while `licenceGap` is null.
     */
    licence: Nullable<ProductLicence>;
    /** Why the licence could not be read (billing down or refusing), or null when it was. */
    licenceGap: Nullable<DeliveryBackofficeViewGap>;
    /**
     * The company's couriers as Mobility counts them, asked with the operator's own token; zero of each when Mobility
     * knows none. Read only while `couriersGap` is null.
     */
    couriers: Nullable<DeliveryBackofficeCouriers>;
    /** Why the couriers could not be counted (Mobility down or refusing), or null when they were. */
    couriersGap: Nullable<DeliveryBackofficeViewGap>;
}
