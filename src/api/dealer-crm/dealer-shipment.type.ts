import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerCarClient } from './dealer-car.type.js';
import type { DealerCostKind } from './dealer-cost-kind.enum.js';
import type { DealerDeadline } from './dealer-deadline.type.js';
import type { DealerTotal, DealerValuedMoney } from './dealer-money.type.js';
import type { DealerShipmentKind, DealerShipmentStatus, DealerSplitMethod } from './dealer-shipment.enum.js';

/** What somebody types about a shipment. A calendar date is `YYYY-MM-DD`. */
export interface DealerShipmentFacts {
    kind: DealerShipmentKind;
    /** The container's or the lorry's own number. */
    number: Nullable<string>;
    bookingNumber: Nullable<string>;
    carrierName: Nullable<string>;
    vesselName: Nullable<string>;
    originPort: Nullable<string>;
    destinationPort: Nullable<string>;
    /** The day it should arrive, and who said so. Copied to its cars, whose clients are only ever shown the month. */
    expectedOn: Nullable<string>;
    expectedSource: Nullable<string>;
    note: Nullable<string>;
}

/** A shipment as a car's page and a list of dates name it. */
export interface DealerShipmentBrief {
    id: UUID;
    kind: DealerShipmentKind;
    number: Nullable<string>;
    vesselName: Nullable<string>;
    status: DealerShipmentStatus;
}

/** `GET /shipments`. */
export interface DealerShipmentRow extends DealerShipmentBrief {
    bookingNumber: Nullable<string>;
    carrierName: Nullable<string>;
    originPort: Nullable<string>;
    destinationPort: Nullable<string>;
    expectedOn: Nullable<string>;
    /** The day it reached its present state, or was entered. */
    statusSince: string;
    carCount: number;
    /** The soonest open date of the shipment itself. */
    nextDeadlineOn: Nullable<string>;
}

export type DealerShipmentPage = CursorPage<DealerShipmentRow>;

export interface DealerShipmentQuery {
    /** True for those not unloaded yet, false for the finished. */
    isOpen?: boolean;
    status?: DealerShipmentStatus;
    search?: string;
    after?: string;
    limit?: number;
}

export interface DealerShipmentCar {
    carId: UUID;
    vin: Nullable<string>;
    make: string;
    model: string;
    year: Nullable<number>;
    colour: Nullable<string>;
    stage: DealerCarStage;
    thumbnailUrl: Nullable<string>;
    /** Null for a car of the lot, and for a client the reader may not see. */
    client: Nullable<DealerCarClient>;
}

/** `GET /shipments/:shipmentId`. **Holds no amount and no sign of one**: the bills are a route of their own. */
export interface DealerShipment extends DealerShipmentFacts {
    id: UUID;
    status: DealerShipmentStatus;
    /** Null for a state it skipped or has not reached. */
    loadedOn: Nullable<string>;
    departedOn: Nullable<string>;
    arrivedOn: Nullable<string>;
    unloadedOn: Nullable<string>;
    /** In the order they joined. */
    cars: DealerShipmentCar[];
    deadlines: DealerDeadline[];
    createdAt: IsoDateTime;
}

export interface CreateDealerShipmentRequest extends Partial<DealerShipmentFacts> {
    kind: DealerShipmentKind;
    /** Cars to put in it at once. */
    carIds?: UUID[];
}

export type UpdateDealerShipmentRequest = Partial<DealerShipmentFacts>;

/** `POST /shipments/:shipmentId/status`: forwards or back. Going back clears the later days and moves no car. */
export interface MoveDealerShipmentRequest {
    status: DealerShipmentStatus;
    /** Defaults to today. Never in the future, and never before the day of an earlier state. */
    occurredOn?: string;
    /**
     * Whether its cars go to the stage this state means, unless they are already further. Defaults to true. A lorry
     * never moves a car: the stages speak of a sea.
     */
    moveCars?: boolean;
}

export interface AddDealerShipmentCarsRequest {
    carIds: UUID[];
}

/** One car's part of a shared bill, which is also a cost of that car. */
export interface DealerShipmentCostShare {
    carId: UUID;
    amountMinor: number;
    /** In the currency the company adds up in. Null while a rate is missing. */
    valueMinor: Nullable<number>;
}

/** A bill for the whole shipment. It never changes: a mistake is taken back by a line of its own, for every car. */
export interface DealerShipmentCost {
    id: UUID;
    kind: DealerCostKind;
    supplierName: Nullable<string>;
    note: Nullable<string>;
    /** Its value is the sum of its shares' values, so a shipment and its cars never differ by a cent. */
    money: DealerValuedMoney;
    split: DealerSplitMethod;
    /** They add up to the bill exactly. */
    shares: DealerShipmentCostShare[];
    /** False once a car has joined that this bill was not split over. */
    coversEveryCar: boolean;
    spentOn: string;
    dueOn: Nullable<string>;
    paidOn: Nullable<string>;
    /** The bill this line takes back. */
    correctsCostId: Nullable<UUID>;
    isCorrected: boolean;
    recordedByUserId: UUID;
    recordedAt: IsoDateTime;
}

/** `GET /shipments/:shipmentId/costs`, for somebody who may see the costs of bringing a car here. */
export interface DealerShipmentCosts {
    items: DealerShipmentCost[];
    total: DealerTotal;
}

export interface DealerSplitWeight {
    carId: UUID;
    weight: number;
}

export interface DealerSplitAmount {
    carId: UUID;
    amountMinor: number;
}

/**
 * `POST /shipments/:shipmentId/costs`. Split over the cars in it now: `weights` or `amounts` name every one of them, once,
 * and only with the method of that name.
 */
export interface CreateDealerShipmentCostRequest {
    kind: DealerCostKind;
    currency: string;
    amountMinor: number;
    spentOn: string;
    dueOn?: Nullable<string>;
    paidOn?: Nullable<string>;
    supplierName?: Nullable<string>;
    note?: Nullable<string>;
    split: DealerSplitMethod;
    weights?: DealerSplitWeight[];
    amounts?: DealerSplitAmount[];
}
