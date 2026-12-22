import type { Nullable } from '../../type/nil.type.js';

import type { DealerReportCurrency } from './dealer-limits.constant.js';

/** `GET|PUT /settings`. */
export interface DealerSettings {
    /** The name clients see on their link. */
    companyName: string;
    /** The number a client calls, shown on their link. */
    companyPhone: Nullable<string>;
    reportCurrency: DealerReportCurrency;
}

export type UpdateDealerSettingsRequest = DealerSettings;

/** `GET /exchange-rates?currency=&date=`: lari for one unit at the National Bank's rate. */
export interface DealerExchangeRate {
    currency: string;
    date: string;
    ratePerUnit: string;
}
