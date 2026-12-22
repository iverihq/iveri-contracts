import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarStage } from './dealer-car-stage.enum.js';
import type { DealerCarClient } from './dealer-car.type.js';
import type { DealerDeadlineKind } from './dealer-deadline-kind.enum.js';
import type { DealerShipmentBrief } from './dealer-shipment.type.js';

/** A day something must happen by, typed by a person. It belongs to a car or to a shipment. */
export interface DealerDeadline {
    id: UUID;
    kind: DealerDeadlineKind;
    dueOn: string;
    note: Nullable<string>;
    /** Who sees to it. */
    assigneeUserId: Nullable<UUID>;
    doneAt: Nullable<IsoDateTime>;
}

/** A car as a list of dates or jobs names it. */
export interface DealerCarBrief {
    id: UUID;
    vin: Nullable<string>;
    make: string;
    model: string;
    year: Nullable<number>;
    plateNumber: Nullable<string>;
    stage: DealerCarStage;
    /** Where it stands, in the company's own words. */
    place: Nullable<string>;
    thumbnailUrl: Nullable<string>;
}

export interface DealerDeadlineRow extends DealerDeadline {
    /** Below zero when the day has passed. */
    daysLeft: number;
    /** One of these two is set. */
    car: Nullable<DealerCarBrief>;
    shipment: Nullable<DealerShipmentBrief>;
    /** Whose car it is. Null for a shipment, a car of the lot, and a client the reader may not see. */
    client: Nullable<DealerCarClient>;
}

/** `GET /deadlines`, soonest first; the done ones latest first. */
export interface DealerDeadlineList {
    /** The company's own calendar day. */
    date: string;
    items: DealerDeadlineRow[];
    /** There are more than the list holds: ask for fewer days. */
    isCut: boolean;
}

export interface DealerDeadlineQuery {
    /** Defaults to false. True needs `from` and `to`, the days they were done, at most `listDays` apart. */
    isDone?: boolean;
    /** For open dates, the day they are due. */
    from?: string;
    to?: string;
    kind?: DealerDeadlineKind;
    assigneeUserId?: UUID;
}
