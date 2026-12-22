import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarBrief } from './dealer-deadline.type.js';
import type { DealerPartState, DealerWorkKind, DealerWorkListState, DealerWorkStatus } from './dealer-work.enum.js';

/** A part a job needs. **Never an amount**: what it cost is a cost of the car that names the job. */
export interface DealerWorkPart {
    id: UUID;
    name: string;
    quantity: number;
    state: DealerPartState;
    note: Nullable<string>;
}

/**
 * A job on a car. **Holds no cost, and no sign that there is one**: a mechanic and a salesperson read it. A bill for it is
 * recorded with `workItemId` through `POST /cars/:carId/costs`.
 */
export interface DealerWorkItem {
    id: UUID;
    car: DealerCarBrief;
    kind: DealerWorkKind;
    title: string;
    note: Nullable<string>;
    status: DealerWorkStatus;
    waitingFor: Nullable<string>;
    isUrgent: boolean;
    dueOn: Nullable<string>;
    /** A colleague. A workshop outside the company is named instead, or both. */
    assigneeUserId: Nullable<UUID>;
    workshopName: Nullable<string>;
    /** Whether the client reads its title and whether it is done, once signed in. Off until somebody turns it on. */
    isForClient: boolean;
    parts: DealerWorkPart[];
    startedOn: Nullable<string>;
    doneOn: Nullable<string>;
    doneByUserId: Nullable<UUID>;
    createdByUserId: UUID;
    createdAt: IsoDateTime;
}

/** `GET /work`: open jobs urgent first, then by day; finished ones latest first. */
export interface DealerWorkList {
    /** The company's own calendar day. */
    date: string;
    items: DealerWorkItem[];
    /** There are more than the list holds: ask for less. */
    isCut: boolean;
}

export interface DealerWorkQuery {
    /** Defaults to `open`. `done` needs `carId`, or `from` and `to` at most `listDays` apart; `all` needs `carId`. */
    state?: DealerWorkListState;
    carId?: UUID;
    assigneeUserId?: UUID;
    /** The days jobs were done. */
    from?: string;
    to?: string;
}

export interface CreateDealerWorkPartRequest {
    name: string;
    /** Defaults to 1. */
    quantity?: number;
    /** Defaults to `needed`. */
    state?: DealerPartState;
    note?: Nullable<string>;
}

export type UpdateDealerWorkPartRequest = Partial<CreateDealerWorkPartRequest>;

/** `POST /cars/:carId/work`. */
export interface CreateDealerWorkRequest {
    kind: DealerWorkKind;
    title: string;
    note?: Nullable<string>;
    isUrgent?: boolean;
    dueOn?: Nullable<string>;
    assigneeUserId?: Nullable<UUID>;
    workshopName?: Nullable<string>;
    isForClient?: boolean;
    parts?: CreateDealerWorkPartRequest[];
}

export type UpdateDealerWorkRequest = Partial<Omit<CreateDealerWorkRequest, 'parts'>>;

/** `POST /work/:workItemId/status`. Any state follows any other; opening a finished job clears the day it was done. */
export interface MoveDealerWorkRequest {
    status: DealerWorkStatus;
    /** The day it was begun or done. Defaults to today. Never in the future. */
    occurredOn?: string;
    /** Only with `waiting`. */
    waitingFor?: Nullable<string>;
}
