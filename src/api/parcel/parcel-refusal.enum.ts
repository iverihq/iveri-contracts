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
}
