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
    acceptedDates: 500,
    /** How far back a new client's deadlines can be followed from, in days. */
    trackedBackDays: 92,
});

/** A Georgian identification code: nine digits for a company, eleven for a person. */
export const FINANCE_CRM_TAX_NUMBER_PATTERN = /^(\d{9}|\d{11})$/;
