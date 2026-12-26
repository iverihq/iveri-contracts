import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { DeliveryReturnPriceKind } from './delivery-return-price-kind.enum.js';

/**
 * Who pays when a parcel comes back, for deliveries asked for from now on. `GET /return-price` answers it to a sender
 * before they ask. It is recorded and shown; nothing is charged.
 */
export interface DeliveryReturnPriceRule {
    kind: DeliveryReturnPriceKind;
    /** In minor units of `currency`; only for `fixed`. */
    amountMinor: Nullable<number>;
    currency: Nullable<string>;
    /** Whole percent of the delivery's price; only for `share`. */
    sharePercent: Nullable<number>;
}

/** `GET /company/return-price`. */
export interface DeliveryReturnPriceSettings extends DeliveryReturnPriceRule {
    /** Null while the company has never chosen, and nobody pays. */
    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /company/return-price`. A delivery already asked for keeps the rule it was asked for with. */
export interface UpdateDeliveryReturnPriceRequest {
    kind: DeliveryReturnPriceKind;
    /** Needed with `fixed`, and with it `currency`. */
    amountMinor?: Nullable<number>;
    currency?: Nullable<string>;
    /** Needed with `share`. */
    sharePercent?: Nullable<number>;
}

/**
 * What a return of this one delivery costs its sender, fixed when they asked for it. Null on a delivery whose return costs
 * nothing: the company charges none, or it asked for the delivery itself, as a shop does.
 */
export interface DeliveryJobReturnPrice {
    kind: DeliveryReturnPriceKind;
    /** Whole minor units, already worked out for a share. */
    amountMinor: number;
    currency: string;
    /** Only for `share`. */
    sharePercent: Nullable<number>;
    /** True once the parcel is coming back or is back. Until then it is only what a return would cost. */
    isDue: boolean;
}

/** The return prices due in one currency. Recorded, not collected. */
export interface DeliveryReturnFeeTotal {
    currency: string;
    amountMinor: number;
}
