/** The kinds of row an import file carries. */
export enum ParcelImportEntity {
    PERSON = 'person',
    FORWARDER_ACCOUNT = 'forwarder-account',
    SHOP_ACCOUNT = 'shop-account',
    ORDER = 'order',
    ORDER_ITEM = 'order-item',
    PARCEL = 'parcel',
    PARCEL_ITEM = 'parcel-item',
    DECLARATION = 'declaration',
    CHARGE = 'charge',
    REFUND = 'refund',
    LEDGER_ENTRY = 'ledger-entry',
    /** A photo, invoice or declaration attachment a zip upload carried, stored once by its content. */
    FILE = 'file',
}
