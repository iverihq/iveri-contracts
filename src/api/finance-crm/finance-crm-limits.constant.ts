/** The sizes both sides check, so a form refuses what the API would. */
export const FINANCE_CRM_LIMITS = Object.freeze({
    clientNameLength: 200,
    taxNumberLength: 11,
    noteLength: 2_000,
    waitingForLength: 300,
    jobTitleLength: 160,
    stepTitleLength: 200,
    stepsPerJob: 40,
    filingNumberLength: 60,
    reasonLength: 300,
    assistantsPerClient: 10,
    deadlineNameLength: 120,
    deadlineNoteLength: 600,
    sourceNameLength: 160,
    sourceUrlLength: 500,
    reminderDays: 5,
    reminderDaysBeforeMax: 30,
    internalDaysBeforeMax: 20,
    importRows: 1_000,
    importFileBytes: 2_097_152,
    movedClients: 500,
    /** The longest one person stands in for another at a time, in days. */
    standInDays: 366,
    acceptedDates: 500,
    contactNameLength: 120,
    contactJobTitleLength: 120,
    contactPhoneLength: 32,
    contactsPerClient: 20,
    /** One file. A phone's photo is 3 to 12 MB. */
    paperBytes: 20_971_520,
    paperFileNameLength: 200,
    requestItems: 30,
    requestItemTitleLength: 160,
    requestMessageLength: 1_000,
    papersPerRequest: 200,
    requestPlansPerClient: 10,
    /** The latest day of the month a repeating request may be sent or due. */
    requestDayMax: 28,
    paperReminders: 6,
    paperReminderDaysMin: -14,
    paperReminderDaysMax: 30,
    requestLinkDays: 14,
    /** The largest amount staff can tell a client to pay, in tetri. */
    filedAmountMinor: 10_000_000_000,
    filingsShown: 100,
    /** Files of a conversation asked about at once. */
    savedChatFiles: 60,
    /** How far back a new client's deadlines can be followed from, in days. */
    trackedBackDays: 92,
    /** How long a client who left is kept, in years. The firm's own choice, never a statement of what the law asks. */
    keepYearsMin: 6,
    keepYearsMax: 20,
    keepYearsDefault: 6,
    holdReasonLength: 300,
    /** Days between asking to delete a client by hand and its deletion. */
    deletionByHandDays: 7,
    /** Days between planning a deletion because the keeping time passed and the deletion. */
    deletionNoticeDays: 30,
    /** Days between a firm asking to leave and its deletion. */
    firmClosureDays: 90,
    openExports: 3,
    exportDays: 7,
    /** The largest sum one fee, charge or payment may be, in tetri. */
    feeAmountMinor: 1_000_000_000,
    /** The latest day of the month a fee may be due. */
    feeDueDayMax: 28,
    /** How far back an agreed fee may begin, and those months are charged at once. */
    feeMonthsBack: 12,
    feeMonthsAhead: 12,
    feeTitleLength: 160,
    feeNoteLength: 300,
    feeLinesShown: 200,
    /** How often a late payment may be reminded of by itself, and on which days from the day it was due. */
    feeReminders: 4,
    feeReminderDaysMin: 1,
    feeReminderDaysMax: 60,
    /** One line of time on a job: at most a day. */
    timeMinutesMax: 1_440,
    timeNoteLength: 300,
    /** What an hour costs a firm, at most, in tetri. */
    hourCostMinor: 1_000_000,
    askTextLength: 2_000,
    askAnswerLength: 2_000,
    /** Asks of one client that may be open at once. */
    openAsks: 30,
    /** How long a closed ask stays on the client's page, in days. */
    closedAskDays: 60,
    noticeTitleLength: 160,
    noticeTextLength: 4_000,
    noticeChosenClients: 200,
    noticeClientsShown: 500,
    noticesShown: 30,
});

/** A Georgian identification code: nine digits for a company, eleven for a person. */
export const FINANCE_CRM_TAX_NUMBER_PATTERN = /^(\d{9}|\d{11})$/;

/** A calendar month, `2026-11`. */
export const FINANCE_CRM_MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
