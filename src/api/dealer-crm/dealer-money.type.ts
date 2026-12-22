import type { Nullable } from '../../type/nil.type.js';

import type { DealerReportCurrency } from './dealer-limits.constant.js';

/** An amount in integer minor units of its own currency. */
export interface DealerMoney {
    amountMinor: number;
    /** ISO 4217, upper case. */
    currency: string;
}

/**
 * An amount with its value in the currency the company adds up in, at the National Bank of Georgia's rates of its day.
 * The value is null while a rate it needs is missing; nothing is guessed.
 */
export interface DealerValuedMoney extends DealerMoney {
    valueMinor: Nullable<number>;
}

/**
 * A sum in the currency the company adds up in. With `missingRateCount` above zero it leaves that many amounts out, and
 * a screen says so beside the figure.
 */
export interface DealerTotal {
    amountMinor: number;
    currency: DealerReportCurrency;
    missingRateCount: number;
}
