import type { Nullable } from '../../type/nil.type.js';

import type { ParcelRateStatus } from './parcel-rate-status.enum.js';

/** An amount in integer minor units of the currency it was paid in. */
export interface ParcelMoney {
    amountMinor: number;
    /** ISO 4217, upper case. */
    currency: string;
}

/**
 * The lari value of an amount, at the official National Bank of Georgia rate of the day it was paid.
 *
 * Computed and shown, never the stored amount. `amountMinor` is null while the rate is `pending` (NBG could not be
 * reached); nothing is guessed. The rate used is kept, so a past month never changes.
 */
export interface ParcelLariValue {
    amountMinor: Nullable<number>;
    /** Lari per one unit of the currency, as a decimal string (`0.38621` for one yuan). Null in lari or pending. */
    ratePerUnit: Nullable<string>;
    /** The day whose rate was used: an earlier day when NBG published none that day. */
    rateDate: Nullable<string>;
    status: ParcelRateStatus;
}

/** An amount with its lari value. */
export interface ParcelAmount extends ParcelMoney {
    lari: ParcelLariValue;
}
