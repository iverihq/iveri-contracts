import type { Nullable } from '../../type/nil.type.js';

import type { OrderDeliveryAddress } from './order-delivery-address.type.js';

/**
 * A shopper correcting where their order goes, allowed until the shop starts to prepare it. The price stays as it was.
 */
export interface ChangeOrderDeliveryBody {
    /** The whole address each time: whatever is left out of it is cleared. */
    deliveryAddress: Pick<OrderDeliveryAddress, 'line1' | 'city' | 'country'> & Partial<OrderDeliveryAddress>;
    /** The number the courier and the shop call. Left out, null or blank: the one given with the order is kept. */
    contactPhone?: Nullable<string>;
}
