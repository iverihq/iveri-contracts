import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { RestaurantResourceStatus } from './restaurant-resource-status.enum.js';

/**
 * When a branch is open, as wall-clock times in its own zone. `dayOfWeek` is 0 for Sunday. A `closesAt`
 * at or before `opensAt` runs past midnight, as a bar's does.
 */
export interface RestaurantOpeningPeriod {
    dayOfWeek: number;
    opensAt: string;
    closesAt: string;
}

/** What a branch offers and how it runs. Each channel is off until somebody turns it on. */
export interface RestaurantBranchSettings {
    dineInEnabled: boolean;
    takeawayEnabled: boolean;
    deliveryEnabled: boolean;
    reservationsEnabled: boolean;
    /** Whether a diner can choose dishes ahead for their booking. */
    reservationDishesEnabled: boolean;
    /** Whether a diner can ask for a table for a party too large to book online. Staff answer each one. */
    largePartyRequestsEnabled: boolean;
    /** Whether an order from a table waits for a waiter. On by default, because a table code is printed. */
    tableOrdersNeedConfirmation: boolean;
    /** Basis points on a dine-in bill: 1000 is 10%. */
    serviceChargeBasisPoints: number;
    takeawayPrepMinutes: number;
    deliveryPrepMinutes: number;
    /** Straight-line distance from the branch. */
    deliveryRadiusMeters: number;
    deliveryFeeMinor: number;
    deliveryMinimumOrderMinor: number;
    /** Null means delivery is never free. */
    deliveryFreeOverMinor: number | null;
    reservationSlotMinutes: number;
    reservationDurationMinutes: number;
    reservationLeadMinutes: number;
    reservationMaxPartySize: number;
    /** A ticket turns amber after this long. */
    kitchenWarnMinutes: number;
    /** A ticket turns red after this long. */
    kitchenLateMinutes: number;
    /** When the branch's day rolls over, for order numbers, the stop-list and takings. `05:00` by default. */
    businessDayEndsAt: string;
}

/**
 * How busy a branch says it is right now. Both parts end on their own, so nobody has to remember to undo them; a part
 * that has ended reads as null and 0.
 */
export interface RestaurantBranchBusy {
    /** Takeaway and delivery cannot be ordered for a time before this. Null when online orders are not paused. */
    onlineOrdersPausedUntil: IsoDateTime | null;
    /** Minutes added to the takeaway and delivery preparation time while it lasts. 0 when none. */
    extraPrepMinutes: number;
    /** When the extra minutes stop. Null when there are none. */
    extraPrepUntil: IsoDateTime | null;
}

/** For how long a busy setting lasts: some minutes, or until the branch's business day ends. */
export type RestaurantBusyDuration = number | 'end-of-day';

/**
 * Changes how busy a branch says it is. A part left out stays as it is, and `null` ends it now. Only takeaway and
 * delivery ordered by diners are affected: a waiter's order and a table's code are not.
 */
export interface SetRestaurantBranchBusyRequest {
    /** Pause online orders for 5 to 240 minutes, or until the day ends. */
    pauseFor?: RestaurantBusyDuration | null;
    /** Add 5 to 120 minutes to the preparation time for 15 to 480 minutes, or until the day ends. */
    extraPrep?: { minutes: number; for: RestaurantBusyDuration } | null;
}

export interface RestaurantBranch extends RestaurantBranchSettings {
    id: UUID;
    name: LocalizedText;
    address: LocalizedText;
    city: LocalizedText;
    phone: string | null;
    latitude: number | null;
    longitude: number | null;
    timeZone: string;
    status: RestaurantResourceStatus;
    openingHours: RestaurantOpeningPeriod[];
    busy: RestaurantBranchBusy;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface CreateRestaurantBranchRequest extends Partial<RestaurantBranchSettings> {
    name: LocalizedText;
    address: LocalizedText;
    city: LocalizedText;
    phone?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    timeZone: string;
    openingHours?: RestaurantOpeningPeriod[];
}

export interface UpdateRestaurantBranchRequest extends Partial<CreateRestaurantBranchRequest> {
    status?: RestaurantResourceStatus;
}
