import type { Nullable } from '../../../type/nil.type.js';

/** What a shopper pays for delivery, as the shop set it. */
export interface CommerceAppDeliveryPrice {
    feeMinor: number;
    /** Goods at or above this many minor units are delivered free; null means never. */
    freeFromMinor: Nullable<number>;
    currency: string;
}
