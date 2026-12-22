/**
 * Why `finance-crm-api` refused something a member of staff can do something about. Sent as `error.details.reason`;
 * each client words it in its reader's language.
 */
export enum FinanceCrmRefusal {
    /** Another client of the firm already has this tax number. Carries `clientId` when the caller may see that client. */
    TAX_NUMBER_TAKEN = 'tax-number-taken',
    /** The file is not a CSV or XLSX list, or is empty. */
    FILE_UNREADABLE = 'file-unreadable',
    /** The list has no column that reads as the client's name. */
    NAME_COLUMN_MISSING = 'name-column-missing',
    /** Carries `limit`. */
    TOO_MANY_ROWS = 'too-many-rows',
    /** The person named is not on the firm's staff list. */
    NOT_STAFF = 'not-staff',
    /** The licence covers fewer people than would then look after clients. Carries `seats`. */
    LICENCE_SEATS = 'licence-seats',
    /** The staff list could not be read just now. Trying again may work. */
    STAFF_UNAVAILABLE = 'staff-unavailable',
    /** The job has moved on since it was read: somebody else changed its state. Carries `currentState`. */
    JOB_MOVED_ON = 'job-moved-on',
    /** The job is finished; it has to be reopened before it can be changed. Carries `currentState`. */
    JOB_FINISHED = 'job-finished',
    /** A deadline's job is marked filed, and a one-off job is marked done. */
    WRONG_ENDING = 'wrong-ending',
    /** A day it was filed on cannot be in the future. */
    FILED_IN_FUTURE = 'filed-in-future',
    /** Deadlines can be followed from at most `days` days ago. */
    TRACKED_FROM_TOO_EARLY = 'tracked-from-too-early',
    /** A shared deadline is kept by Iveri; a firm cannot change it. */
    SHARED_DEADLINE = 'shared-deadline',
    /** The dates of a deadline do not make sense together: a day a month lacks, or an end before its start. */
    DEADLINE_DATES = 'deadline-dates',
    /** Another job template already covers this deadline. */
    TEMPLATE_TAKEN = 'template-taken',
    /** Carries `limit`. */
    TOO_MANY_STEPS = 'too-many-steps',
}
