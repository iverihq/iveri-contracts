/**
 * Why `sms-api` refused something a person can act on, sent as `details.reason` for the client to word. What
 * `iveri-messaging-api` refused comes through with its own `MessagingRefusal` word.
 */
export enum SmsRefusal {
    /** Another contact of the company has this number. */
    CONTACT_EXISTS = 'contact-exists',
    GROUP_NAME_TAKEN = 'group-name-taken',
    /**
     * People join this group by a form, are greeted in it or an audience asks for it, so it stays. `details.formTitles`,
     * `details.automationNames` and `details.audienceNames`.
     */
    GROUP_IN_USE = 'group-in-use',
    TOO_MANY_GROUPS = 'too-many-groups',
    AUDIENCE_NAME_TAKEN = 'audience-name-taken',
    /** A campaign that has not begun is for this audience, so it stays. `details.campaignNames`. */
    AUDIENCE_IN_USE = 'audience-in-use',
    TOO_MANY_AUDIENCES = 'too-many-audiences',
    TEMPLATE_NAME_TAKEN = 'template-name-taken',
    TOO_MANY_TEMPLATES = 'too-many-templates',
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
    CAMPAIGN_TOO_LARGE = 'campaign-too-large',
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
    /** The number was proved by a code too long ago. */
    STOP_PROOF_ENDED = 'stop-proof-ended',
    /** The counted address is not `http` or `https`, or the text does not hold it. */
    COUNTED_URL = 'counted-url',
    /** The campaign gives codes and its text has no `{code}`, or the last day is before the campaign or too far away. */
    CAMPAIGN_CODE = 'campaign-code',
    CODE_UNKNOWN = 'code-unknown',
    /** `details.usedAt`. */
    CODE_USED = 'code-used',
    CODE_ENDED = 'code-ended',
    /** The earlier campaign had no counted link, has not begun, or its links ended. */
    FOLLOW_UP_ENDED = 'follow-up-ended',
    /** The short link was never made, or it is too old. */
    LINK_ENDED = 'link-ended',
    /** A date's name is a field's too, or the other way round. */
    CONTACT_NAME_TAKEN = 'contact-name-taken',
    TOO_MANY_FORMS = 'too-many-forms',
    TOO_MANY_PLACES = 'too-many-places',
    /** The form or its place is closed, or there never was one. */
    FORM_ENDED = 'form-ended',
    /** Numbers cannot be confirmed now: no credits, or the form's codes for today are used up. Nobody is told which. */
    FORM_CANNOT_CONFIRM = 'form-cannot-confirm',
    /** An answer is missing, or is not one of the choices. `details.questionId` says which; null for one of the fields. */
    FORM_INCOMPLETE = 'form-incomplete',
    TOO_MANY_AUTOMATIONS = 'too-many-automations',
    /** It is on and has to be turned off first, or it is off already. */
    AUTOMATION_STATE = 'automation-state',
    /** It, or whom it reaches, changed since the check was shown. */
    AUTOMATION_CHANGED = 'automation-changed',
    /** Another company signs in with this word. `details.suggestion` holds a free one. */
    WORKSPACE_TAKEN = 'workspace-taken',
    /** A message cannot be handed over so long before it leaves. See `SMS_LIMITS.sendAheadDays`. */
    SEND_TIME_TOO_FAR = 'send-time-too-far',
}
