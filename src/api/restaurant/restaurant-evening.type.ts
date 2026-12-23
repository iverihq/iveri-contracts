import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

/**
 * An evening a restaurant announces, such as live music or a tasting. It sells nothing: a table is booked as on any other
 * day. A branch has one at a time.
 */
export interface RestaurantEvening {
    id: UUID;
    branchId: UUID;
    title: LocalizedText;
    /** Plain text; line breaks are kept. */
    description: LocalizedText | null;
    imageUrl: string | null;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    calledOffAt: IsoDateTime | null;
    /** Why it was called off, when the restaurant said. Guests read it. */
    calledOffReason: LocalizedText | null;
    /** Bookings of its branch still standing that overlap it, whoever they came for. */
    bookingCount: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface RestaurantEveningPage {
    items: RestaurantEvening[];
    total: number;
    limit: number;
    offset: number;
}

/** The photo is sent apart, with `PUT /evenings/:id/image`. */
export interface CreateRestaurantEveningRequest {
    branchId: UUID;
    title: LocalizedText;
    description?: LocalizedText | null;
    /** Still to come, at most `RESTAURANT_EVENING_MAX_DAYS_AHEAD` days ahead. */
    startsAt: IsoDateTime;
    /** After the start, at most `RESTAURANT_EVENING_MAX_HOURS` hours later. */
    endsAt: IsoDateTime;
}

/** Only what is sent changes, until the evening ends. Nobody is told of a change. */
export interface UpdateRestaurantEveningRequest {
    title?: LocalizedText;
    description?: LocalizedText | null;
    startsAt?: IsoDateTime;
    endsAt?: IsoDateTime;
}

/** Everybody with an account and a booking during it is emailed once, and told that their table is still booked. */
export interface CallOffRestaurantEveningRequest {
    reason?: LocalizedText | null;
}

/** An evening as anybody reads it: one that has not ended and was not called off. */
export interface PublicRestaurantEvening {
    id: UUID;
    branchId: UUID;
    title: LocalizedText;
    description: LocalizedText | null;
    imageUrl: string | null;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
}

/** The evening a booking falls on, as its diner reads it. */
export interface MyRestaurantReservationEvening {
    id: UUID;
    title: LocalizedText;
    startsAt: IsoDateTime;
    endsAt: IsoDateTime;
    isCalledOff: boolean;
}
