export const SMS_LIMITS = Object.freeze({
    contactNameLength: 80,
    contactNoteLength: 500,
    /** Extra fields of one contact, for use inside a text. */
    contactFields: 10,
    contactFieldLength: 100,
    /** Dates a company keeps on one contact. */
    contactDates: 5,
    groupsPerCompany: 200,
    audiencesPerCompany: 100,
    /** Rules of one audience. */
    audienceRules: 8,
    audienceExamples: 5,
    importRows: 50_000,
    importBytes: 10 * 1024 * 1024,
    importPreviewRows: 50,
    templatesPerCompany: 200,
    campaignPeople: 200_000,
    /** People in one send from the panel. More is a campaign. */
    sendPeople: 50,
    /** Lines of one pasted table, each a message of its own. */
    tableRows: 100,
    /** How many days before it leaves a message can be handed over. Its credits are held until then. */
    sendAheadDays: 60,
    keysPerCompany: 10,
    webhooksPerCompany: 5,
    /** Purchases that wait for a payment at the same time. */
    waitingPurchases: 3,
    /** Requests with one live key. */
    apiRequestsPerMinute: 600,
    /** Requests with one test key, the documentation's console included. */
    apiTestRequestsPerMinute: 60,
    apiPageSize: 100,
    /** Days the log of API calls is kept. */
    callLogDays: 30,
    formsPerCompany: 50,
    formPlaces: 200,
    formTitleLength: 80,
    formIntroLength: 300,
    formQuestions: 5,
    formQuestionLength: 150,
    formOptions: 10,
    formOptionLength: 60,
    /** The longest short answer. */
    formAnswerLength: 500,
    /** The most codes one form may be allowed in a day. */
    formCodesPerDay: 2_000,
    countedUrlLength: 1_000,
    /** What a personal code gives, in words. */
    codeLabelLength: 60,
    /** Letters and digits of a personal code. */
    codeLength: 8,
    /** How far away a code's last day may be. */
    codeDays: 366,
    automationsPerCompany: 50,
    automationDaysBefore: 90,
    /** The longest period of statistics. */
    statisticsDays: 366,
    /** How far the forecast of the credits looks, today included. */
    forecastDays: 30,
});

/** What a contact holds beside the fields a company adds. Written `{firstName}` inside a text. */
export const SMS_TEXT_FIELDS = Object.freeze(['firstName', 'lastName'] as const);

/** The word in a marketing text that becomes that person's own stop link. Added at the end when a text has none. */
export const SMS_STOP_LINK_FIELD = 'stopLink';

/** The word in a campaign's text that becomes that person's own code, when the campaign gives codes. */
export const SMS_CODE_FIELD = 'code';

/** A key's first characters say what it is for, so a page can refuse a live one before it is ever sent. */
export const SMS_LIVE_KEY_PREFIX = 'tsn_live_';
export const SMS_TEST_KEY_PREFIX = 'tsn_test_';
