import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerLeadHold } from './dealer-car-hold.type.js';
import type { DealerCarClient } from './dealer-car.type.js';
import type { DealerLeadKind, DealerLeadSource, DealerLeadStatus } from './dealer-lead.enum.js';
import type { DealerTestDrive } from './dealer-test-drive.type.js';
import type { DealerOfferedCar, DealerOfferedCarRequest } from './dealer-trade-in.type.js';
import type { DealerLeadMatch, DealerWantedCar, DealerWantedCarRequest } from './dealer-wanted-car.type.js';

/** The car somebody asked about, for whoever answers. */
export interface DealerLeadCar {
    id: UUID;
    make: string;
    model: string;
    year: Nullable<number>;
    publicNumber: Nullable<string>;
}

/** Somebody who may buy. Not a client until a person makes them one. */
export interface DealerLeadRow {
    id: UUID;
    kind: DealerLeadKind;
    source: DealerLeadSource;
    status: DealerLeadStatus;
    name: string;
    phone: Nullable<string>;
    car: Nullable<DealerLeadCar>;
    /** Whether they would like to give a car of their own in exchange. */
    hasOfferedCar: boolean;
    /** What they are looking for. Any kind of enquiry may carry it. */
    wantedCar: Nullable<DealerWantedCar>;
    assignedToUserId: Nullable<UUID>;
    nextStep: Nullable<string>;
    nextStepOn: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface DealerLeadNote {
    id: UUID;
    text: string;
    writtenByUserId: UUID;
    writtenAt: IsoDateTime;
}

/** `GET /leads/:leadId`. */
export interface DealerLead extends DealerLeadRow {
    email: Nullable<string>;
    message: Nullable<string>;
    /** The language to answer in, where it is known. */
    localeCode: Nullable<string>;
    /** The day they would like to come. A test drive is planned with its own route. */
    preferredOn: Nullable<string>;
    lostReason: Nullable<string>;
    /** The car they would give in exchange, as they described it. Deleted with the lead. */
    offeredCar: Nullable<DealerOfferedCar>;
    /** The company's cars that would suit them, newest first, and none once the lead is won or lost. */
    matches: DealerLeadMatch[];
    /** The cars kept for them. */
    holds: DealerLeadHold[];
    /** Null until they are made a client, and without `dealer-crm:client:read`. */
    client: Nullable<DealerCarClient>;
    /** Newest first. */
    notes: DealerLeadNote[];
    testDrives: DealerTestDrive[];
    /** The day it is deleted for good, with its notes and test drives. Null once the person has a deal. */
    deletesOn: Nullable<string>;
}

/** `GET /leads?status=&source=&assignedToUserId=&isOpen=&search=&after=&limit=`. */
export interface DealerLeadQuery {
    status?: DealerLeadStatus;
    kind?: DealerLeadKind;
    assignedToUserId?: UUID;
    /** New or in progress. */
    isOpen?: boolean;
    carId?: UUID;
    search?: string;
    after?: string;
    limit?: number;
}

/** `POST /leads`: somebody who rang, came or wrote elsewhere. */
export interface CreateDealerLeadRequest {
    kind: DealerLeadKind;
    source: Exclude<DealerLeadSource, DealerLeadSource.SITE>;
    name: string;
    phone?: Nullable<string>;
    email?: Nullable<string>;
    message?: Nullable<string>;
    localeCode?: Nullable<string>;
    carId?: Nullable<UUID>;
    preferredOn?: Nullable<string>;
    offeredCar?: Nullable<DealerOfferedCarRequest>;
    /** Asked for with `wanted-car`. In a change, what is sent stands in place of the whole of it. */
    wantedCar?: Nullable<DealerWantedCarRequest>;
    assignedToUserId?: Nullable<UUID>;
    nextStep?: Nullable<string>;
    nextStepOn?: Nullable<string>;
}

/** `PATCH /leads/:leadId`. */
export interface UpdateDealerLeadRequest extends Partial<Omit<CreateDealerLeadRequest, 'source'>> {
    status?: DealerLeadStatus;
    /** Kept only while the lead is lost. */
    lostReason?: Nullable<string>;
}

/** `POST /leads/:leadId/notes`. */
export interface CreateDealerLeadNoteRequest {
    text: string;
}

/**
 * `POST /leads/:leadId/client`: makes them a client from what they left, or links the client they already are. Needs
 * `dealer-crm:client:manage` too.
 */
export interface ConvertDealerLeadRequest {
    clientId?: Nullable<UUID>;
}
