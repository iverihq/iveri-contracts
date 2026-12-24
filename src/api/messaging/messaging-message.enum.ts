/** Why a message is sent. The sender chooses it, and `iveri-messaging-api` holds the message to that kind's rules. */
export enum MessagingMessageKind {
    /** A one-time code. First in line. Made only by the code routes, never as free text. */
    OTP = 'otp',
    /** Something the person expects: a visit tomorrow, a parcel that arrived. Never used to sell. */
    TRANSACTIONAL = 'transactional',
    /** An advert. Needs consent, the stop list, a way to stop inside the text, and allowed hours. */
    MARKETING = 'marketing',
}

/** Where a message is. A credit is spent when an operator accepts it (`sent`) and comes back only when one refused it. */
export enum MessagingMessageStatus {
    QUEUED = 'queued',
    /** Handed to the operator, whose answer is not written down yet. */
    SENDING = 'sending',
    /** The operator accepted it. */
    SENT = 'sent',
    DELIVERED = 'delivered',
    /** The operator accepted it and later said it did not arrive. The credit stays spent. */
    UNDELIVERED = 'undelivered',
    /** Nobody said what happened in time, after `sent` or `unknown`. The credit is spent. */
    EXPIRED = 'expired',
    /** The operator refused it. The credit came back. */
    FAILED = 'failed',
    /** The operator did not answer, so it may have been sent. Never repeated by itself. The credit stays held until a report
     * settles it, or until it becomes `expired`. */
    UNKNOWN = 'unknown',
    /** The person is on the company's stop list. Never sent and never charged. */
    SUPPRESSED = 'suppressed',
    /** Somebody stopped it before it left. Never charged. */
    CANCELLED = 'cancelled',
}

/** The statuses nothing changes any more. `unknown` is not one: a late report still settles it. */
export const MESSAGING_FINAL_STATUSES: readonly MessagingMessageStatus[] = Object.freeze([
    MessagingMessageStatus.DELIVERED,
    MessagingMessageStatus.UNDELIVERED,
    MessagingMessageStatus.EXPIRED,
    MessagingMessageStatus.FAILED,
    MessagingMessageStatus.SUPPRESSED,
    MessagingMessageStatus.CANCELLED,
]);

/** The statuses a company paid for. */
export const MESSAGING_CHARGED_STATUSES: readonly MessagingMessageStatus[] = Object.freeze([
    MessagingMessageStatus.SENT,
    MessagingMessageStatus.DELIVERED,
    MessagingMessageStatus.UNDELIVERED,
    MessagingMessageStatus.EXPIRED,
]);

/** The alphabet a text is sent in, which decides how much fits in one part. */
export enum MessagingTextEncoding {
    /** GSM 03.38, 7 bits a character: 160 in one part, 153 in each part of a longer text. */
    GSM = 'gsm',
    /** Any other letter, Georgian included, 16 bits a character: 70 in one part, 67 in each part of a longer text. */
    UNICODE = 'unicode',
}
