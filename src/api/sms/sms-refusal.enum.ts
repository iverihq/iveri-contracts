/**
 * Why `sms-api` refused something a person can act on, sent as `details.reason` for the client to word. What
 * `iveri-messaging-api` refused comes through with its own `MessagingRefusal` word.
 */
export enum SmsRefusal {
    /** Another contact of the company has this number. */
    CONTACT_EXISTS = 'contact-exists',
    GROUP_NAME_TAKEN = 'group-name-taken',
    TEMPLATE_NAME_TAKEN = 'template-name-taken',
    IMPORT_TOO_LARGE = 'import-too-large',
    /** The first line names no column of numbers. */
    IMPORT_NO_NUMBER_COLUMN = 'import-no-number-column',
    /** An import has to say where the people's agreement came from, or that there is none. */
    IMPORT_CONSENT_NOT_STATED = 'import-consent-not-stated',
    /** The preview ran out, or somebody started this import already. */
    IMPORT_ENDED = 'import-ended',
    /** The campaign is past the point where this can be done. */
    CAMPAIGN_STATE = 'campaign-state',
    CAMPAIGN_INCOMPLETE = 'campaign-incomplete',
    /** Nobody in the chosen groups can be sent to. */
    CAMPAIGN_NOBODY = 'campaign-nobody',
    /** The time chosen is in the past, or outside marketing's hours. */
    CAMPAIGN_TIME = 'campaign-time',
    /** People changed since the check was shown. */
    CAMPAIGN_CHANGED = 'campaign-changed',
    PACKAGE_NOT_SOLD = 'package-not-sold',
    PURCHASE_STATE = 'purchase-state',
    TOO_MANY_WAITING_PURCHASES = 'too-many-waiting-purchases',
    TOO_MANY_KEYS = 'too-many-keys',
    TOO_MANY_WEBHOOKS = 'too-many-webhooks',
    /** Not `https://`, or an address inside a private network. */
    WEBHOOK_ADDRESS = 'webhook-address',
    /** Webhooks cannot be reached right now. */
    WEBHOOKS_UNAVAILABLE = 'webhooks-unavailable',
    /** Something typed inside a text names a field a contact does not have. */
    TEXT_FIELD_UNKNOWN = 'text-field-unknown',
    /** The link was never made, or it is too old. */
    STOP_LINK_ENDED = 'stop-link-ended',
}
