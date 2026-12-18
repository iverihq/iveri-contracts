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
    /** No connection by that id in Conduit, or one parcel-api may not use. */
    CONNECTION_NOT_FOUND = 'connection-not-found',
    /** The connection answers, but not as a forwarder's tracking. */
    NOT_A_TRACKING_CONNECTION = 'not-a-tracking-connection',
    /** Another forwarder account already reads through that connection. */
    CONNECTION_TAKEN = 'connection-taken',
    /** Kvali cannot read this forwarder's tracking. */
    FORWARDER_NOT_TRACKED = 'forwarder-not-tracked',
    /** Conduit could not be asked just now. */
    TRACKING_UNAVAILABLE = 'tracking-unavailable',
    /** A sync of this account is running; its result shows when it ends. */
    SYNC_RUNNING = 'sync-running',
    /** The forwarder account is not linked to tracking. */
    NOT_LINKED = 'not-linked',
    /** Nothing to choose: tracking and the parcel agree on that value. */
    NO_CONFLICT = 'no-conflict',
    /** Not enough units on hand for a sale or a movement out. */
    STOCK_SHORT = 'stock-short',
    /** Those units of the parcel are already in stock: a receipt takes at most what earlier receipts left. */
    ALREADY_RECEIVED = 'already-received',
    /** A receipt names each item of the parcel at most once, puts at least one unit into stock, and no more than it holds. */
    RECEIPT_LINES_INVALID = 'receipt-lines-invalid',
    /** A manual split must give every line a share, adding up to 10000 basis points. */
    SPLIT_INVALID = 'split-invalid',
    /** An earlier receipt of the parcel chose its split; a later receipt shares the costs as it did. */
    SPLIT_FIXED = 'split-fixed',
    /** An amount the figure needs has no exchange rate yet; nothing is guessed. */
    RATE_PENDING = 'rate-pending',
    /** More units returned than were sold and not yet returned. */
    RETURN_EXCEEDED = 'return-exceeded',
    /** The money account is not one of this business's. */
    NOT_A_BUSINESS_ACCOUNT = 'not-a-business-account',
    /** The statement could not be read as CSV or XLSX, or holds no rows. */
    BANK_FILE_UNREADABLE = 'bank-file-unreadable',
    /** The columns chosen do not name a date and an amount (or debit and credit) the file holds. */
    BANK_MAPPING_INVALID = 'bank-mapping-invalid',
    /** That line is already settled (linked, created or ignored), or was settled on this account before. */
    BANK_LINE_SETTLED = 'bank-line-settled',
    /** A ledger entry named is already attached to another statement line. */
    BANK_ENTRY_TAKEN = 'bank-entry-taken',
    /** A shared cost's parts do not add up, name a person twice, or the entry cannot be shared (a transfer). */
    COST_SPLIT_INVALID = 'cost-split-invalid',
    /** A settle-up names one person twice, a non-positive amount, or an account not in lari. */
    SETTLEMENT_INVALID = 'settlement-invalid',
    /** Every unit of the order's items is already in a parcel: there is nothing left to link by hand. */
    NOTHING_TO_LINK = 'nothing-to-link',
    /** The order and the parcel are not tied by hand (a tracking or import link is undone item by item). */
    NOT_HAND_LINKED = 'not-hand-linked',
}
