/** The currencies money can be entered in. Every other one is a request to add it, so a typing slip never books rubles. */
export const DEALER_CURRENCIES = Object.freeze(['USD', 'GEL', 'EUR', 'JPY', 'KRW', 'GBP', 'CAD', 'CNY'] as const);

export type DealerCurrency = (typeof DEALER_CURRENCIES)[number];

/** The currencies a company's totals can be in. */
export const DEALER_REPORT_CURRENCIES = Object.freeze(['USD', 'GEL'] as const);

export type DealerReportCurrency = (typeof DEALER_REPORT_CURRENCIES)[number];

export const DEALER_HOME_CURRENCY = 'GEL';

/** Currencies with no smaller unit. Everything else has two decimals. */
export const DEALER_WHOLE_UNIT_CURRENCIES: readonly string[] = Object.freeze(['JPY', 'KRW']);

export const DEALER_LIMITS = Object.freeze({
    photoBytes: 15 * 1024 * 1024,
    photosPerCar: 60,
    importRows: 500,
    importCharacters: 500_000,
    /** How far ahead the Today list looks. */
    todayAheadDays: 7,
    /** How long a client's link goes on answering after the car is handed over. */
    followLinkDaysAfterHandover: 30,
    noteCharacters: 1000,
    /** The largest amount, in minor units: ten million of any currency with cents. */
    amountMinor: 1_000_000_000,
});
