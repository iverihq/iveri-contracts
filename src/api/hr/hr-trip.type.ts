import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrTripStatus } from './hr-trip-status.enum.js';

/** What a trip's claims come to in one currency. */
export interface HrTripClaimTotal {
    currency: string;
    /** In minor units of `currency`. */
    amountMinor: number;
}

/** The expense claims made for a trip that were sent and not turned down. A draft is its author's alone. */
export interface HrTripClaims {
    count: number;
    /** One per currency, so nothing is converted. */
    totals: HrTripClaimTotal[];
}

/** Somebody travelling for work. The person, whoever decides it and HR read it; a colleague sees only the days. */
export interface HrTrip {
    id: UUID;
    employeeId: UUID;
    employeeName: string;
    departmentName: Nullable<string>;
    destination: string;
    /** What the trip is for. */
    purpose: string;
    startDate: string;
    endDate: string;
    status: HrTripStatus;
    createdAt: IsoDateTime;
    decidedAt: Nullable<IsoDateTime>;
    decidedByName: Nullable<string>;
    /** The decider's words, shown to the person; always there when it was turned down. */
    decisionNote: Nullable<string>;
    cancelledAt: Nullable<IsoDateTime>;
    claims: HrTripClaims;
}

export interface HrTripsPage {
    items: HrTrip[];
    total: number;
    limit: number;
    offset: number;
}

/** How many trips nobody has decided. */
export interface HrTripsWaiting {
    waiting: number;
}

/** Days a colleague is travelling for work, on the colleagues' calendar: never where or why. */
export interface HrTeamTrip {
    employeeId: UUID;
    employeeName: string;
    departmentName: Nullable<string>;
    startDate: string;
    endDate: string;
}

export interface HrAskTripRequest {
    destination: string;
    purpose: string;
    startDate: string;
    endDate: string;
}

export interface HrApproveTripRequest {
    note?: Nullable<string>;
}

export interface HrRejectTripRequest {
    /** The reason, shown to the person. */
    note: string;
}
