/** Why an SMS did not go, or why a company cannot send any, for the client to word. */
export enum NotificationSmsProblem {
    /** The company has too few credits. */
    NO_CREDITS = 'no-credits',
    /** The company has no approved sender name. */
    NO_SENDER_NAME = 'no-sender-name',
    /** Iveri's staff stopped this company from sending. */
    COMPANY_SUSPENDED = 'company-suspended',
    /** The person has no Georgian mobile number. */
    NUMBER_UNUSABLE = 'number-unusable',
    /** The person asked not to be written to. */
    NUMBER_STOPPED = 'number-stopped',
    /** The person's operator cannot be reached yet. */
    OPERATOR_NOT_REACHED = 'operator-not-reached',
    /** The messaging service did not answer in time, or this deployment has none. */
    SERVICE_UNAVAILABLE = 'service-unavailable',
    /** The text could not be written, so nothing was sent rather than something broken. */
    TEXT_UNAVAILABLE = 'text-unavailable',
    /** Its last moment, `SubmitNotificationSms.sendBy`, passed before it could leave. */
    TOO_LATE = 'too-late',
}
