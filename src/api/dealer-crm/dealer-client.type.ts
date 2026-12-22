import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerClientKind } from './dealer-client-kind.enum.js';

/** What is kept about a client. No picture of an identity card or a passport, on purpose. */
export interface DealerClientFacts {
    kind: DealerClientKind;
    /** A person's full name, or a company's. */
    name: string;
    phone: Nullable<string>;
    secondPhone: Nullable<string>;
    email: Nullable<string>;
    /** The language they are written to in: `en`, `ka` or `ru`. */
    localeCode: Nullable<string>;
    /** How they found the company, in its own words. */
    heardFrom: Nullable<string>;
    note: Nullable<string>;
}

export interface DealerClientRow {
    id: UUID;
    kind: DealerClientKind;
    name: string;
    phone: Nullable<string>;
    carCount: number;
    createdAt: IsoDateTime;
}

export interface DealerClientCar {
    id: UUID;
    make: string;
    model: string;
    year: Nullable<number>;
    stage: DealerCarStage;
}

export interface DealerClient extends DealerClientFacts {
    id: UUID;
    /** The last three digits, or null where no number is kept. */
    personalNumberLastThree: Nullable<string>;
    cars: DealerClientCar[];
    openRequestCount: number;
    createdAt: IsoDateTime;
}

export interface CreateDealerClientRequest extends Partial<DealerClientFacts> {
    kind: DealerClientKind;
    name: string;
    /** Encrypted before it is stored, and never sent back whole except by its own route. */
    personalNumber?: Nullable<string>;
}

export type UpdateDealerClientRequest = Partial<CreateDealerClientRequest>;

/** `POST /clients/:clientId/personal-number/reveal`. A POST because each reading is written down. */
export interface DealerPersonalNumber {
    personalNumber: string;
}
