import type { Nullable } from '../../../type/nil.type.js';
import type { BackofficeOverview } from '../../platform/backoffice.type.js';

import type { DeliveryBackofficeCouriers } from './delivery-backoffice-couriers.type.js';
import type { DeliveryBackofficeViewGap } from './delivery-backoffice-view-gap.enum.js';

/**
 * Delivery's totals across every company, from `delivery-backoffice-bff`: `delivery-api`'s job figures (the screen) and
 * Mobility's couriers summed over every company, marked when Mobility is down.
 */
export interface DeliveryBackofficeOverviewView extends BackofficeOverview {
    /** Every company's couriers together. Read only while `couriersGap` is null. */
    couriers: Nullable<DeliveryBackofficeCouriers>;
    couriersGap: Nullable<DeliveryBackofficeViewGap>;
}
