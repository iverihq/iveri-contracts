import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerCarClient } from './dealer-car.type.js';

/** Who a car is kept for, when they are not a client yet. */
export interface DealerHoldLead {
    id: UUID;
    name: string;
}

/**
 * A car kept for somebody until the end of a day. **It takes no money and ends by itself**: a deposit is a payment on a
 * deal. Visitors read only that the car is reserved.
 */
export interface DealerCarHold {
    /** The last day it is kept, by the company's calendar. */
    until: string;
    /** Null without `dealer-crm:lead:read`, and when it is kept for a client. */
    lead: Nullable<DealerHoldLead>;
    /** Null without `dealer-crm:client:read`, and when it is kept for somebody who is not one. */
    client: Nullable<DealerCarClient>;
    note: Nullable<string>;
    heldByUserId: UUID;
    heldAt: IsoDateTime;
}

/**
 * `PUT /cars/:carId/hold`, answered with the car: keeps it for one person, or changes the day or the note of their own
 * hold. Exactly one of the two ids is sent. `DELETE` on the same address ends it.
 */
export interface HoldDealerCarRequest {
    leadId?: Nullable<UUID>;
    clientId?: Nullable<UUID>;
    /** Today at the earliest, and at most `DEALER_LIMITS.holdDays` ahead. */
    until: string;
    note?: Nullable<string>;
}

/** A car kept for the person of an enquiry. */
export interface DealerLeadHold {
    carId: UUID;
    until: string;
}
