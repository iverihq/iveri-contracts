import type { Nullable } from '../../../type/nil.type.js';
import type { Paginated } from '../../../type/paginated.type.js';
import type { UUID } from '../../../type/uuid.type.js';
import type { TaxiCancellationReason } from '../taxi-cancellation-reason.enum.js';
import type { TaxiCompanyCancellationReason } from '../taxi-company-cancellation-reason.enum.js';
import type { TaxiRideFare } from '../taxi-ride-fare.type.js';
import type { TaxiRideStatus } from '../taxi-ride-status.enum.js';
import type { TaxiRideWish } from '../taxi-ride-wish.enum.js';
import type { TaxiTimeSuggestion } from '../taxi-time-suggestion.type.js';

/**
 * A ride as `taxi-api` answers it to its passenger or its driver (`/rides`, `/rides/driver`), carried by `taxi-app-bff`
 * unchanged.
 *
 * - **The four coordinates are null together** once the ride is past Taxi's location retention window, never because
 *   they were optional: the row stays as the receipt.
 * - **`ratingScore` is always null when the driver reads it**: a driver is not shown the score a passenger gave them.
 */
export interface TaxiAppRide {
    id: UUID;
    /** Null when the company booked it for somebody who phoned, which only its driver ever reads. */
    passengerUserId: Nullable<UUID>;
    /**
     * Whether the company booked it for somebody who phoned. There is no passenger to message then: the driver has the
     * caller's name and number in `riderName` and `riderPhone`.
     */
    isBookedByCompany: boolean;
    status: TaxiRideStatus;
    pickupLatitude: Nullable<number>;
    pickupLongitude: Nullable<number>;
    dropoffLatitude: Nullable<number>;
    dropoffLongitude: Nullable<number>;
    quotedDistanceMeters: number;
    quotedFareMinor: number;
    quotedFareCurrency: string;
    /** What it costs, line by line. */
    fare: TaxiRideFare;
    quoteExpiresAt: string;
    /** Null for a ride wanted now. */
    scheduledFor: Nullable<string>;
    /** The time it was first booked for, once it was moved to another; null when it never was. */
    firstScheduledFor: Nullable<string>;
    /** A booking whose search for a driver has not begun, so it can still be moved to another time. */
    isMovable: boolean;
    /** Another time the company asked about; null when there is none, and always when the driver reads the ride. */
    timeSuggestion: Nullable<TaxiTimeSuggestion>;
    ratingScore: Nullable<number>;
    dispatchId: Nullable<UUID>;
    assignmentId: Nullable<UUID>;
    driverWorkerId: Nullable<UUID>;
    driverArrivingAt: Nullable<string>;
    /** When the driver said they were at the pickup and waiting; null until then, and on a ride they never waited for. */
    driverAtPickupAt: Nullable<string>;
    /** When the passenger last said they would be at the car; null when they never did. */
    passengerReadyAt: Nullable<string>;
    /** The earliest moment the driver may end the ride because nobody came; null unless they are waiting now. */
    noShowAllowedAt: Nullable<string>;
    startedAt: Nullable<string>;
    completedAt: Nullable<string>;
    assignmentReleasedAt: Nullable<string>;
    cancelledAt: Nullable<string>;
    /** The Baasi conversation between the passenger and the driver, once Taxi has opened it. */
    chatConversationId: Nullable<UUID>;
    pickupNote: Nullable<string>;
    /** What the passenger asked of the ride; a request, never a promise. Empty when nothing, or past the window. */
    wishes: TaxiRideWish[];
    /**
     * Who is riding, when the passenger booked for somebody else: a name the driver asks for at the door, and a number
     * the driver may ring. Null on a ride the passenger takes themselves, and once past the location retention window.
     */
    riderName: Nullable<string>;
    /** Null when the passenger gave no number, or past the retention window; never without `riderName`. */
    riderPhone: Nullable<string>;
    cancellationReason: Nullable<TaxiCancellationReason>;
    /** Why the company called it off, and in its own words when it added any; null unless the company did. */
    companyCancellationReason: Nullable<TaxiCompanyCancellationReason>;
    /** Null as well once the ride is past the location retention window. */
    companyCancellationNote: Nullable<string>;
    version: number;
    createdAt: string;
    updatedAt: string;
}

/** One page of a person's rides, newest first, as `taxi-api` pages them. */
export type TaxiAppRidesPage = Paginated<TaxiAppRide>;
