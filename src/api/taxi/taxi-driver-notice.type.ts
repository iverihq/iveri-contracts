import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** What a taxi company tells all of its drivers: a closed road, a meeting, a changed rule. */
export interface TaxiDriverNotice {
    id: UUID;
    text: string;
    createdAt: IsoDateTime;
    /** When drivers stop seeing it. */
    expiresAt: IsoDateTime;
}

/** `GET /driver-notices`: the notices a driver is shown now, newest first. */
export interface TaxiOwnDriverNotice extends TaxiDriverNotice {
    /** When this driver said they had read it; null until then. */
    readAt: Nullable<IsoDateTime>;
}

/** A driver who said they read a notice. The panel names them from identity. */
export interface TaxiDriverNoticeReader {
    userId: UUID;
    readAt: IsoDateTime;
}

/** `GET /company/driver-notices`: newest first, those no longer shown included for a while. */
export interface TaxiCompanyDriverNotice extends TaxiDriverNotice {
    publishedByUserId: Nullable<UUID>;
    /** Whether drivers see it now, by the service's clock. */
    isShown: boolean;
    readers: TaxiDriverNoticeReader[];
}

/** `POST /company/driver-notices`. */
export interface PublishTaxiDriverNoticeRequest {
    text: string;
    /** How many days drivers see it for. */
    days: number;
}
