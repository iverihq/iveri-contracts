import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { DealerClientMessageKind } from './dealer-client-message-kind.enum.js';

/** The messages sent by themselves when a car reaches a stage. */
export type DealerStageMessageKind = DealerClientMessageKind.CAR_ARRIVED | DealerClientMessageKind.CAR_READY;

/**
 * `GET /sms-settings`. Whether the dealer writes to its clients by SMS. Off until it turns it on, and then **nothing is
 * sent at all**, neither an SMS nor an email.
 */
export interface DealerSmsSettings {
    isOn: boolean;
    /** Which stages are told by themselves. Kept while the switch is off. */
    stages: Record<DealerStageMessageKind, boolean>;
    /** Who hears that SMS stopped going out. Null: the email of the dealer's public site. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /sms-settings`. Saved whole. Turning it on without a company name is refused with `company-name-missing`. */
export interface SaveDealerSmsSettingsRequest {
    isOn: boolean;
    stages: Record<DealerStageMessageKind, boolean>;
    alertEmail?: Nullable<string>;
}

/** One message about a car and what became of it. Holds no address, number or text. */
export interface DealerClientMessage {
    id: UUID;
    kind: DealerClientMessageKind;
    createdAt: IsoDateTime;
    /**
     * Not sent yet. A message about a stage waits some minutes, and moving the car back in that time drops it. Once it is
     * false, a message with neither `sms` nor `email` could not be sent.
     */
    isWaiting: boolean;
    /** It goes by email only when the SMS cannot. Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when none was asked for, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/**
 * `GET /cars/:carId/messages`, newest first. `POST /cars/:carId/messages/link` sends the client the car's private page and
 * answers the same list; it is refused with `messages-off`, `client-unreachable` or `no-follow-link`.
 */
export interface DealerClientMessages {
    items: DealerClientMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}
