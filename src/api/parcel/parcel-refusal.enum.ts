/** Why `parcel-api` refused a request a person can act on, sent as `details.reason` so a client says it in the reader's language. */
export enum ParcelRefusal {
    NOT_A_MEMBER = 'not-a-member',
    READ_ONLY_MEMBER = 'read-only-member',
    NOT_AN_OWNER = 'not-an-owner',
    LAST_OWNER = 'last-owner',
    INVITATION_INVALID = 'invitation-invalid',
    TRACKING_TAKEN = 'tracking-taken',
    ORDER_NUMBER_TAKEN = 'order-number-taken',
    QUANTITY_EXCEEDED = 'quantity-exceeded',
    MONTH_CLOSED = 'month-closed',
    ACCOUNT_CLOSED = 'account-closed',
    IN_USE = 'in-use',
    CATALOGUE_ENTRY = 'catalogue-entry',
    IMPORT_INVALID = 'import-invalid',
    IMPORT_VERSION_UNSUPPORTED = 'import-version-unsupported',
    IMPORT_TOO_LARGE = 'import-too-large',
    ATTACHMENT_TOO_LARGE = 'attachment-too-large',
    ATTACHMENT_TYPE = 'attachment-type',
    CURRENCY_UNKNOWN = 'currency-unknown',
    STORAGE_UNAVAILABLE = 'storage-unavailable',
    /** Not enough units on hand for a sale or a movement out. */
    STOCK_SHORT = 'stock-short',
    /** The parcel's items are already in stock (one receipt per parcel). */
    ALREADY_RECEIVED = 'already-received',
    /** A receipt must name every item of the parcel once, and no more units than it holds. */
    RECEIPT_LINES_INVALID = 'receipt-lines-invalid',
    /** A manual split must give every line a share, adding up to 10000 basis points. */
    SPLIT_INVALID = 'split-invalid',
    /** An amount the figure needs has no exchange rate yet; nothing is guessed. */
    RATE_PENDING = 'rate-pending',
    /** More units returned than were sold and not yet returned. */
    RETURN_EXCEEDED = 'return-exceeded',
    /** The money account is not one of this business's. */
    NOT_A_BUSINESS_ACCOUNT = 'not-a-business-account',
}
