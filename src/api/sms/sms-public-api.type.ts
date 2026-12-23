import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingFailure } from '../messaging/messaging-failure.enum.js';
import type { MessagingMessageKind, MessagingMessageStatus } from '../messaging/messaging-message.enum.js';
import type { MessagingTextEncoding } from '../messaging/messaging-message.enum.js';
import type { MessagingOtpStatus } from '../messaging/messaging-otp-status.enum.js';
import type { MessagingSenderNameState } from '../messaging/messaging-sender-name.enum.js';

/** The header a key is sent in: `Authorization: Bearer tsn_test_…`. Never in an address, where servers log it. */
export const SMS_API_KEY_HEADER = 'authorization';

/** Every error the public API answers with, as `error.code`. The documentation's table is made from this list. */
export enum SmsApiErrorCode {
    KEY_MISSING = 'key_missing',
    KEY_INVALID = 'key_invalid',
    KEY_STOPPED = 'key_stopped',
    /** A key was sent inside the address. It should be replaced, because servers log addresses. */
    KEY_IN_ADDRESS = 'key_in_address',
    /** A live key on a page that takes only test keys. */
    TEST_KEY_NEEDED = 'test_key_needed',
    REQUEST_INVALID = 'request_invalid',
    NOT_FOUND = 'not_found',
    IDEMPOTENCY_KEY_MISSING = 'idempotency_key_missing',
    IDEMPOTENCY_KEY_REUSED = 'idempotency_key_reused',
    NUMBER_INVALID = 'number_invalid',
    NUMBER_FOREIGN = 'number_foreign',
    OPERATOR_NOT_REACHED = 'operator_not_reached',
    TEST_NUMBER_NEEDED = 'test_number_needed',
    TEXT_TOO_LONG = 'text_too_long',
    CODE_AS_TEXT = 'code_as_text',
    SENDER_NAME_NEEDED = 'sender_name_needed',
    SENDER_NAME_NOT_APPROVED = 'sender_name_not_approved',
    CONSENT_MISSING = 'consent_missing',
    /** Marketing to somebody who stopped it. */
    NUMBER_STOPPED = 'number_stopped',
    NOT_ENOUGH_CREDITS = 'not_enough_credits',
    DAILY_LIMIT_REACHED = 'daily_limit_reached',
    BATCH_TOO_LARGE = 'batch_too_large',
    TOO_MANY_CODES = 'too_many_codes',
    CODE_WRONG = 'code_wrong',
    CODE_EXPIRED = 'code_expired',
    CODE_LOCKED = 'code_locked',
    CODE_USED = 'code_used',
    COMPANY_SUSPENDED = 'company_suspended',
    RATE_LIMITED = 'rate_limited',
    /** Something of ours is not answering. Safe to repeat with the same idempotency key. */
    TEMPORARILY_UNAVAILABLE = 'temporarily_unavailable',
    INTERNAL_ERROR = 'internal_error',
}

export interface SmsApiError {
    error: {
        code: SmsApiErrorCode;
        /** What went wrong and what to do, in English. */
        message: string;
        /** The field of the request it is about. */
        field: Nullable<string>;
        /** Whole seconds to wait, when waiting helps. */
        retryAfterSeconds: Nullable<number>;
        requestId: string;
    };
}

/** `POST /v1/messages`, with `Idempotency-Key`. */
export interface SmsApiSendMessageRequest {
    to: string;
    text: string;
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    /** An approved sender name. Omitted, the company's default. */
    from?: string;
    /** The caller's own words, to find messages by later. */
    reference?: string;
    /** Marketing only: that this person agreed. */
    hasConsent?: boolean;
}

export interface SmsApiMessage {
    id: UUID;
    to: Nullable<string>;
    from: Nullable<string>;
    kind: MessagingMessageKind;
    status: MessagingMessageStatus;
    reference: Nullable<string>;
    parts: number;
    isTest: boolean;
    failureCode: Nullable<MessagingFailure>;
    createdAt: IsoDateTime;
    sentAt: Nullable<IsoDateTime>;
    finishedAt: Nullable<IsoDateTime>;
}

/** `POST /v1/messages/batch`, with `Idempotency-Key`. */
export interface SmsApiBatchRequest {
    kind: MessagingMessageKind.TRANSACTIONAL | MessagingMessageKind.MARKETING;
    from?: string;
    reference?: string;
    messages: { to: string; text: string; hasConsent?: boolean }[];
}

/** In the order they were asked. Each is either taken or refused; one refusal stops nothing else. */
export interface SmsApiBatchAnswer {
    acceptedCount: number;
    refusedCount: number;
    results: { index: number; message: Nullable<SmsApiMessage>; errorCode: Nullable<SmsApiErrorCode> }[];
}

/** `GET /v1/messages?reference=&status=&after=&limit=`. Newest first. */
export interface SmsApiMessageList {
    items: SmsApiMessage[];
    /** Send it back as `after`. Null at the end. */
    next: Nullable<string>;
}

/** `POST /v1/otp`, with `Idempotency-Key`. */
export interface SmsApiCreateOtpRequest {
    to: string;
    locale?: 'ka' | 'en' | 'ru';
    from?: string;
}

export interface SmsApiOtp {
    id: UUID;
    status: MessagingOtpStatus;
    attemptsLeft: number;
    expiresAt: IsoDateTime;
    isTest: boolean;
}

/** `POST /v1/otp/:id/verify`. */
export interface SmsApiVerifyOtpRequest {
    code: string;
}

/** `GET /v1/balance`. */
export interface SmsApiBalance {
    available: number;
    held: number;
}

/** `GET /v1/sender-names`. */
export interface SmsApiSenderNames {
    items: { name: string; state: MessagingSenderNameState; isDefault: boolean }[];
}

/** `POST /v1/estimate`. Sends nothing and costs nothing. */
export interface SmsApiEstimateRequest {
    text: string;
    recipientCount?: number;
}

export interface SmsApiEstimate {
    encoding: MessagingTextEncoding;
    characters: number;
    charactersLeft: number;
    parts: number;
    credits: number;
}
