import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The breaks a courier can choose from, in minutes. */
export const DELIVERY_BREAK_MINUTES = [15, 30, 45, 60, 90, 120] as const;

/** A courier off shift who said when they mean to be back. A plan, not a promise: nothing starts a shift by itself. */
export interface DeliveryCourierBreak {
    startedAt: IsoDateTime;
    /** When they mean to be back. It can be over: they have not come back yet. */
    until: IsoDateTime;
}

/** `GET` and `PUT /courier-break`, by the courier themselves; `DELETE` ends it and answers nothing. */
export interface DeliveryOwnCourierBreak {
    /** Null when they are on no break. One that ended long ago reads as none: they went home. */
    break: Nullable<DeliveryCourierBreak>;
}

/** `PUT /courier-break`: begins a break, or gives the one under way a new end counted from now. */
export interface StartDeliveryCourierBreakRequest {
    /** One of `DELIVERY_BREAK_MINUTES`. */
    minutes: number;
}

/** One courier on a break, for the company. */
export interface DeliveryCourierOnBreak extends DeliveryCourierBreak {
    courierUserId: UUID;
}

/** `GET /company/courier-breaks`: who is on a break now, the one due back first at the top. No history is kept. */
export interface DeliveryCourierBreakList {
    breaks: DeliveryCourierOnBreak[];
}
