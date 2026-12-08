import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

/**
 * Days a branch is closed: a public holiday, a private event. `startsOn` and `endsOn` are calendar days
 * (`YYYY-MM-DD`), both included, read in the branch's own zone. Nothing can be booked or ordered online for them;
 * staff can still book a table, for the party the day was closed for.
 */
export interface RestaurantBranchClosure {
    id: UUID;
    branchId: UUID;
    startsOn: string;
    endsOn: string;
    /** What a diner reads beside the dates, such as "New Year". Null says only that the branch is closed. */
    reason: Nullable<LocalizedText>;
    /** Bookings still booked or seated on these days. Closing does not cancel them; staff call the guests. */
    bookedReservationCount: number;
    /** Takeaway and delivery orders still under way that are wanted on these days. Closing does not cancel them. */
    scheduledOrderCount: number;
    createdAt: IsoDateTime;
}

export interface CreateRestaurantBranchClosureRequest {
    startsOn: string;
    endsOn: string;
    reason?: Nullable<LocalizedText>;
}

/** A closure as a diner reads it. */
export interface PublicRestaurantBranchClosure {
    startsOn: string;
    endsOn: string;
    reason: Nullable<LocalizedText>;
}
