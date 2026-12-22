/** The columns the spreadsheet import understands. A heading may be written in English, Georgian or Russian. */
export enum DealerImportColumn {
    VIN = 'vin',
    MAKE = 'make',
    MODEL = 'model',
    YEAR = 'year',
    ENGINE_CC = 'engine-cc',
    MILEAGE = 'mileage',
    COLOUR = 'colour',
    SOURCE = 'source',
    STAGE = 'stage',
    PLACE = 'place',
    PURCHASE_PRICE = 'purchase-price',
    CURRENCY = 'currency',
    PURCHASE_DATE = 'purchase-date',
    ASKING_PRICE = 'asking-price',
    CLIENT_NAME = 'client-name',
    CLIENT_PHONE = 'client-phone',
}

/** What is wrong with one row of an import. A row with a problem is never imported. */
export enum DealerImportProblem {
    MISSING = 'missing',
    INVALID = 'invalid',
    DUPLICATE_IN_FILE = 'duplicate-in-file',
    ALREADY_IN_STOCK = 'already-in-stock',
    /** The row carries a price and the person importing may not see that kind of price. */
    NOT_ALLOWED = 'not-allowed',
}
