import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantReservationGuestHistory } from './restaurant-reservation.type.js';

/**
 * A diner waiting for a table on one evening at one branch, for a party that size, at any start time from `earliestAt`
 * to `latestAt` (both included). Nothing is held for anybody waiting: when a table frees, everybody it suits is told, in
 * the order they joined, and the first to book gets it. It ends by itself when they book that day, leave, or `latestAt`
 * passes.
 */
export interface MyRestaurantWaitlistEntry {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    /** The day whose bookings they are waiting on (`YYYY-MM-DD`), as the day's free times were asked for. */
    date: string;
    partySize: number;
    earliestAt: IsoDateTime;
    latestAt: IsoDateTime;
    joinedAt: IsoDateTime;
    /** When they were last emailed that a table is free. */
    lastToldAt: IsoDateTime | null;
    /** Times free now that suit them. Read when asked for; somebody else may book one a moment later. */
    freeTimes: IsoDateTime[];
    /** False while their address is not confirmed, so they have to look here themselves. */
    willBeEmailed: boolean;
}

/**
 * Joining the list for a day, or changing what is waited for: one diner has one place per branch and day, and asking again
 * keeps it. Refused with `waitlist-times-free` while a time that suits is free.
 */
export interface JoinMyRestaurantWaitlistRequest {
    branchId: UUID;
    date: string;
    partySize: number;
    /** Two of the day's `dayTimes`; the same one twice asks for that time only. */
    earliestAt: IsoDateTime;
    latestAt: IsoDateTime;
    /** Who is asking, for a diner the restaurant does not know yet, as on a first booking. */
    customerName?: string;
    customerPhone?: string;
}

/** Somebody waiting, as the host sees them. The list is in the order people joined. */
export interface RestaurantWaitlistEntry {
    id: UUID;
    branchId: UUID;
    date: string;
    partySize: number;
    earliestAt: IsoDateTime;
    latestAt: IsoDateTime;
    customerId: UUID;
    customerName: string;
    customerPhone: string | null;
    guestHistory: RestaurantReservationGuestHistory;
    joinedAt: IsoDateTime;
    lastToldAt: IsoDateTime | null;
    freeTimes: IsoDateTime[];
    /** Whether an email would reach them. When not, the host calls. */
    canBeEmailed: boolean;
}

/** The host giving somebody on the list a table they agreed to. It becomes an ordinary booking and they leave the list. */
export interface BookRestaurantWaitlistEntryRequest {
    startsAt: IsoDateTime;
    /** Left out, the smallest free table that fits is taken. Several are pushed together. */
    tableIds?: UUID[];
}
