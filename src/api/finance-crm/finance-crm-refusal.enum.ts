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
    /** Carries `limit`, in bytes. */
    FILE_TOO_LARGE = 'file-too-large',
    /** Not a PDF, a picture, or a Word, Excel or CSV file. Read from the bytes, so a renamed file is refused too. */
    FILE_TYPE = 'file-type',
    /** The file could not be stored or read just now. Trying again may work. */
    STORAGE_UNAVAILABLE = 'storage-unavailable',
    /** This request holds as many papers as it may. Carries `limit`. */
    TOO_MANY_PAPERS = 'too-many-papers',
    /** The job or the asked-for paper belongs to another client. */
    OTHER_CLIENT = 'other-client',
    /** The request is closed; it has to be opened again first. */
    REQUEST_CLOSED = 'request-closed',
    /** None of the client's people can be emailed: nobody is asked for papers, or they have no address. */
    NOBODY_TO_ASK = 'nobody-to-ask',
    /** It was emailed within the hour. Carries `lastSentAt`. */
    SENT_JUST_NOW = 'sent-just-now',
    /** Everything has come, so there is nothing to remind of. */
    NOTHING_MISSING = 'nothing-missing',
    /** Papers have come for this item, so it cannot be taken off the list. */
    ITEM_HAS_PAPERS = 'item-has-papers',
    /** Another of the client's people has this address. */
    CONTACT_EMAIL_TAKEN = 'contact-email-taken',
    /** This person has no address to write to. */
    CONTACT_WITHOUT_EMAIL = 'contact-without-email',
    /** Carries `limit`. */
    TOO_MANY_CONTACTS = 'too-many-contacts',
    /** Carries `limit`. */
    TOO_MANY_REQUEST_PLANS = 'too-many-request-plans',
    /** A repeating request is due before it is sent. */
    REQUEST_PLAN_DAYS = 'request-plan-days',
    /** Only a monthly deadline can wait for a monthly request. */
    DEADLINE_NOT_MONTHLY = 'deadline-not-monthly',
    /** The page address clients open is not set, so no link can be made. */
    CLIENT_PAGE_MISSING = 'client-page-missing',
    /** Only a filed job has something to tell the client. Carries `currentState`. */
    JOB_NOT_FILED = 'job-not-filed',
    /** The day to pay by is more than a year from the day it was filed, so it is most likely a slip. */
    PAY_BY_TOO_FAR = 'pay-by-too-far',
    /** The conversation could not be read just now. Trying again may work. */
    CONVERSATION_UNAVAILABLE = 'conversation-unavailable',
    /** The file is no longer in this client's conversation: its message was deleted. */
    CHAT_FILE_GONE = 'chat-file-gone',
    /**
     * Sent with a 403: this person signed in with a password alone. They set up a second step and sign in again.
     * The same word identity uses.
     */
    TWO_FACTOR_REQUIRED = 'two-factor-required',
    /** The typed name is not the client's, or the firm's. */
    NAME_MISMATCH = 'name-mismatch',
    /** Only a client who left can be kept longer or deleted. */
    CLIENT_NOT_LEFT = 'client-not-left',
    /** Somebody asked to keep this client; that has to be lifted first. */
    CLIENT_HELD = 'client-held',
    /** A deletion is planned already. Carries `deleteOn`. */
    DELETION_PLANNED = 'deletion-planned',
    /** The deletion has begun and cannot be stopped. */
    DELETION_STARTED = 'deletion-started',
    /** As many exports as may be are open. Carries `limit`. */
    TOO_MANY_EXPORTS = 'too-many-exports',
    /** The export is too old to download; a new one has to be asked for. */
    EXPORT_EXPIRED = 'export-expired',
    /** A deadline cannot have been confirmed on a day that has not come. */
    CONFIRMED_IN_FUTURE = 'confirmed-in-future',
    /** That month was charged already, so a fee cannot change or end before it. Carries `month`, the last one charged. */
    FEE_MONTH_CHARGED = 'fee-month-charged',
    /** A fee begins at most a year back or ahead. Carries `from` and `to`. */
    FEE_MONTH_RANGE = 'fee-month-range',
    /** No monthly fee is agreed, so there is none to end. */
    NO_FEE_AGREED = 'no-fee-agreed',
    /** The client left, so no new monthly fee is agreed. */
    CLIENT_HAS_LEFT = 'client-has-left',
    /** The line was cancelled and stays as it was. */
    FEE_LINE_CANCELLED = 'fee-line-cancelled',
    /** Money cannot have come in on a day that has not come. */
    PAID_IN_FUTURE = 'paid-in-future',
    /** Nothing is overdue, so there is nothing to remind of. */
    NOTHING_OVERDUE = 'nothing-overdue',
    /** The firm does not keep time; its owner can turn it on. */
    TIME_NOT_TRACKED = 'time-not-tracked',
    /** Time cannot have been worked on a day that has not come. */
    WORKED_IN_FUTURE = 'worked-in-future',
    /** The ask was answered or withdrawn meanwhile. Carries `currentState`. */
    ASK_CLOSED = 'ask-closed',
    /** An answer needs words or a paper, and declining needs words. */
    ANSWER_EMPTY = 'answer-empty',
    /** This company has as many open asks as it may. Carries `limit`. */
    TOO_MANY_ASKS = 'too-many-asks',
    /** No client the caller may see fits, so nobody would read the notice. */
    NOTICE_FOR_NOBODY = 'notice-for-nobody',
    /** The last day to show it has passed already. */
    SHOWN_UNTIL_PASSED = 'shown-until-passed',
    /** Somebody stands in for this accountant on some of these days already. Carries `firstDay` and `lastDay` when known. */
    STAND_IN_OVERLAP = 'stand-in-overlap',
    /** Nobody stands in for themselves. */
    STAND_IN_SAME_PERSON = 'stand-in-same-person',
    /** The last day is before the first, or the first has passed. Carries `today`. */
    STAND_IN_DAYS = 'stand-in-days',
    /** Longer than `standInDays`. Carries `limit`. */
    STAND_IN_TOO_LONG = 'stand-in-too-long',
    /** Who only stands in cannot put a job in their own name: they would lose sight of it on the last day. */
    STAND_IN_KEEPS_NAME = 'stand-in-keeps-name',
}
