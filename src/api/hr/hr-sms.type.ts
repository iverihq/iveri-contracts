import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { HrSmsMessageKind } from './hr-sms-message-kind.enum.js';
import type { HrSmsWay } from './hr-sms-way.enum.js';

export type HrSmsWays = Record<HrSmsMessageKind, HrSmsWay>;

/** `GET /sms-settings`. Whether and how the company's HR writes to people by SMS. Off until the company turns it on. */
export interface HrSmsSettings {
    isOn: boolean;
    /** Kept while the switch is off, when everything goes by email. */
    ways: HrSmsWays;
    /** Who hears, once, that SMS stopped going out. Null: nobody does. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /sms-settings`. Saved whole. */
export interface SaveHrSmsSettingsRequest {
    isOn: boolean;
    ways: HrSmsWays;
    alertEmail?: Nullable<string>;
}

/** One message that was to go by SMS, and what became of it. Holds no address, number or text. */
export interface HrSmsMessage {
    id: UUID;
    kind: HrSmsMessageKind;
    /** Whom it was for. Null once an applicant's details were removed, or for a reader who may not see applicants. */
    personName: Nullable<string>;
    createdAt: IsoDateTime;
    /** Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /sms-settings/messages`. The latest, newest first, at most `HR_SMS_MESSAGES_SHOWN`. */
export interface HrSmsMessages {
    items: HrSmsMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}

/** How many of the latest messages the settings show. */
export const HR_SMS_MESSAGES_SHOWN = 20;
