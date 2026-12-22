import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicMoveRequestStatus } from './clinic-move-request-status.enum.js';
import type { ClinicMoveOption } from './clinic-move-request.type.js';
import type { ClinicWaitlistTimeOfDay } from './clinic-waitlist-time-of-day.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/**
 * A client who has a visit and would come sooner if a time came free. The visit stays as booked until they choose another
 * time, and the wish ends by itself when the visit is moved, cancelled, checked in or begins.
 */
export interface ClinicEarlierWish {
    /** The first day that suits them, `YYYY-MM-DD` in the branch's zone. */
    fromDate: string;
    timeOfDay: ClinicWaitlistTimeOfDay;
    /** Whether only the visit's own specialist will do. */
    onlyThisSpecialist: boolean;
    /** When it was last saved. */
    askedAt: IsoDateTime;
}

/** `PUT /me/appointments/:id/earlier-wish` and `PUT /appointments/:id/earlier-wish`. Saving again replaces it. */
export interface SaveClinicEarlierWishRequest {
    /** From today to the day of the visit, on the branch's calendar. */
    fromDate: string;
    timeOfDay: ClinicWaitlistTimeOfDay;
    onlyThisSpecialist: boolean;
}

/** `GET /earlier-wishes?locationId=`: one client who would come sooner, as reception reads it. */
export interface ClinicEarlierWishEntry {
    appointmentId: UUID;
    locationId: UUID;
    clientId: UUID;
    clientName: string;
    clientPhone: string;
    /** Whether the client has a confirmed address, so an offer is emailed. When they have none, somebody calls. */
    canBeEmailed: boolean;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    /** When and with whom the visit is now. */
    visitStartsAt: IsoDateTime;
    staffMemberId: UUID;
    specialistName: string;
    wish: ClinicEarlierWish;
    /**
     * The earliest times free now that fit, up to `CLINIC_MOVE_MAX_OPTIONS`, ready to be offered with
     * `PUT /appointments/:id/move-request`. Empty when none was found within `CLINIC_EARLIER_TIME_SEARCH_DAYS`; `null`
     * when nobody looked, because the list was too long to search for everybody.
     */
    freeTimes: Nullable<ClinicMoveOption[]>;
    /** `waiting` or `declined` when the client was already asked about this visit, otherwise `null`. */
    moveRequestStatus: Nullable<ClinicMoveRequestStatus>;
}
