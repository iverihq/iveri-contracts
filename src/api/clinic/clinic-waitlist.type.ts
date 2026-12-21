import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicWaitlistStatus } from './clinic-waitlist-status.enum.js';
import type { ClinicWaitlistTimeOfDay } from './clinic-waitlist-time-of-day.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/**
 * A client's request for an earlier time: one treatment at one branch, on any day from `fromDate` to `toDate` (the
 * branch's calendar days, both included), perhaps with one specialist and in one part of the day. Nobody is emailed;
 * reception sees it and calls when a time frees.
 */
export interface MyClinicWaitlistEntry {
    id: UUID;
    locationId: UUID;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    /** The options asked for, which decide how long the visit is. */
    optionIds: UUID[];
    optionNames: LocalizedText[];
    /** `null` when any specialist who does the treatment will do. */
    staffMemberId: Nullable<UUID>;
    specialistName: Nullable<string>;
    /** `YYYY-MM-DD` in the branch's zone. */
    fromDate: string;
    /** `YYYY-MM-DD` in the branch's zone, at most `CLINIC_WAITLIST_MAX_SPAN_DAYS` days after `fromDate`, inclusive. */
    toDate: string;
    timeOfDay: ClinicWaitlistTimeOfDay;
    note: Nullable<string>;
    status: ClinicWaitlistStatus;
    createdAt: IsoDateTime;
}

/** A time that is free now and fits a waiting request, as reception's list offers it. */
export interface ClinicWaitlistFreeTime {
    startsAt: IsoDateTime;
    staffMemberId: UUID;
    specialistName: string;
}

/** Reception's view of a request, with whom to call and the earliest time that would suit them now. */
export interface ClinicWaitlistEntry extends MyClinicWaitlistEntry {
    clientId: UUID;
    clientName: string;
    clientPhone: string;
    /**
     * The earliest time free now that fits the request (its days, part of the day and specialist), or `null` when none
     * does. Worked out when the list is read; somebody else may take it a moment later.
     */
    firstFreeTime: Nullable<ClinicWaitlistFreeTime>;
    /** When reception closed it or the client withdrew it. */
    closedAt: Nullable<IsoDateTime>;
}

export interface JoinMyClinicWaitlistRequest {
    locationId: UUID;
    treatmentId: UUID;
    optionIds: UUID[];
    staffMemberId?: Nullable<UUID>;
    fromDate: string;
    toDate: string;
    timeOfDay: ClinicWaitlistTimeOfDay;
    note?: Nullable<string>;
}
