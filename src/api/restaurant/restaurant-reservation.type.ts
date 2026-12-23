import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantConfirmationSource } from './restaurant-confirmation-source.enum.js';
import type { MyRestaurantReservationEvening } from './restaurant-evening.type.js';
import type { RestaurantOccasion } from './restaurant-occasion.enum.js';
import type { PublicRestaurantReservationArea, RestaurantReservationArea } from './restaurant-reservation-area.type.js';
import type { RestaurantReservationSource } from './restaurant-reservation-source.enum.js';
import type { RestaurantReservationStatus } from './restaurant-reservation-status.enum.js';

export interface RestaurantReservationTable {
    id: UUID;
    label: string;
    seats: number;
}

/**
 * How the same diner's other bookings at this restaurant ended, so the book can tell a regular from somebody who has
 * not come twice. Counted across every branch, and never including the booking it is shown on.
 */
export interface RestaurantReservationGuestHistory {
    completed: number;
    noShows: number;
}

export interface RestaurantReservation {
    id: UUID;
    branchId: UUID;
    status: RestaurantReservationStatus;
    source: RestaurantReservationSource;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    partySize: number;
    customerId: UUID | null;
    customerName: string;
    customerPhone: string | null;
    note: string | null;
    occasion: RestaurantOccasion | null;
    /** How late the diner said they would be, in minutes, or null when they said nothing (or took it back). */
    lateByMinutes: number | null;
    /** When they said it. Null whenever `lateByMinutes` is. */
    lateReportedAt: IsoDateTime | null;
    tables: RestaurantReservationTable[];
    /** Where the diner chose to sit. Null when they chose nowhere in particular, and for a booking staff took. */
    area: RestaurantReservationArea | null;
    seatedAt: IsoDateTime | null;
    completedAt: IsoDateTime | null;
    cancelledAt: IsoDateTime | null;
    cancelReason: string | null;
    /** Null for a booking staff took for somebody with no account here, whose earlier visits cannot be told apart. */
    guestHistory: RestaurantReservationGuestHistory | null;
    /** Portions chosen ahead for it, 0 when none; `GET /reservations/:id/dishes` says which. */
    dishCount: number;
    /** When those dishes were sent to the kitchen, and the order they became. Both null until then. */
    dishesSentAt: IsoDateTime | null;
    dishesOrderId: UUID | null;
    createdAt: IsoDateTime;
    version: number;
    /** When somebody said that the party is coming, for the time it is booked for now. Moving a booking clears it. */
    confirmedAt: IsoDateTime | null;
    /** Who said so. Null whenever `confirmedAt` is. */
    confirmedBy: RestaurantConfirmationSource | null;
}

/** Staff taking a booking by phone, or sitting somebody who walked in. */
export interface CreateRestaurantReservationRequest {
    branchId: UUID;
    startsAt: IsoDateTime;
    partySize: number;
    customerName: string;
    customerPhone?: string | null;
    note?: string | null;
    occasion?: RestaurantOccasion | null;
    /** Left out, the smallest free table that fits is taken. Several are pushed together. */
    tableIds?: UUID[];
    isWalkIn?: boolean;
}

export interface UpdateRestaurantReservationRequest {
    startsAt?: IsoDateTime;
    partySize?: number;
    customerName?: string;
    customerPhone?: string | null;
    note?: string | null;
    occasion?: RestaurantOccasion | null;
    tableIds?: UUID[];
}

export interface CancelRestaurantReservationRequest {
    reason?: string | null;
}

export interface PublicRestaurantReservationSlots {
    date: string;
    partySize: number;
    /** The largest party that can book online. A bigger one is told to call. */
    maxPartySize: number;
    slots: IsoDateTime[];
    /**
     * Every time a party that size could book that day if tables were free, `slots` among them. A diner who finds none
     * that suits chooses the first and last they would take from these to wait for one.
     */
    dayTimes: IsoDateTime[];
    /**
     * The times somebody can ask for that day for a party that size (`POST /me/large-party-requests`): only a party above
     * `maxPartySize`, at a branch that takes such questions. Empty otherwise. None of them says a table is free.
     */
    largePartyTimes: IsoDateTime[];
    /**
     * The parts of the room a party that size may choose here, in the floor plan's order. `slots` is anywhere, these are
     * each their own. Empty where the restaurant offers no choice, and for a party too large to book online.
     */
    areas: PublicRestaurantReservationArea[];
}

export interface BookMyRestaurantReservationRequest {
    branchId: UUID;
    startsAt: IsoDateTime;
    partySize: number;
    note?: string | null;
    occasion?: RestaurantOccasion | null;
    /**
     * Who to expect, for a diner who has never ordered or saved their details. Read only then; a diner the
     * restaurant already knows keeps the details they saved.
     */
    customerName?: string;
    customerPhone?: string;
    /** One of the areas the free times named. Null or left out: anywhere. */
    areaId?: UUID | null;
}

export interface MyRestaurantReservation {
    id: UUID;
    branchId: UUID;
    branchName: LocalizedText;
    branchAddress: LocalizedText;
    status: RestaurantReservationStatus;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    partySize: number;
    note: string | null;
    occasion: RestaurantOccasion | null;
    /** How late the diner said they would be, in minutes, or null when they said nothing (or took it back). */
    lateByMinutes: number | null;
    /** When they said it. Null whenever `lateByMinutes` is. */
    lateReportedAt: IsoDateTime | null;
    /** Whether the diner can say now that they are running late, or change or take back what they said. */
    canReportLate: boolean;
    canCancel: boolean;
    /** Whether the diner can still move it to another time or party size online. */
    canMove: boolean;
    /** Portions chosen ahead for it, 0 when none; `GET /me/reservations/:id/dishes` says which. */
    dishCount: number;
    /** Whether the diner can choose, change or clear dishes for it now. */
    canChooseDishes: boolean;
    /** When the restaurant sent those dishes to the kitchen, or null. */
    dishesSentAt: IsoDateTime | null;
    /** Where the diner chose to sit, or null for anywhere. */
    area: RestaurantReservationArea | null;
    /** Whether the diner can review the visit now (`POST /me/reservations/:id/review`). */
    canReview: boolean;
    /** When the diner or the restaurant noted that they are coming, or null. */
    confirmedAt: IsoDateTime | null;
    /** Whether the diner can say now that they are coming (`POST /me/reservations/:id/confirm`). */
    canConfirm: boolean;
    /** The evening with a programme it falls on, or null. A called off one stays, so that they read it. */
    evening: MyRestaurantReservationEvening | null;
}

/**
 * A diner moving their own booking. It stays the same booking, so the restaurant keeps its note and history, and the
 * new time must be one the booking's own slots offered. Left out, the party size, the note, the occasion and the area
 * stay as they were.
 */
export interface MoveMyRestaurantReservationRequest {
    startsAt: IsoDateTime;
    partySize?: number;
    note?: string | null;
    occasion?: RestaurantOccasion | null;
    /** Null: anywhere. */
    areaId?: UUID | null;
}
