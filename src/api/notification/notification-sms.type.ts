import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { MessagingMessageKind } from '../messaging/messaging-message.enum.js';

import type { NotificationChannel } from './notification-channel.enum.js';
import type { NotificationDeliveryStatus } from './notification-delivery-status.enum.js';
import type { NotificationSmsMode } from './notification-sms-mode.enum.js';
import type { NotificationSmsProblem } from './notification-sms-problem.enum.js';
import type { NotificationSmsState } from './notification-sms-state.enum.js';

/** The SMS a template can send. Its text is written for SMS and is never the email cut short. */
export interface NotificationTemplateSms {
    messageKey: string;
    /** Only what the person expects. Adverts go through Tsnoba, which holds the record that they agreed. */
    kind: MessagingMessageKind.TRANSACTIONAL;
    /** What the text needs. Asked for only when a submission wants the SMS. */
    requiredVariables: string[];
}

/** Whom to tell in the company, once, when its messages stop going out by SMS. */
export interface NotificationCompanyContact {
    emailAddress: string;
    localeCode?: Nullable<string>;
    /** As the company calls itself. */
    companyName: string;
}

/** The part of a submission that asks for an SMS. */
export interface SubmitNotificationSms {
    mode: NotificationSmsMode;
    /** Left out, nobody in the company is written to; the readiness still says what is wrong. */
    companyContact?: Nullable<NotificationCompanyContact>;
    /**
     * The last moment the SMS is of use, such as the start of the visit it reminds of. Passed, it ends as
     * `NotificationSmsProblem.TOO_LATE`, costs nothing, and no email takes its place.
     */
    sendBy?: Nullable<IsoDateTime>;
}

/** What became of the SMS of one delivery. */
export interface NotificationSmsOutcome {
    state: NotificationSmsState;
    /** Set exactly when `state` is `refused`. */
    problem: Nullable<NotificationSmsProblem>;
    /** When its last state was reached. */
    changedAt: IsoDateTime;
}

/**
 * `POST /notifications/outcomes`: what became of notifications this caller submitted, by their idempotency keys. Asked
 * under the same permission as submitting them, `tenantId` included.
 */
export interface FindNotificationOutcomesRequest {
    tenantId?: UUID;
    /** At most `NOTIFICATION_OUTCOMES_MAX_KEYS`. */
    idempotencyKeys: string[];
}

export interface NotificationOutcomeDelivery {
    channel: NotificationChannel;
    status: NotificationDeliveryStatus;
    sentAt: Nullable<IsoDateTime>;
    /** Null on every channel but `sms`. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** Names no person and holds no text. */
export interface NotificationOutcome {
    idempotencyKey: string;
    createdAt: IsoDateTime;
    /** One per channel, the email that took the place of an SMS included. */
    deliveries: NotificationOutcomeDelivery[];
}

/** A key that is not known, or is past its retention, is left out. */
export interface NotificationOutcomes {
    items: NotificationOutcome[];
}

/**
 * `GET /sms/readiness?tenantId=`: whether a company can send by SMS now. Asked under the same permission as submitting a
 * notification.
 */
export interface NotificationSmsReadiness {
    isReady: boolean;
    /** What is in the way first; null when it is ready. */
    problem: Nullable<NotificationSmsProblem>;
    /** The name people see. Null without an approved one. */
    senderName: Nullable<string>;
    /** Null when it could not be read. */
    availableCredits: Nullable<number>;
    /** Where the company buys credits and asks for a name. */
    panelUrl: string;
}
