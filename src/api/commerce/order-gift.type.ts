import type { Nullable } from '../../type/nil.type.js';

/**
 * What a shopper adds to an order that is a present for somebody else. The order's contact stays the shopper, who paid
 * and is written to; the courier asks for the recipient. Cleared with the order's contact and address.
 */
export interface OrderGift {
    /** Whom the parcel is handed to. */
    recipientName: string;
    /** The number a courier calls at the door. Null: the courier calls the shopper. */
    recipientPhone: Nullable<string>;
    /** Words for the recipient, which the shop puts in the parcel. Plain text; line breaks are kept. */
    message: Nullable<string>;
}
