import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { FinanceCrmClientMessageKind } from './finance-crm-client-message-kind.enum.js';
import type { FinanceCrmClientMessageWay } from './finance-crm-client-message-way.enum.js';

/** The messages a firm may send by SMS. None says what the papers are, what was filed or what is to be paid. */
export type FinanceCrmSmsMessageKind =
    | FinanceCrmClientMessageKind.ASKED
    | FinanceCrmClientMessageKind.REMINDER
    | FinanceCrmClientMessageKind.FILED
    | FinanceCrmClientMessageKind.ASK_ANSWERED;

export type FinanceCrmClientMessageWays = Record<FinanceCrmSmsMessageKind, FinanceCrmClientMessageWay>;

/** `GET /sms-settings`. Whether and how the firm writes to its clients' people by SMS. Off until the firm turns it on. */
export interface FinanceCrmSmsSettings {
    isOn: boolean;
    /** Kept while the switch is off, when everything goes by email. */
    ways: FinanceCrmClientMessageWays;
    /** Who hears that SMS stopped going out. Null: nobody does, and only the settings page says so. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /sms-settings`. Saved whole. */
export interface SaveFinanceCrmSmsSettingsRequest {
    isOn: boolean;
    ways: FinanceCrmClientMessageWays;
    alertEmail?: Nullable<string>;
}

/** One message to one of a client's people and what became of it. Holds no address, number or text. */
export interface FinanceCrmClientMessage {
    id: UUID;
    kind: FinanceCrmClientMessageKind;
    contactId: UUID;
    contactName: string;
    createdAt: IsoDateTime;
    /** Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when none was asked for, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /clients/:id/messages`. The latest ones, newest first. */
export interface FinanceCrmClientMessages {
    items: FinanceCrmClientMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}
