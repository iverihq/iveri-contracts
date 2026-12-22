import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantLargePartyRequestStatus } from './restaurant-large-party-request-status.enum.js';
import type { RestaurantOccasion } from './restaurant-occasion.enum.js';
import type { RestaurantReservationGuestHistory } from './restaurant-reservation.type.js';

/**
 * A diner asking for a table for a party too large to book online. It is a question and not a booking: nothing is held
 * until staff book it.
 */
export interface MyRestaurantLargePartyRequest {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    branchPhone: string | null;
    startsAt: IsoDateTime;
    partySize: number;
    occasion: RestaurantOccasion | null;
    note: string | null;
    status: RestaurantLargePartyRequestStatus;
    askedAt: IsoDateTime;
    answeredAt: IsoDateTime | null;
    /** The restaurant's words when it said no, if it wrote any. */
    answer: string | null;
    /** The booking it became, whose time or party may differ from what was asked. */
    reservationId: UUID | null;
    /** Whether a "no" would be emailed. False without a confirmed address, so they have to look here. */
    willBeEmailed: boolean;
}

/**
 * Asking, or changing what was asked: one diner has one open question per branch and day, and asking again keeps its place.
 * `startsAt` is one of the day's `largePartyTimes`.
 */
export interface AskRestaurantLargePartyRequest {
    branchId: UUID;
    startsAt: IsoDateTime;
    partySize: number;
    occasion?: RestaurantOccasion | null;
    note?: string | null;
    /** Who is asking, for a diner the restaurant does not know yet, as on a first booking. */
    customerName?: string;
    customerPhone?: string;
}

/** The same question as the host sees it. */
export interface RestaurantLargePartyRequest {
    id: UUID;
    branchId: UUID;
    startsAt: IsoDateTime;
    partySize: number;
    occasion: RestaurantOccasion | null;
    note: string | null;
    status: RestaurantLargePartyRequestStatus;
    customerId: UUID;
    customerName: string;
    customerPhone: string | null;
    guestHistory: RestaurantReservationGuestHistory;
    askedAt: IsoDateTime;
    answeredAt: IsoDateTime | null;
    answer: string | null;
    reservationId: UUID | null;
    /** Whether saying no would reach them by email. When not, the host calls. */
    canBeEmailed: boolean;
}

/** Waiting ones first, the soonest at the top; then the rest, the latest time first. */
export interface RestaurantLargePartyRequestPage {
    items: RestaurantLargePartyRequest[];
    total: number;
    /** Still waiting for an answer at the branch asked about, or at every branch, whatever `status` was asked for. */
    waitingCount: number;
}

/** Booking it on the tables named, pushed together, at the time asked for or another agreed with them. */
export interface BookRestaurantLargePartyRequest {
    startsAt: IsoDateTime;
    /** One or more tables of the branch. The seats are the host's to judge. */
    tableIds: UUID[];
    /** Left out, the party asked for. */
    partySize?: number;
}

export interface DeclineRestaurantLargePartyRequest {
    message?: string | null;
}
