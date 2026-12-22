import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarClient, DealerCarStageCount } from './dealer-car.type.js';
import type { DealerCostKind } from './dealer-cost-kind.enum.js';
import type { DealerDeadlineKind } from './dealer-deadline-kind.enum.js';
import type { DealerMoney } from './dealer-money.type.js';
import type { DealerTodayKind } from './dealer-today-kind.enum.js';

/** One thing that needs a person. The reader only gets the kinds their permissions let them act on. */
export interface DealerTodayItem {
    kind: DealerTodayKind;
    /** The cost, date, deal, lot, car, lead, test drive, shipment, shared bill or job behind it. */
    id: UUID;
    dueOn: string;
    /** Below zero when the day has passed. */
    daysLeft: number;
    carId: Nullable<UUID>;
    /** Make, model and year, or the lot's. */
    carName: Nullable<string>;
    client: Nullable<DealerCarClient>;
    dealId: Nullable<UUID>;
    requestId: Nullable<UUID>;
    leadId: Nullable<UUID>;
    /** The lead's name, for the kinds that have one. */
    leadName: Nullable<string>;
    shipmentId: Nullable<UUID>;
    /** The shipment's number, or its vessel or booking when it has none. */
    shipmentName: Nullable<string>;
    workItemId: Nullable<UUID>;
    /** Who sees to it, for a date or a job that names somebody. */
    assigneeUserId: Nullable<UUID>;
    /** When a test drive starts. */
    startsAt: Nullable<IsoDateTime>;
    amount: Nullable<DealerMoney>;
    deadlineKind: Nullable<DealerDeadlineKind>;
    costKind: Nullable<DealerCostKind>;
    /** What was written down. For a job, its title. */
    note: Nullable<string>;
}

/** `GET /today`. */
export interface DealerToday {
    /** The company's own calendar day. */
    date: string;
    items: DealerTodayItem[];
    stages: DealerCarStageCount[];
}
