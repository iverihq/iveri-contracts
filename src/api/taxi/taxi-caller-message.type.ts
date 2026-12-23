import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { NotificationSmsOutcome, NotificationSmsReadiness } from '../notification/notification-sms.type.js';

/** How many texts one ride's caller may be sent, the one that goes by itself included. */
export const TAXI_CALLER_MESSAGES_MAX = 3;

/**
 * `GET /company/sms-settings`. Whether somebody the company booked a ride for by phone is sent a text with the link to
 * follow it once a driver is on the way. Off until the company turns it on, because every text costs it a credit.
 */
export interface TaxiSmsSettings {
    isOn: boolean;
    /** Who hears that SMS stopped going out. Null: nobody is written to, and only the settings say it. */
    alertEmail: Nullable<string>;
    /** Null when nobody could say just now. */
    readiness: Nullable<NotificationSmsReadiness>;
}

/** `PUT /company/sms-settings`. Saved whole. */
export interface SaveTaxiSmsSettingsRequest {
    isOn: boolean;
    alertEmail?: Nullable<string>;
}

/** One text to a caller and what became of it. Holds no number, text or link. */
export interface TaxiCallerMessage {
    id: UUID;
    createdAt: IsoDateTime;
    /** Null while it waits to be handed over, or when nobody could say just now. */
    sms: Nullable<NotificationSmsOutcome>;
}

/** `GET /company/rides/:rideId/caller-messages`, for a ride the company booked. `POST` to it sends the link once more. */
export interface TaxiCallerMessages {
    /** Newest first. */
    items: TaxiCallerMessage[];
    /** False when what became of them could not be asked: the texts are listed without it. */
    isOutcomeKnown: boolean;
    /** Whether a text can be sent now: SMS is on, the number is a mobile, a driver is on the way and there are texts left. */
    canSend: boolean;
    /** How many more texts this caller may be sent. */
    left: number;
}
