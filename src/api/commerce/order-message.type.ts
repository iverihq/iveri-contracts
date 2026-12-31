import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { OrderMessageKind } from './order-message-kind.enum.js';
import type { OrderMessageWay } from './order-message-way.enum.js';

/** Only the kinds a shop chooses a way for; every other goes by email. */
export type OrderMessageWays = Record<OrderMessageKind.SENT, OrderMessageWay>;

/** `GET /sms-settings`. Whether and how the shop writes to its shoppers by SMS. Off until the shop turns it on. */
export interface ShopSmsSettings {
    isOn: boolean;
    /** Kept while the switch is off, when everything goes by email. */
    ways: OrderMessageWays;
    /** Who hears that SMS stopped going out. Null: the address the shop's order alerts go to. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /sms-settings`. Saved whole. */
export interface SaveShopSmsSettingsRequest {
    isOn: boolean;
    ways: OrderMessageWays;
    alertEmail?: Nullable<string>;
}

/** One message about an order and what became of it. Holds no address, number or text. */
export interface OrderMessage {
    id: UUID;
    kind: OrderMessageKind;
    createdAt: IsoDateTime;
    /** Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when none was asked for, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /orders/:id/messages`. Newest first. */
export interface OrderMessages {
    items: OrderMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}
