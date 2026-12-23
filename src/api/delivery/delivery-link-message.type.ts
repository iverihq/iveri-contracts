import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { DeliveryMessageWay } from './delivery-message-way.enum.js';

/** `GET /company/sms-settings`. Whether senders may have the link to a parcel sent by SMS. Off until the company turns it on. */
export interface DeliverySmsSettings {
    isOn: boolean;
    /** Kept while the switch is off, when a link goes by email alone. */
    way: DeliveryMessageWay;
    /** Who hears that SMS stopped going out. Null: nobody is written to, and only the settings say it. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /company/sms-settings`. Saved whole. */
export interface SaveDeliverySmsSettingsRequest {
    isOn: boolean;
    way: DeliveryMessageWay;
    alertEmail?: Nullable<string>;
}

/**
 * `POST /jobs/:jobId/tracking-link/messages`: the sender has the link sent to whoever is waiting for the parcel, making the
 * link when there is none. At least one of the two; a number counts only while the company sends SMS.
 */
export interface SendDeliveryLinkRequest {
    phoneNumber?: Nullable<string>;
    emailAddress?: Nullable<string>;
    /** The language to write in: `en`, `ru` or `ka`. */
    localeCode: string;
}

/** One time the link was sent and what became of it. Holds no address, number, text or link. */
export interface DeliveryLinkMessage {
    id: UUID;
    createdAt: IsoDateTime;
    /** Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when none was asked for, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /company/jobs/:jobId/link-messages`. Newest first. */
export interface DeliveryLinkMessages {
    items: DeliveryLinkMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}

/** `GET /jobs/:jobId/tracking-link/messages`: the same for the sender, with what they may still do. */
export interface DeliverySenderLinkMessages extends DeliveryLinkMessages {
    /** Whether a phone number may be given. */
    isSmsOffered: boolean;
    /** Whether an email address may be given. False where this deployment sends no email. */
    isEmailOffered: boolean;
    /** How many more times the link may be sent. */
    left: number;
}
