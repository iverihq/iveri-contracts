import type { Nullable } from '../../type/nil.type.js';

/**
 * The day an order leaves the shop, as its shopper reads it. **Never the day it arrives**: the journey is a courier's.
 * Days are `YYYY-MM-DD` in the shop's time zone.
 */
export interface OrderSendBy {
    on: string;
    /** The day first given, once the shop has moved it; null while it has not. */
    firstOn: Nullable<string>;
    /** What the shop says about the day, plain text. */
    note: Nullable<string>;
}
