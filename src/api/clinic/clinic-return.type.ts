import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ClinicReturnStatus } from './clinic-return-status.enum.js';
import type { LocalizedText } from './localized-text.type.js';

/**
 * When a client could come back for a treatment, as the client sees it. An invitation: nothing is booked, and it says
 * nothing about what the client needs.
 */
export interface MyClinicReturn {
    id: UUID;
    /** The branch they were at. They may book at any. */
    locationId: UUID;
    treatmentId: UUID;
    treatmentName: LocalizedText;
    lastVisitAt: IsoDateTime;
    /** `YYYY-MM-DD` on the branch's calendar. */
    returnOn: string;
    /** `planned` or `due`: one that is booked or closed is not listed. */
    status: ClinicReturnStatus;
    /** Whether the client can choose a time online. When they cannot, they call the clinic. */
    isBookableOnline: boolean;
}

/** `GET /me/returns`: what a client is invited back for, the soonest day first, and whether they are emailed about it. */
export interface MyClinicReturns {
    remindersEnabled: boolean;
    returns: MyClinicReturn[];
}

/** `PUT /me/returns/reminders`. Turning them off changes nothing in the account, only what is emailed. */
export interface SetMyClinicReturnRemindersRequest {
    enabled: boolean;
}

/** The token from the link at the end of a reminder. Whoever holds it can only turn those reminders off. */
export interface StopClinicReturnRemindersRequest {
    token: string;
}

/** Reception's view of a client who could come back, with whom to call. */
export interface ClinicReturn extends Omit<MyClinicReturn, 'isBookableOnline'> {
    /** The visit it came from. */
    appointmentId: UUID;
    clientId: UUID;
    clientName: string;
    clientPhone: string;
    /** Who they saw last time. */
    staffMemberId: UUID;
    specialistName: string;
    /** When the client's one reminder was queued, or `null` when none was. */
    remindedAt: Nullable<IsoDateTime>;
    /** Whether this client may be emailed: they have a confirmed address and have not turned these reminders off. */
    canBeReminded: boolean;
}

/** `GET /returns?locationId=&list=`: at most a page of them, and how many there are in all. */
export interface ClinicReturnListPage {
    returns: ClinicReturn[];
    total: number;
}

/** `GET /appointments/:id/return`: when the client of one completed visit is asked back, and the days that can be set. */
export interface ClinicVisitReturn {
    appointmentId: UUID;
    /** `null` when nothing was ever set for this visit. */
    returnOn: Nullable<string>;
    /** `null` exactly when `returnOn` is. */
    status: Nullable<ClinicReturnStatus>;
    remindedAt: Nullable<IsoDateTime>;
    /** The treatment's usual interval after this visit, or `null` when it has none or that day has passed. */
    suggestedOn: Nullable<string>;
    /** The first day that can be set: tomorrow, or later when sessions must be further apart. */
    earliestOn: string;
    latestOn: string;
}

/** `PUT /appointments/:id/return`. A new day also gets its own reminder. `DELETE` on the same address closes it. */
export interface SetClinicVisitReturnRequest {
    /** `YYYY-MM-DD` on the branch's calendar, from `earliestOn` to `latestOn`. */
    returnOn: string;
}
