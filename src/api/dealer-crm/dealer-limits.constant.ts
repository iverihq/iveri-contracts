/** The currencies money can be entered in. Every other one is a request to add it, so a typing slip never books rubles. */
export const DEALER_CURRENCIES = Object.freeze(['USD', 'GEL', 'EUR', 'JPY', 'KRW', 'GBP', 'CAD', 'CNY'] as const);

export type DealerCurrency = (typeof DEALER_CURRENCIES)[number];

/** The currencies a company's totals can be in. */
export const DEALER_REPORT_CURRENCIES = Object.freeze(['USD', 'GEL'] as const);

export type DealerReportCurrency = (typeof DEALER_REPORT_CURRENCIES)[number];

export const DEALER_HOME_CURRENCY = 'GEL';

/** Currencies with no smaller unit. Everything else has two decimals. */
export const DEALER_WHOLE_UNIT_CURRENCIES: readonly string[] = Object.freeze(['JPY', 'KRW']);

/** What a deal's paper may be. The file's own first bytes decide, never its name. */
export const DEALER_DOCUMENT_CONTENT_TYPES: readonly string[] = Object.freeze([
    'application/pdf',
    'image/jpeg',
    'image/png',
]);

/** The first day of each group of `GET /reports/lot`: held to 30 days, to 60, to 90, and longer. */
export const DEALER_LOT_GROUP_DAYS = Object.freeze([0, 31, 61, 91] as const);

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
    photosOnSite: 30,
    listingCharacters: 4000,
    siteTextCharacters: 6000,
    publicPageSize: 60,
    enquiryCharacters: 2000,
    /** An enquiry with no deal behind it is deleted this long after it came. */
    leadRetentionDays: 180,
    testDriveMinutesDefault: 30,
    testDriveMinutesMax: 480,
    documentBytes: 15 * 1024 * 1024,
    documentsPerDeal: 40,
    clientInviteDays: 7,
    /** A container takes a handful; a car carrier's voyage can hold more of one company's cars. */
    carsPerShipment: 60,
    splitWeightMax: 1000,
    partsPerWorkItem: 40,
    partQuantityMax: 999,
    workTitleCharacters: 200,
    /** How many rows `GET /deadlines` and `GET /work` hold before they say they are cut. */
    listRows: 500,
    /** The most days a list of finished dates or jobs covers. */
    listDays: 93,
    /** How long a finished job with no bill stays on the Today list. */
    unbilledWorkDays: 30,
    /** The most days `GET /reports/sold` and `GET /reports/estimates` cover. */
    reportDays: 366,
    /** How many movements `GET /reports/movements` lists before it says it is cut. */
    movementRows: 2000,
    /** How many names `GET /suppliers` offers. */
    supplierNames: 200,
    offeredCarNoteCharacters: 500,
    /** The most days ahead a car is kept for somebody. */
    holdDays: 14,
    /** How many cars one enquiry lists, and how many people one car does. */
    matchRows: 30,
    /** The largest amount, in minor units: ten million of any currency with cents. */
    amountMinor: 1_000_000_000,
});
