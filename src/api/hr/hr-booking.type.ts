import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrBookableKind } from './hr-bookable-kind.enum.js';
import type { HrBookingStatus } from './hr-booking-status.enum.js';
import type { HrResourceStatus } from './hr-resource-status.enum.js';

/** A room, a vehicle or another thing people share, as somebody choosing one sees it. */
export interface HrBookableSummary {
    id: UUID;
    name: string;
    kind: HrBookableKind;
    locationId: Nullable<UUID>;
    locationName: Nullable<string>;
    /** How many people it takes, when HR has said. */
    capacity: Nullable<number>;
    /** What is in it, where the key is. */
    note: Nullable<string>;
}

/** The same thing as HR sees it. An inactive one keeps its bookings and takes no new ones. */
export interface HrBookable extends HrBookableSummary {
    status: HrResourceStatus;
    /** Bookings that are not over yet. */
    upcomingCount: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** Hours somebody has booked, as anybody else sees them: who and when, never what for. */
export interface HrBooking {
    id: UUID;
    bookableId: UUID;
    employeeId: UUID;
    employeeName: string;
    /** On the company's clock, as the minutes are. */
    date: string;
    /** Minutes after midnight, 0 to 1439. */
    startMinute: number;
    durationMinutes: number;
    status: HrBookingStatus;
}

/** A booking on the day somebody is looking at. */
export interface HrBookingOnDay extends HrBooking {
    isMine: boolean;
}

/** A booking of the reader's own. */
export interface HrMyBooking extends HrBooking {
    bookable: HrBookableSummary;
    /** What it is for, which only its author is ever shown. */
    purpose: Nullable<string>;
}

export interface HrBookableOnDay {
    bookable: HrBookableSummary;
    /** Earliest first. */
    bookings: HrBookingOnDay[];
}

/** Everything that can be booked, and who has it on one day. */
export interface HrBookablesDay {
    date: string;
    /** Today at the company, and how many minutes of it have gone. */
    today: string;
    minuteNow: number;
    /** The last day that can be booked. */
    lastDate: string;
    items: HrBookableOnDay[];
}

export interface HrBookRequest {
    bookableId: UUID;
    date: string;
    /** In quarters of an hour, as the length is. */
    startMinute: number;
    /** Never past midnight. */
    durationMinutes: number;
    purpose?: Nullable<string>;
}

export interface HrCreateBookableRequest {
    name: string;
    kind: HrBookableKind;
    locationId?: Nullable<UUID>;
    capacity?: Nullable<number>;
    note?: Nullable<string>;
}

export interface HrUpdateBookableRequest extends Partial<HrCreateBookableRequest> {
    /** Making it inactive calls off its bookings that have not begun and tells each person. */
    status?: HrResourceStatus;
}

export interface HrCallOffBookingRequest {
    /** Why, shown to the person. */
    note: string;
}
