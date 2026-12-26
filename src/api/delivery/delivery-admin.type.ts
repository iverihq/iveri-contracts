import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DeliveryBoardCallOff } from './delivery-call-off.type.js';
import type { DeliveryCodeState } from './delivery-code-state.enum.js';
import type { DeliveryJobHandBack } from './delivery-hand-back.type.js';
import type { DeliveryHandoverWish } from './delivery-handover-wish.enum.js';
import type { DeliveryJobStatus } from './delivery-job-status.enum.js';
import type { DeliveryParcelCare } from './delivery-parcel-care.enum.js';
import type { DeliveryParcelSize } from './delivery-parcel-size.enum.js';
import type { DeliveryReceiverAnswer } from './delivery-receiver-answer.enum.js';
import type { DeliveryJobReturnPrice, DeliveryReturnFeeTotal } from './delivery-return-price.type.js';
import type { DeliveryUndeliveredReason } from './delivery-undelivered-reason.enum.js';

/** A stop as the sender gave it. There is no address search, so it is coordinates only. */
export interface DeliveryPoint {
    latitude: number;
    longitude: number;
}

/**
 * One job as the company running the delivery service sees it on its board.
 *
 * The company sees its own customers' stops; Iveri's backoffice never does. A stop is null once the job's location is
 * past the retention window, which differs from never having one. People are identifiers: the panel names them from
 * identity's public profile.
 */
export interface DeliveryBoardJob {
    id: UUID;
    /** What people call this delivery on the phone: ten digits made from its id, the same for everybody who sees it. */
    number: string;
    status: DeliveryJobStatus;
    /** Null when the company asked for the delivery itself, as a shop shipping its own orders does. */
    senderUserId: Nullable<UUID>;
    /** The Mobility worker carrying it, once a courier accepted. */
    courierWorkerId: Nullable<UUID>;
    /** The courier as a person; briefly null after acceptance while Delivery resolves the worker. */
    courierUserId: Nullable<UUID>;
    pickup: Nullable<DeliveryPoint>;
    dropoff: Nullable<DeliveryPoint>;
    /** A straight-line floor, never a final charge. */
    quotedFeeMinor: number;
    quotedFeeCurrency: string;
    quotedDistanceMeters: number;
    /** When the sender wants it collected; null when they wanted a courier at once. */
    pickupAt: Nullable<IsoDateTime>;
    /** How big the sender said it is; null when nobody said. */
    parcelSize: Nullable<DeliveryParcelSize>;
    /** What care it needs; empty when nobody asked for any. */
    parcelCare: DeliveryParcelCare[];
    /** What the courier answered when collecting it; null when they did not, or there was nothing to compare. */
    parcelAsDescribed: Nullable<boolean>;
    /** How the sender asked for it to be handed over; null when they asked for nothing. */
    handoverWish: Nullable<DeliveryHandoverWish>;
    /** What the courier answered about the wish; null without one, before delivery, or when they never answered. */
    handoverWishFollowed: Nullable<boolean>;
    /** Where the code the recipient tells the courier stands. The code itself is only ever in the sender's own answers. */
    codeState: DeliveryCodeState;
    /** When the courier typed the right code. */
    codeConfirmedAt: Nullable<IsoDateTime>;
    /** When the sender last corrected what the courier reads. The words themselves are never on the board. */
    detailsCorrectedAt: Nullable<IsoDateTime>;
    /** What whoever holds the link last told the courier, and when; null when nobody did or the job's addresses are forgotten. */
    receiverAnswer: Nullable<DeliveryReceiverAnswer>;
    receiverAnsweredAt: Nullable<IsoDateTime>;
    /** The couriers who gave it back before collecting it, the first one first; empty when nobody did. */
    handBacks: DeliveryJobHandBack[];
    /** Set when the company called it off while a courier had it; null for every other end, a sender's own included. */
    callOff: Nullable<DeliveryBoardCallOff>;
    createdAt: IsoDateTime;
    assignedAt: Nullable<IsoDateTime>;
    /** When the courier said they were at the pickup and waiting for the parcel; null when they never said so. */
    courierAtPickupAt: Nullable<IsoDateTime>;
    pickedUpAt: Nullable<IsoDateTime>;
    inTransitAt: Nullable<IsoDateTime>;
    /** When the courier said they were at the drop-off; null when they never said so. */
    courierAtDropoffAt: Nullable<IsoDateTime>;
    deliveredAt: Nullable<IsoDateTime>;
    cancelledAt: Nullable<IsoDateTime>;
    /** Whether the courier left proof. The photograph itself is private evidence and is never on the board. */
    hasProof: boolean;
    /** The name the courier entered for whoever took the parcel; null without proof or past its retention window. */
    recipientName: Nullable<string>;
    /** When the courier said they could not hand it over; null unless the job is returning or returned. */
    undeliveredAt: Nullable<IsoDateTime>;
    undeliveredReason: Nullable<DeliveryUndeliveredReason>;
    /** The courier's own words; null when they wrote none or past the location retention window. */
    undeliveredNote: Nullable<string>;
    /** When the parcel was back at the pickup. */
    returnedAt: Nullable<IsoDateTime>;
    /** What a return costs the sender under the rule they asked with; null when it costs nothing. */
    returnPrice: Nullable<DeliveryJobReturnPrice>;
}

/**
 * `GET /company/board?since=`: what is happening now, and what finished since `since` (the start of the company's
 * day, which only the panel knows). Each list is capped; the first two are newest first.
 */
export interface DeliveryBoard {
    since: IsoDateTime;
    /** Looking for a courier, assigned, picked up, in transit or on its way back. Waiting quotes are not work yet. */
    active: DeliveryBoardJob[];
    /** Delivered, returned, cancelled, expired, quote-expired or failed since `since`. */
    finished: DeliveryBoardJob[];
    /** Booked for a later collection and not being searched for yet, the soonest first, whenever they were asked for. */
    scheduled: DeliveryBoardJob[];
}

/** One courier's work since a moment, keyed by their Mobility worker. Couriers with no jobs are absent. */
export interface DeliveryCourierActivity {
    workerId: UUID;
    deliveredJobs: number;
    lastDeliveredAt: Nullable<IsoDateTime>;
    /** The job they are carrying now, if any. */
    activeJobId: Nullable<UUID>;
    activeJobStatus: Nullable<DeliveryJobStatus>;
}

/** `GET /company/couriers/activity?since=`. */
export interface DeliveryCourierActivityList {
    since: IsoDateTime;
    couriers: DeliveryCourierActivity[];
}

/**
 * Somebody who has asked this company to carry something. Named by the panel from identity. Jobs the company asked
 * for itself have no sender and are not anybody's here.
 */
export interface DeliverySenderSummary {
    userId: UUID;
    /** Every job they asked for, including quotes they never accepted. */
    jobs: number;
    deliveredJobs: number;
    lastJobAt: IsoDateTime;
}

/** `GET /company/senders`, most recent sender first. */
export type DeliverySendersPage = Paginated<DeliverySenderSummary>;

/**
 * What a quote costs: `base + round(metres × perKilometre / 1000)`, in minor units of `currency`. The distance is a
 * straight line, so the quote stays a floor whatever these are set to.
 */
export interface DeliveryFeeSettings {
    currency: string;
    baseFeeMinor: number;
    perKilometreMinor: number;
    /** True while the company has never set its own prices and the service's defaults apply. */
    isDefault: boolean;
    updatedAt: Nullable<IsoDateTime>;
}

/** `PUT /company/fee-settings`. Applies to quotes made afterwards; a quote already given keeps its price. */
export interface UpdateDeliveryFeeSettingsRequest {
    currency: string;
    baseFeeMinor: number;
    perKilometreMinor: number;
}

/** Quoted fees of a day's delivered jobs in one currency. Quoted, not earned: nothing settles a fee yet. */
export interface DeliveryQuotedFeeTotal {
    currency: string;
    quotedFeeMinor: number;
}

/**
 * One day of the jobs requested on it, in the report's time zone: how many were asked for, and how those ended. A job
 * requested late and delivered after midnight counts on the day it was asked for.
 */
export interface DeliveryDailyTotals {
    /** `YYYY-MM-DD`. */
    date: string;
    requested: number;
    delivered: number;
    cancelled: number;
    /** No courier was found, or the sender let the quote run out. */
    expired: number;
    /** Mobility refused the request: a fault on Iveri's side rather than the company's. */
    failed: number;
    /** The courier could not hand it over and took it back (returning or returned). */
    returned: number;
    /** Sum of the quoted fees of that day's delivered jobs, per currency. */
    deliveredQuotedFees: DeliveryQuotedFeeTotal[];
    /** Sum of what that day's returned jobs cost their senders, per currency. Never part of the quoted fees. */
    returnFees: DeliveryReturnFeeTotal[];
}

/** `GET /company/reports/daily?days=&timeZone=`: oldest day first, every day present, zeroes included. */
export interface DeliveryDailyReport {
    timeZone: string;
    from: string;
    to: string;
    days: DeliveryDailyTotals[];
}

/**
 * One courier's work in a report's period, keyed by their Mobility worker: the jobs requested in the period that they
 * delivered or brought back. Fees are quoted, not earned; `deliveryMinutes` runs from collection to the door, summed over
 * the delivered jobs so a client can average it.
 */
export interface DeliveryCourierPeriodTotals {
    courierWorkerId: UUID;
    /** Null only in the moment after acceptance while Delivery resolves the worker to a person. */
    courierUserId: Nullable<UUID>;
    deliveredJobs: number;
    /** Jobs they could not hand over and took back (returning or returned). */
    returnedJobs: number;
    /** Straight-line distance of the delivered jobs, as quoted. */
    deliveredDistanceMeters: number;
    deliveryMinutes: number;
    deliveredQuotedFees: DeliveryQuotedFeeTotal[];
    /** Problems senders reported about this courier's jobs of the period. */
    issues: number;
    /**
     * How many senders prefer this courier now, whatever the period; null for one or two, so a count never points at a
     * sender. Zero is said.
     */
    preferredBySenders: Nullable<number>;
    /** How many senders do not want this courier again; null for one or two, as above. */
    avoidedBySenders: Nullable<number>;
}

/**
 * `GET /company/reports/couriers?days=&timeZone=`: every courier who delivered or brought back a job in the period,
 * most delivered first. A job counts on the day it was asked for, as in the daily report.
 */
export interface DeliveryCourierReport {
    timeZone: string;
    from: string;
    to: string;
    couriers: DeliveryCourierPeriodTotals[];
}
