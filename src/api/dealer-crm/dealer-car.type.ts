import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerFuel, DealerGearbox, DealerMileageUnit, DealerSteeringSide } from './dealer-car-detail.enum.js';
import type { DealerCarExit } from './dealer-car-exit.enum.js';
import type { DealerCarHold } from './dealer-car-hold.type.js';
import type { DealerCarOwner } from './dealer-car-owner.enum.js';
import type { DealerCarSource } from './dealer-car-source.enum.js';
import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerDeadlineKind } from './dealer-deadline-kind.enum.js';
import type { DealerDeadline } from './dealer-deadline.type.js';
import type { DealerDealKind, DealerDealStatus } from './dealer-deal.enum.js';
import type { DealerMoney } from './dealer-money.type.js';
import type { DealerPhotoMoment } from './dealer-photo-moment.enum.js';
import type { DealerShipmentBrief } from './dealer-shipment.type.js';

/** The facts about a car, as somebody types them. A calendar date is `YYYY-MM-DD`. */
export interface DealerCarFacts {
    vin: Nullable<string>;
    make: string;
    model: string;
    year: Nullable<number>;
    engineCc: Nullable<number>;
    fuel: Nullable<DealerFuel>;
    gearbox: Nullable<DealerGearbox>;
    steeringSide: Nullable<DealerSteeringSide>;
    mileage: Nullable<number>;
    mileageUnit: Nullable<DealerMileageUnit>;
    colour: Nullable<string>;
    plateNumber: Nullable<string>;
    /** Where the car stands, in the company's own words: a yard, a port, a workshop. */
    place: Nullable<string>;
    /** The day the car should arrive, and who said so. A client is only ever shown the month. */
    expectedOn: Nullable<string>;
    expectedSource: Nullable<string>;
    note: Nullable<string>;
}

export interface DealerCarPrice {
    asking: Nullable<DealerMoney>;
    /** The least it may go for, so somebody can bargain without learning what it cost. */
    lowest: Nullable<DealerMoney>;
}

/** The client a car is for, as its row and its page name them. */
export interface DealerCarClient {
    id: UUID;
    name: string;
}

export interface DealerCarDeal {
    id: UUID;
    kind: DealerDealKind;
    status: DealerDealStatus;
}

/** A car in a list. What the reader may not see is null, and never sent. */
export interface DealerCarRow {
    id: UUID;
    vin: Nullable<string>;
    make: string;
    model: string;
    year: Nullable<number>;
    colour: Nullable<string>;
    source: DealerCarSource;
    owner: DealerCarOwner;
    stage: DealerCarStage;
    /** The day it reached this stage. */
    stageSince: string;
    place: Nullable<string>;
    expectedOn: Nullable<string>;
    /** Days since the company got it, until it was handed over. */
    daysHeld: number;
    thumbnailUrl: Nullable<string>;
    /** Null without `dealer-crm:client:read`, and for a car of the lot. */
    client: Nullable<DealerCarClient>;
    /** Null without `dealer-crm:listing:read`. */
    price: Nullable<DealerCarPrice>;
    /** Whether visitors see it on the company's site. */
    isPublished: boolean;
    /** Jobs somebody still has to finish. */
    openWorkCount: number;
    /** The last day it is kept for somebody, or null. */
    heldUntil: Nullable<string>;
}

export interface DealerCarStageEvent {
    id: UUID;
    stage: DealerCarStage;
    occurredOn: string;
    note: Nullable<string>;
    recordedByUserId: UUID;
    recordedAt: IsoDateTime;
}

export interface DealerCarPhoto {
    id: UUID;
    moment: DealerPhotoMoment;
    /** Whether the client sees it through their link. Off until somebody turns it on. */
    isForClient: boolean;
    /** Its place on the public site and in an advert, from 0, or null when it is on neither. */
    publicPosition: Nullable<number>;
    url: string;
    thumbnailUrl: string;
    createdAt: IsoDateTime;
}

export interface DealerCarDeadline extends DealerDeadline {
    carId: UUID;
}

/** `GET /cars/:carId`. */
export interface DealerCar extends DealerCarFacts {
    id: UUID;
    source: DealerCarSource;
    owner: DealerCarOwner;
    stage: DealerCarStage;
    stageSince: string;
    acquiredOn: string;
    daysHeld: number;
    exit: Nullable<DealerCarExit>;
    /** ISO 3166-1 alpha-2, for a car sold abroad. */
    destinationCountry: Nullable<string>;
    /** Newest first. Corrections are lines of their own. */
    stageEvents: DealerCarStageEvent[];
    photos: DealerCarPhoto[];
    deadlines: DealerCarDeadline[];
    client: Nullable<DealerCarClient>;
    /** The open or finished deal. Null without `dealer-crm:deal:read`, and for a car of the lot. */
    deal: Nullable<DealerCarDeal>;
    /**
     * Whether the client has paid everything due by today, for whoever arranges the next step and may see no amount.
     * Null for a car of the lot, and without `dealer-crm:client:read`.
     */
    isPaidUpToToday: Nullable<boolean>;
    price: Nullable<DealerCarPrice>;
    isPublished: boolean;
    /** The unfinished shipment it is in, or else the last one that brought it. */
    shipment: Nullable<DealerShipmentBrief>;
    /** Jobs somebody still has to finish. Handing the car over with some open is allowed, so a screen says so first. */
    openWorkCount: number;
    requestId: Nullable<UUID>;
    /** Null while nobody waits for it, and from the day after the last one. */
    hold: Nullable<DealerCarHold>;
    /** The deal it was given in part payment for. Null for any other car, and without `dealer-crm:deal:read`. */
    tradeInDealId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

export interface CreateDealerCarRequest extends Partial<DealerCarFacts> {
    make: string;
    model: string;
    source: DealerCarSource;
    /** Defaults to the first stage of a car from that source. */
    stage?: DealerCarStage;
    /** The day the company got it. Defaults to today. */
    acquiredOn?: string;
}

export type UpdateDealerCarRequest = Partial<DealerCarFacts>;

/** `POST /cars/:carId/stage`: forwards or back. */
export interface MoveDealerCarRequest {
    stage: DealerCarStage;
    /** Defaults to today. Never in the future. */
    occurredOn?: string;
    note?: Nullable<string>;
}

/** `POST /cars/:carId/hand-over`, which also finishes the deal. */
export interface HandOverDealerCarRequest {
    occurredOn?: string;
    exit: DealerCarExit;
    destinationCountry?: Nullable<string>;
    note?: Nullable<string>;
    /** Why the car goes while money is owed. Needs `dealer-crm:deal:release-unpaid`. */
    unpaidReason?: Nullable<string>;
}

export interface SetDealerCarPriceRequest {
    currency: string;
    askingMinor: Nullable<number>;
    lowestMinor: Nullable<number>;
}

export interface UpdateDealerCarPhotoRequest {
    moment?: DealerPhotoMoment;
    isForClient?: boolean;
}

/** `POST /cars/:carId/deadlines` and `POST /shipments/:shipmentId/deadlines`. */
export interface CreateDealerCarDeadlineRequest {
    kind: DealerDeadlineKind;
    dueOn: string;
    note?: Nullable<string>;
    assigneeUserId?: Nullable<UUID>;
}

export interface UpdateDealerCarDeadlineRequest {
    dueOn?: string;
    note?: Nullable<string>;
    assigneeUserId?: Nullable<UUID>;
    isDone?: boolean;
}

/** `GET /cars/stages`: how many cars stand at each stage, with the same filters as the list except the stage. */
export interface DealerCarStageCount {
    stage: DealerCarStage;
    count: number;
}

/**
 * What `GET /cars` and `GET /cars/stages` take beside their other filters. A car with no asking price is left out as soon as
 * either bound is given, and one priced in another currency is compared at the latest rate kept. Asking for a range without
 * `dealer-crm:listing:read` is refused with 403, because the answer would tell the prices.
 */
export interface DealerCarPriceQuery {
    /** Hundredths, or whole units in a currency that has none. Both bounds are included. */
    priceFromMinor?: number;
    priceToMinor?: number;
    /** What the two bounds are in. Without it, the currency the company adds up in. */
    priceCurrency?: string;
}
