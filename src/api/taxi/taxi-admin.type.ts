import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TaxiCancellationReason } from './taxi-cancellation-reason.enum.js';
import type { TaxiCompanyCancellationReason } from './taxi-company-cancellation-reason.enum.js';
import type { TaxiExpiryKind } from './taxi-expiry-kind.enum.js';
import type { TaxiRideFare, TaxiWaitingRule } from './taxi-ride-fare.type.js';
import type { TaxiRideIssueKind } from './taxi-ride-issue-kind.enum.js';
import type { TaxiRideIssueStatus } from './taxi-ride-issue-status.enum.js';
import type { TaxiRideStatus } from './taxi-ride-status.enum.js';
import type { TaxiRideWish } from './taxi-ride-wish.enum.js';
import type { TaxiTimeSuggestion } from './taxi-time-suggestion.type.js';

/** A place as the passenger gave it. There is no address search, so it is coordinates only. */
export interface TaxiPoint {
    latitude: number;
    longitude: number;
}

/**
 * One ride as the company running the taxi service sees it on its board.
 *
 * The company sees its own customers' stops; Iveri's backoffice never does. A stop is null once the ride's location is
 * past the retention window, which differs from never having one. People are identifiers: the panel
 * names them from identity's public profile.
 */
export interface TaxiBoardRide {
    id: UUID;
    status: TaxiRideStatus;
    /** Null when the company booked it for somebody who phoned: they have no account, and `riderName` is who they are. */
    passengerUserId: Nullable<UUID>;
    /** The dispatcher who booked it for a caller; null when the passenger asked for the ride themselves. */
    bookedByUserId: Nullable<UUID>;
    /** The Mobility worker driving it, once a driver accepted. */
    driverWorkerId: Nullable<UUID>;
    /** The driver as a person; briefly null after acceptance while Taxi resolves the worker. */
    driverUserId: Nullable<UUID>;
    pickup: Nullable<TaxiPoint>;
    dropoff: Nullable<TaxiPoint>;
    /** A straight-line floor, never a final charge. */
    quotedFareMinor: number;
    quotedFareCurrency: string;
    /** What it costs, line by line. */
    fare: TaxiRideFare;
    quotedDistanceMeters: number;
    /** When the passenger wants collecting, for a ride booked ahead. */
    scheduledFor: Nullable<IsoDateTime>;
    /** The time it was first booked for, once it was moved to another; null when it never was. */
    firstScheduledFor: Nullable<IsoDateTime>;
    /** A booking whose search for a driver has not begun, so whoever booked it can still move it. */
    isMovable: boolean;
    /** The last time the company suggested to the passenger instead; null when there is none. */
    timeSuggestion: Nullable<TaxiTimeSuggestion>;
    /**
     * Whether the passenger is emailed when the company calls this ride off or suggests another time: their own ride,
     * booked ahead, on a deployment that sends. An address nobody confirmed is not written to, which only shows when the
     * email goes.
     */
    isPassengerEmailed: boolean;
    createdAt: IsoDateTime;
    driverArrivingAt: Nullable<IsoDateTime>;
    /** When the driver said they were at the pickup and waiting; with `startedAt` it is how long they waited. */
    driverAtPickupAt: Nullable<IsoDateTime>;
    /** When the passenger last said they would be at the car; null when they never did. */
    passengerReadyAt: Nullable<IsoDateTime>;
    /** The earliest moment the driver may end the ride because nobody came; null unless they are waiting now. */
    noShowAllowedAt: Nullable<IsoDateTime>;
    startedAt: Nullable<IsoDateTime>;
    completedAt: Nullable<IsoDateTime>;
    cancelledAt: Nullable<IsoDateTime>;
    /**
     * Who is riding, when the passenger booked for somebody else or the company booked for a caller; null otherwise and
     * past the retention window. The company sees the number so a dispatcher can ring them when the driver cannot.
     */
    riderName: Nullable<string>;
    riderPhone: Nullable<string>;
    /** Where exactly the passenger said they would wait; null when they said nothing or past the retention window. */
    pickupNote: Nullable<string>;
    /** What the passenger asked of the ride; empty when nothing, or past the retention window. */
    wishes: TaxiRideWish[];
    /** Why it was cancelled, when somebody said; `no-show` when the driver waited and nobody came. */
    cancellationReason: Nullable<TaxiCancellationReason>;
    /** Why the company called it off, and in its own words when it added any; null unless the company did. */
    companyCancellationReason: Nullable<TaxiCompanyCancellationReason>;
    /** Null as well once the ride is past the location retention window. */
    companyCancellationNote: Nullable<string>;
    /** The driver who ended it as a `no-show`; null on any other ride. A cancelled ride names no driver otherwise. */
    noShowDriverUserId: Nullable<UUID>;
    /** Why an expired ride ended without a trip; null on any other ride. */
    expiryKind: Nullable<TaxiExpiryKind>;
}

/**
 * `GET /company/rides?status=&passengerUserId=&driverUserId=&from=&to=&limit=&offset=`: every ride the company was
 * asked for, newest first, for finding the one a passenger or driver is calling about. `from` and `to` are instants
 * bounding when the ride was asked for. Waiting quotes are listed too, since a passenger may call about one.
 */
export type TaxiCompanyRidesPage = Paginated<TaxiBoardRide>;

/**
 * `GET /company/board?since=`: what is happening now, and what finished since `since` (the start of the company's
 * day, which only the panel knows). Each list is capped and newest first.
 */
export interface TaxiBoard {
    since: IsoDateTime;
    /** Looking for a driver, assigned, on the way, or carrying a passenger. Waiting quotes are not work yet. */
    active: TaxiBoardRide[];
    /** Completed, cancelled or expired since `since`. */
    finished: TaxiBoardRide[];
}

/** One driver's work since a moment, keyed by their Mobility worker. Workers with no rides are absent. */
export interface TaxiDriverActivity {
    workerId: UUID;
    completedRides: number;
    lastCompletedAt: Nullable<IsoDateTime>;
    /** The ride they are on now, if any. */
    activeRideId: Nullable<UUID>;
    activeRideStatus: Nullable<TaxiRideStatus>;
}

/** `GET /company/drivers/activity?since=`. */
export interface TaxiDriverActivityList {
    since: IsoDateTime;
    drivers: TaxiDriverActivity[];
}

/** Somebody who has asked this company for a ride. Named by the panel from identity. */
export interface TaxiPassengerSummary {
    userId: UUID;
    /** Every ride they asked for, including quotes they never accepted. */
    rides: number;
    completedRides: number;
    /** How many ended because a driver waited and nobody came. */
    noShows: number;
    lastRideAt: IsoDateTime;
}

/** `GET /company/passengers`, most recent rider first. */
export type TaxiPassengersPage = Paginated<TaxiPassengerSummary>;

/**
 * What a quote costs: `base + round(metres × perKilometre / 1000)`, raised to `minimumFareMinor` when there is one, in
 * minor units of `currency`. The distance is a straight line, so the quote stays a floor whatever these are set to.
 */
export interface TaxiFareSettings {
    currency: string;
    baseFareMinor: number;
    perKilometreMinor: number;
    /** The least any ride costs; null while the company has none. */
    minimumFareMinor: Nullable<number>;
    /** What waiting at the pickup costs; null while the company charges nothing for it. */
    waiting: Nullable<TaxiWaitingRule>;
    /** True while the company has never set its own prices and the service's defaults apply. */
    isDefault: boolean;
    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /company/fare-settings`. Applies to quotes made afterwards; a quote already given keeps its price. */
export interface UpdateTaxiFareSettingsRequest {
    currency: string;
    baseFareMinor: number;
    perKilometreMinor: number;
    /** Null turns it off; left out, it stays as it is. */
    minimumFareMinor?: Nullable<number>;
    /** Null turns it off; left out, it stays as it is. */
    waiting?: Nullable<TaxiWaitingRule>;
}

/**
 * What completed rides cost in one currency: the quoted fares, with any paid waiting. Not earned: nothing settles a fare
 * yet.
 */
export interface TaxiQuotedFareTotal {
    currency: string;
    quotedFareMinor: number;
}

/**
 * One day of the rides requested on it, in the report's time zone: how many were asked for, and how those ended.
 * A ride requested late and finished after midnight counts on the day it was asked for.
 */
export interface TaxiDailyTotals {
    /** `YYYY-MM-DD`. */
    date: string;
    requested: number;
    completed: number;
    cancelled: number;
    expired: number;
    /** Sum of what that day's completed rides cost, per currency. */
    completedQuotedFares: TaxiQuotedFareTotal[];
}

/** How many of the period's cancelled rides gave one reason; `reason` null counts those that gave none. */
export interface TaxiCancellationCount {
    reason: Nullable<TaxiCancellationReason>;
    rides: number;
}

/** How many of the period's cancelled rides the company called off for one reason. */
export interface TaxiCompanyCancellationCount {
    reason: TaxiCompanyCancellationReason;
    rides: number;
}

/** How many of the period's expired rides ended one way. */
export interface TaxiExpiryCount {
    kind: TaxiExpiryKind;
    rides: number;
}

/**
 * Why the period's rides ended without a trip. Every reason and kind is present, zeroes included, so the counts add up
 * to the days' `cancelled` (both sides' cancellations together) and `expired`.
 */
export interface TaxiLostRides {
    /** Called off by the passenger, by a caller through the company, or by a driver nobody came to. */
    cancellations: TaxiCancellationCount[];
    /** Called off by the company itself; none of these is in `cancellations`. */
    companyCancellations: TaxiCompanyCancellationCount[];
    expiries: TaxiExpiryCount[];
}

/**
 * `GET /company/reports/daily?days=&timeZone=`: oldest day first, every day present, zeroes included. A ride no driver
 * was ever sent to keeps counting after its row is deleted (24 hours after it ended): only its count is kept.
 */
export interface TaxiDailyReport {
    timeZone: string;
    from: string;
    to: string;
    days: TaxiDailyTotals[];
    lostRides: TaxiLostRides;
}

/**
 * A problem a passenger reported about one of their completed rides, or one that ended as a `no-show`: one per ride. `note` is null when they wrote
 * nothing, and once the ride is past the location retention window; `reply` is what the company wrote back when it
 * resolved it, null when it wrote nothing, and cleared with the note.
 */
export interface TaxiRideIssue {
    id: UUID;
    rideId: UUID;
    kind: TaxiRideIssueKind;
    note: Nullable<string>;
    status: TaxiRideIssueStatus;
    createdAt: IsoDateTime;
    resolvedAt: Nullable<IsoDateTime>;
    reply: Nullable<string>;
}

/** `POST /rides/:rideId/issue`: what the passenger reports. */
export interface ReportTaxiRideIssueRequest {
    kind: TaxiRideIssueKind;
    note?: string;
}

/**
 * `POST /company/issues/:issueId/resolve`: an optional line the passenger reads, such as where to collect what they
 * left. Resolving one already resolved changes nothing, the reply included.
 */
export interface ResolveTaxiRideIssueRequest {
    reply?: string;
}

/** An issue as the company sees it, with the ride it is about. */
export interface TaxiCompanyRideIssue extends TaxiRideIssue {
    ride: TaxiBoardRide;
}

/** `GET /company/issues?status=&limit=&offset=`: open ones oldest first, resolved ones newest first. */
export type TaxiCompanyRideIssuesPage = Paginated<TaxiCompanyRideIssue>;

/**
 * One driver's completed rides in a report's period, keyed by their Mobility worker. Fares are quoted, not earned;
 * `tripMinutes` runs from the start of each trip to its end.
 */
export interface TaxiDriverPeriodTotals {
    driverWorkerId: UUID;
    driverUserId: Nullable<UUID>;
    completedRides: number;
    distanceMeters: number;
    tripMinutes: number;
    completedQuotedFares: TaxiQuotedFareTotal[];
    /** Issues passengers reported about this driver's rides in the period. */
    issues: number;
    /** Rides of the period this driver ended because nobody came to the car. */
    noShows: number;
    /**
     * How many passengers prefer this driver now, whatever the period; null for one or two, so a count never points at
     * a passenger. Zero is said.
     */
    preferredByPassengers: Nullable<number>;
    /** How many passengers do not want this driver again; null for one or two, as above. */
    avoidedByPassengers: Nullable<number>;
}

/**
 * `GET /company/reports/drivers?days=&timeZone=`: every driver who completed a ride in the period, most rides first.
 * A ride counts on the day it was asked for, as in the daily report.
 */
export interface TaxiDriverReport {
    timeZone: string;
    from: string;
    to: string;
    drivers: TaxiDriverPeriodTotals[];
}
