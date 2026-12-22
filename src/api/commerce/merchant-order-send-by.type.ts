import type { OrderSendBy } from './order-send-by.type.js';

/** The day an order leaves the shop, as the panel reads it. */
export interface MerchantOrderSendBy extends OrderSendBy {
    /** The day has passed by the shop's calendar and the order still waits to be sent. The shopper is not told so. */
    isLate: boolean;
}
