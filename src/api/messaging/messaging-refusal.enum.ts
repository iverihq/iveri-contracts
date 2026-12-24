/** Why `iveri-messaging-api` refused something a person can act on, sent as `details.reason` for the client to word. */
export enum MessagingRefusal {
    /** Not a Georgian mobile number. */
    NUMBER_INVALID = 'number-invalid',
    /** A foreign number. Only Georgian ones are sent to. */
    NUMBER_FOREIGN = 'number-foreign',
    /** The person's operator cannot be reached yet. Nothing was charged. */
    OPERATOR_NOT_REACHED = 'operator-not-reached',
    NOT_ENOUGH_CREDITS = 'not-enough-credits',
    /** The same idempotency key came with a different request. */
    IDEMPOTENCY_KEY_REUSED = 'idempotency-key-reused',
    /** The company has no approved sender name to send with. */
    SENDER_NAME_NEEDED = 'sender-name-needed',
    /** The named sender name is not approved for this company. */
    SENDER_NAME_NOT_APPROVED = 'sender-name-not-approved',
    /** The name breaks a rule; `details.problem` holds a `MessagingSenderNameProblem`. */
    SENDER_NAME_NOT_ALLOWED = 'sender-name-not-allowed',
    /** Another company holds the name. */
    SENDER_NAME_TAKEN = 'sender-name-taken',
    /** The company asked for this name already. */
    SENDER_NAME_ASKED = 'sender-name-asked',
    SENDER_NAME_NOT_PENDING = 'sender-name-not-pending',
    TOO_MANY_SENDER_NAMES = 'too-many-sender-names',
    /** Codes are sent only through the code routes. */
    CODE_AS_TEXT = 'code-as-text',
    TEXT_TOO_LONG = 'text-too-long',
    /** Marketing without a record that the person agreed. */
    CONSENT_MISSING = 'consent-missing',
    /**
     * Marketing to somebody who stopped this company's marketing. Said by `sms-api`; messaging itself takes such a
     * message and ends it as `suppressed`.
     */
    RECIPIENT_STOPPED = 'recipient-stopped',
    /** Marketing without the way to stop inside the text. */
    STOP_LINK_MISSING = 'stop-link-missing',
    /** Codes were asked for too often for this number, company or caller; `details.retryAfterSeconds` says when. */
    TOO_MANY_CODES = 'too-many-codes',
    CODE_WRONG = 'code-wrong',
    CODE_EXPIRED = 'code-expired',
    CODE_LOCKED = 'code-locked',
    CODE_USED = 'code-used',
    /** Iveri's staff stopped this company from sending. */
    COMPANY_SUSPENDED = 'company-suspended',
    /** A test message goes only to the invented numbers in `MESSAGING_TEST_RECIPIENTS`. */
    TEST_NUMBER_NEEDED = 'test-number-needed',
    BATCH_TOO_LARGE = 'batch-too-large',
    /** `sendBy` has passed, or is not later than `sendAt`. */
    SEND_BY_PASSED = 'send-by-passed',
    /** Too late to call the message back: it left, is leaving now, or ended. A one-time code is never called back. */
    MESSAGE_LEFT = 'message-left',
}
