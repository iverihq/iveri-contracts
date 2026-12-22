import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** What a delivery company tells all of its couriers: a closed road, a meeting, a changed rule. */
export interface DeliveryCourierNotice {
    id: UUID;
    text: string;
    createdAt: IsoDateTime;
    /** When couriers stop seeing it. */
    expiresAt: IsoDateTime;
}

/** `GET /courier-notices`: the notices a courier is shown now, newest first. */
export interface DeliveryOwnCourierNotice extends DeliveryCourierNotice {
    /** When this courier said they had read it; null until then. */
    readAt: Nullable<IsoDateTime>;
}

/** A courier who said they read a notice. The panel names them from identity. */
export interface DeliveryCourierNoticeReader {
    userId: UUID;
    readAt: IsoDateTime;
}

/** `GET /company/courier-notices`: newest first, those no longer shown included for a while. */
export interface DeliveryCompanyCourierNotice extends DeliveryCourierNotice {
    publishedByUserId: Nullable<UUID>;
    /** Whether couriers see it now, by the service's clock. */
    isShown: boolean;
    readers: DeliveryCourierNoticeReader[];
}

/** `POST /company/courier-notices`. */
export interface PublishDeliveryCourierNoticeRequest {
    text: string;
    /** How many days couriers see it for. */
    days: number;
}
