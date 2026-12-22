import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantDinerOrderLineOption } from './restaurant-diner-order.type.js';
import type { RestaurantOrderLineRequest } from './restaurant-order.type.js';
import type { RestaurantReservationDishProblem } from './restaurant-reservation-dish-problem.enum.js';

/** A dish somebody chose for their booking, named as it was when they chose it. */
export interface RestaurantReservationDish {
    id: UUID;
    itemId: UUID;
    name: LocalizedText;
    quantity: number;
    options: RestaurantDinerOrderLineOption[];
    note: string | null;
    /** At the menu's price now, options included. Null while `problem` keeps it from being priced. */
    lineTotalMinor: number | null;
    /** Null when it can be ordered as chosen. Null too once the dishes have been sent. */
    problem: RestaurantReservationDishProblem | null;
    /** Staff sent the dishes without this one, so it is not coming. Always false until they are sent. */
    isLeftOut: boolean;
}

/**
 * The dishes chosen ahead for one booking. Nothing is paid or held: they are priced again, with any offers, when staff
 * send them to the kitchen after the party is seated.
 */
export interface RestaurantReservationDishes {
    reservationId: UUID;
    dishes: RestaurantReservationDish[];
    /** The sum of the dishes that can be priced now, before any offer. */
    totalMinor: number;
    currency: string;
    /** Whether the diner can still choose, change or clear them. */
    canChange: boolean;
    /** The last moment they could, `RESTAURANT_DISHES_AHEAD_MINUTES_BEFORE` before the booking. */
    changeUntil: IsoDateTime;
    /** When staff sent them to the kitchen, or null. */
    sentAt: IsoDateTime | null;
}

/** Everything chosen for the booking, replacing what was chosen before. An empty list clears it. */
export interface ChooseMyRestaurantReservationDishesRequest {
    lines: RestaurantOrderLineRequest[];
}

/** Staff sending a seated party's dishes to the kitchen, as one order on the table's bill. */
export interface SendRestaurantReservationDishesRequest {
    /** Dishes to leave out, one that has run out say. Not all of them. */
    leaveOutDishIds?: UUID[];
    /** Where the party sits, when it is not the booking's first table. Any table of the branch. */
    tableId?: UUID;
}

/** A dish across every booking of a day, for the kitchen to prepare by. */
export interface RestaurantDishAheadCount {
    itemId: UUID;
    name: LocalizedText;
    quantity: number;
}

export interface RestaurantDishesAheadBooking {
    reservationId: UUID;
    startsAt: IsoDateTime;
    partySize: number;
    tableLabels: string[];
    dishes: Pick<RestaurantReservationDish, 'id' | 'itemId' | 'name' | 'quantity' | 'options' | 'note'>[];
}

/**
 * What a kitchen has coming on one day of the branch: dishes chosen ahead for bookings that still stand and have not been
 * sent yet. It names no guest.
 */
export interface RestaurantKitchenDishesAhead {
    date: string;
    /** Most portions first. */
    counts: RestaurantDishAheadCount[];
    /** Soonest first. */
    bookings: RestaurantDishesAheadBooking[];
}
