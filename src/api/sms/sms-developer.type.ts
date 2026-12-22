import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingFailure } from '../messaging/messaging-failure.enum.js';
import type { MessagingMessageStatus } from '../messaging/messaging-message.enum.js';

export enum SmsApiKeyMode {
    LIVE = 'live',
    /** Sends to nobody and costs nothing. */
    TEST = 'test',
}

export interface SmsApiKey {
    id: UUID;
    name: string;
    mode: SmsApiKeyMode;
    /** The first characters, to tell keys apart. Never enough to use one. */
    start: string;
    /** The most credits it may spend in one day in Tbilisi. Null for no limit of its own. */
    dailyCreditLimit: Nullable<number>;
    spentToday: number;
    lastUsedAt: Nullable<IsoDateTime>;
    stoppedAt: Nullable<IsoDateTime>;
    createdByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

export interface SmsApiKeys {
    items: SmsApiKey[];
}

/** `POST /developer/keys`. */
export interface CreateSmsApiKeyRequest {
    name: string;
    mode: SmsApiKeyMode;
    dailyCreditLimit?: Nullable<number>;
}

/** The only answer that holds the key. It is kept as a hash. */
export interface CreatedSmsApiKey extends SmsApiKey {
    key: string;
}

/** `PATCH /developer/keys/:id`. */
export interface UpdateSmsApiKeyRequest {
    name?: string;
    dailyCreditLimit?: Nullable<number>;
}

/** What a company's server can be told about. */
export enum SmsWebhookEvent {
    MESSAGE_DELIVERED = 'message.delivered',
    MESSAGE_UNDELIVERED = 'message.undelivered',
    MESSAGE_EXPIRED = 'message.expired',
    MESSAGE_FAILED = 'message.failed',
    /** Somebody stopped the company's marketing. */
    CONTACT_STOPPED = 'contact.stopped',
    SENDER_NAME_APPROVED = 'sender-name.approved',
    SENDER_NAME_REFUSED = 'sender-name.refused',
}

export interface SmsWebhook {
    id: UUID;
    url: string;
    events: SmsWebhookEvent[];
    /** Hears about messages of test keys too. */
    includesTest: boolean;
    isActive: boolean;
    /** Until when the replaced secret still signs beside the new one. */
    previousSecretExpiresAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

export interface SmsWebhooks {
    items: SmsWebhook[];
}

/** `POST /developer/webhooks`. */
export interface CreateSmsWebhookRequest {
    url: string;
    events: SmsWebhookEvent[];
    includesTest?: boolean;
}

/** `PATCH /developer/webhooks/:id`. The address is fixed: a new address is a new webhook. */
export interface UpdateSmsWebhookRequest {
    events?: SmsWebhookEvent[];
    includesTest?: boolean;
    isActive?: boolean;
}

/** `POST /developer/webhooks` and `…/rotate-secret`: the only answers that hold the secret. */
export interface CreatedSmsWebhook extends SmsWebhook {
    /** `whsec_` and 32 random bytes in base64url: the HMAC key of `Tsnoba-Signature`. */
    signingSecret: string;
}

export enum SmsWebhookDeliveryStatus {
    PENDING = 'pending',
    IN_FLIGHT = 'in-flight',
    DELIVERED = 'delivered',
    /** Every attempt failed. It can be sent again. */
    DEAD_LETTERED = 'dead-lettered',
    CANCELLED = 'cancelled',
}

export interface SmsWebhookDelivery {
    id: UUID;
    eventId: Nullable<string>;
    event: Nullable<SmsWebhookEvent>;
    status: SmsWebhookDeliveryStatus;
    attemptCount: number;
    maxAttempts: number;
    nextAttemptAt: Nullable<IsoDateTime>;
    lastResponseStatus: Nullable<number>;
    lastError: Nullable<string>;
    createdAt: IsoDateTime;
}

export type SmsWebhookDeliveriesPage = CursorPage<SmsWebhookDelivery>;

/**
 * The body of every webhook, signed `Tsnoba-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>">`, with a
 * second `v1=` while a rotation overlaps. `id` is the same on every retry, so a server that has seen it answers 200 and
 * does nothing.
 */
export interface SmsWebhookPayload<TType extends SmsWebhookEvent = SmsWebhookEvent, TData = unknown> {
    id: UUID;
    type: TType;
    createdAt: IsoDateTime;
    isTest: boolean;
    data: TData;
}

/** `message.*`. */
export interface SmsWebhookMessageData {
    messageId: UUID;
    reference: Nullable<string>;
    status: MessagingMessageStatus;
    failureCode: Nullable<MessagingFailure>;
}

/** `contact.stopped`. The company knows this person's number already. */
export interface SmsWebhookContactStoppedData {
    number: string;
    stoppedAt: IsoDateTime;
}

/** `sender-name.*`. */
export interface SmsWebhookSenderNameData {
    name: string;
    reason: Nullable<string>;
}

/** One call to the public API. Holds no number, no text and no code. */
export interface SmsApiCall {
    id: UUID;
    keyId: UUID;
    keyName: string;
    mode: SmsApiKeyMode;
    method: string;
    /** The route, never the address as it was called: `/v1/messages/:id`. */
    route: string;
    statusCode: number;
    /** The stable word of the error, when there was one. */
    errorCode: Nullable<string>;
    durationMs: number;
    requestId: string;
    createdAt: IsoDateTime;
}

/** `GET /developer/calls`. Newest first. */
export type SmsApiCallsPage = CursorPage<SmsApiCall>;
