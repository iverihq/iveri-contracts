import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { GymMessageKind } from './gym-message-kind.enum.js';
import type { GymMessageWay } from './gym-message-way.enum.js';

export type GymMessageWays = Record<GymMessageKind, GymMessageWay>;

/** `GET /sms-settings`. Whether and how the gym writes to its members by SMS. Off until the gym turns it on. */
export interface GymSmsSettings {
    isOn: boolean;
    /** Kept while the switch is off, when everything goes by email. */
    ways: GymMessageWays;
    /** Who hears that SMS stopped going out. Null: the gym's public email. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /sms-settings`. Saved whole. */
export interface SaveGymSmsSettingsRequest {
    isOn: boolean;
    ways: GymMessageWays;
    alertEmail?: Nullable<string>;
}

/** One message to a member and what became of it. Holds no address, number or text. */
export interface GymMemberMessage {
    id: UUID;
    kind: GymMessageKind;
    createdAt: IsoDateTime;
    /** Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when none was asked for, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /members/:id/messages`. Newest first. */
export interface GymMemberMessages {
    items: GymMemberMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}
