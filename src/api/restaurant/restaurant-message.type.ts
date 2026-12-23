import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { RestaurantMessageKind } from './restaurant-message-kind.enum.js';
import type { RestaurantMessageWay } from './restaurant-message-way.enum.js';

export type RestaurantMessageWays = Record<RestaurantMessageKind, RestaurantMessageWay>;

/** `GET /sms-settings`. Whether and how the restaurant writes to its diners by SMS. Off until the restaurant turns it on. */
export interface RestaurantSmsSettings {
    isOn: boolean;
    /** Kept while the switch is off, when a reminder goes by email and nothing is sent about a ready order. */
    ways: RestaurantMessageWays;
    /** Who hears that SMS stopped going out. Null: the restaurant's public email. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /sms-settings`. Saved whole. */
export interface SaveRestaurantSmsSettingsRequest {
    isOn: boolean;
    ways: RestaurantMessageWays;
    alertEmail?: Nullable<string>;
}

/** One message about a booking or an order and what became of it. Holds no address, number or text. */
export interface RestaurantDinerMessage {
    id: UUID;
    kind: RestaurantMessageKind;
    createdAt: IsoDateTime;
    /** Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when none was asked for, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /reservations/:id/messages` and `GET /orders/:id/messages`. Newest first. */
export interface RestaurantDinerMessages {
    items: RestaurantDinerMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}
