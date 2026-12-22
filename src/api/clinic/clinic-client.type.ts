import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicSpokenLanguage } from './clinic-spoken-language.enum.js';

/** Somebody the clinic treats. They need no account to be booked by reception. */
export interface ClinicClient {
    id: UUID;
    firstName: string;
    lastName: string;
    phone: string;
    email: Nullable<string>;
    /**
     * When the address in `email` was shown to belong to this client. Null means nothing is sent to
     * it: anybody can register with an address that is not theirs, and a booking email carries a
     * treatment name.
     */
    emailConfirmedAt: Nullable<IsoDateTime>;
    /**
     * Until when this client cannot book online after repeated no-shows, under the clinic's own rule; null when they
     * can (and always null while the rule is off). Reception is not held to it.
     */
    bookingPausedUntil: Nullable<IsoDateTime>;
    /** Whether this client may be emailed when it is time to come back. The client turns it off, or reception for them. */
    returnRemindersEnabled: boolean;
    /** The language they want to be spoken to in at the clinic, or `null` when they asked for none. */
    preferredLanguage: Nullable<ClinicSpokenLanguage>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateClinicClientRequest {
    firstName: string;
    lastName: string;
    phone: string;
    email?: Nullable<string>;
    preferredLanguage?: Nullable<ClinicSpokenLanguage>;
}

export interface UpdateClinicClientRequest {
    firstName?: string;
    lastName?: string;
    phone?: string;
    email?: Nullable<string>;
    preferredLanguage?: Nullable<ClinicSpokenLanguage>;
    returnRemindersEnabled?: boolean;
}
