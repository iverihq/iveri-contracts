import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerLeadCar } from './dealer-lead.type.js';
import type { DealerTestDriveStatus } from './dealer-test-drive-status.enum.js';

/** Who drives which car and when. A car is out with one person at a time. */
export interface DealerTestDrive {
    id: UUID;
    leadId: UUID;
    /** The lead's name and phone, for whoever hands over the keys. */
    name: string;
    phone: Nullable<string>;
    car: DealerLeadCar;
    startsAt: IsoDateTime;
    minutes: number;
    status: DealerTestDriveStatus;
    /** Whether somebody looked at their driving licence. Nothing on it is written down, and no picture is kept. */
    isLicenceSeen: boolean;
    accompaniedByUserId: Nullable<UUID>;
    note: Nullable<string>;
}

/** `GET /test-drives?from=&to=&carId=`: both days included, by the company's clock. */
export interface DealerTestDriveQuery {
    from: string;
    to: string;
    carId?: UUID;
}

/** `POST /leads/:leadId/test-drives`. */
export interface CreateDealerTestDriveRequest {
    carId: UUID;
    startsAt: IsoDateTime;
    /** Defaults to 30. */
    minutes?: number;
    accompaniedByUserId?: Nullable<UUID>;
    note?: Nullable<string>;
}

/** `PATCH /test-drives/:testDriveId`. A drive is `done` only with the licence seen. */
export interface UpdateDealerTestDriveRequest extends Partial<CreateDealerTestDriveRequest> {
    status?: DealerTestDriveStatus;
    isLicenceSeen?: boolean;
}
