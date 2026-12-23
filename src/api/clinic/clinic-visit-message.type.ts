import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationDeliveryStatus } from '../notification/notification-delivery-status.enum.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

import type { ClinicVisitMessageKind } from './clinic-visit-message-kind.enum.js';
import type { ClinicVisitMessageWay } from './clinic-visit-message-way.enum.js';

/** The messages a clinic may send by SMS. */
export type ClinicSmsMessageKind =
    ClinicVisitMessageKind.REMINDER | ClinicVisitMessageKind.MOVED | ClinicVisitMessageKind.CANCELLED;

export type ClinicVisitMessageWays = Record<ClinicSmsMessageKind, ClinicVisitMessageWay>;

/** `GET /sms-settings`. Whether and how the clinic writes to its clients by SMS. Off until the clinic turns it on. */
export interface ClinicSmsSettings {
    isOn: boolean;
    /** Kept while the switch is off, when everything goes by email. */
    ways: ClinicVisitMessageWays;
    /** Who hears that SMS stopped going out. Null: the clinic's public email. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /sms-settings`. Saved whole. */
export interface SaveClinicSmsSettingsRequest {
    isOn: boolean;
    ways: ClinicVisitMessageWays;
    alertEmail?: Nullable<string>;
}

/** One message about a visit and what became of it. Holds no address, number or text. */
export interface ClinicVisitMessage {
    id: UUID;
    kind: ClinicVisitMessageKind;
    createdAt: IsoDateTime;
    /** Null when none was sent, or when nobody could say just now. */
    email: Nullable<NotificationDeliveryStatus>;
    /** Null when none was asked for, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /appointments/:id/messages`. Newest first. */
export interface ClinicVisitMessages {
    items: ClinicVisitMessage[];
    /** False when what became of them could not be asked: the messages are listed without it. */
    isOutcomeKnown: boolean;
}
