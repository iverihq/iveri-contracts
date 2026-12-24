/** The numbers `iveri-messaging-api` holds everybody to, here so that a form and the documentation read the same ones. */
export const MESSAGING_LIMITS = Object.freeze({
    /** The longest text, in parts. */
    textParts: 6,
    /** The most messages one request hands over. */
    batchSize: 1_000,
    /** The most numbers one `POST /messages/reach` or `POST /suppressions/check` asks about. */
    reachNumbers: 10_000,
    /** The longest period `GET /messages/statistics` answers, in days. */
    statisticsDays: 366,
    statisticsReferences: 200,
    senderNameMinLength: 2,
    senderNameMaxLength: 11,
    /** The most names a company holds or waits for. */
    senderNamesPerCompany: 10,
    idempotencyKeyLength: 200,
    referenceLength: 120,
    otpDigits: 6,
    otpAttempts: 5,
    otpSeconds: 300,
    /** Codes to one number. */
    otpPerNumberPerMinute: 1,
    otpPerNumberPerHour: 5,
    /** Marketing leaves from this hour in Tbilisi, and stops before the second one. */
    marketingFromHour: 10,
    marketingUntilHour: 21,
});

/**
 * How many characters fit in one part, and in each part of a longer text.
 *
 * One SMS carries 140 bytes, which is 1120 bits. A character of the GSM alphabet takes 7 of them, so 160 fit. Any
 * other, Georgian included, takes 16, so 70 fit.
 *
 * Each part of a longer text begins with a header of 6 bytes, by which the phone joins the parts again. 134 bytes are
 * left for the text, which hold 153 characters of 7 bits or 67 of 16.
 */
export const MESSAGING_PART_SIZE = Object.freeze({
    gsm: Object.freeze({ single: 160, multi: 153 }),
    unicode: Object.freeze({ single: 70, multi: 67 }),
});

/** Where marketing's allowed hours are counted. */
export const MESSAGING_TIME_ZONE = 'Asia/Tbilisi';

/**
 * The numbers a test message may name. Each always ends the same way, so a developer can see every outcome. A test
 * message is never handed to an operator, so nobody receives it.
 */
export const MESSAGING_TEST_RECIPIENTS = Object.freeze({
    delivered: '+995500000001',
    undelivered: '+995500000002',
    expired: '+995500000003',
    failed: '+995500000004',
});
