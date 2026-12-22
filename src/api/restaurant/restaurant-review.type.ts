import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { RestaurantReviewKind } from './restaurant-review-kind.enum.js';
import type { RestaurantReviewStatus } from './restaurant-review-status.enum.js';

export interface RestaurantReview {
    id: UUID;
    kind: RestaurantReviewKind;
    /** The order it is about; null for a visit's. */
    orderId: UUID | null;
    /** The booking it is about, and when it was for; both null for an order's. */
    reservationId: UUID | null;
    visitedAt: IsoDateTime | null;
    authorName: string;
    rating: number;
    comment: string | null;
    status: RestaurantReviewStatus;
    reply: string | null;
    repliedAt: IsoDateTime | null;
    createdAt: IsoDateTime;
}

export interface RestaurantReviewPage {
    items: RestaurantReview[];
    total: number;
}

/** Only somebody whose order was completed can write one. */
export interface SubmitRestaurantReviewRequest {
    trackingToken: string;
    rating: number;
    comment?: string | null;
}

/** A diner saying how a visit was, once for each completed booking and within `RESTAURANT_VISIT_REVIEW_DAYS` of it. */
export interface ReviewMyRestaurantReservationRequest {
    /** A whole number from 1 to 5. */
    rating: number;
    comment?: string | null;
}

export interface ReplyRestaurantReviewRequest {
    reply: string | null;
}

export interface PublicRestaurantReview {
    id: UUID;
    kind: RestaurantReviewKind;
    authorName: string;
    rating: number;
    comment: string | null;
    reply: string | null;
    createdAt: IsoDateTime;
}

export interface PublicRestaurantReviews {
    /** Null until somebody has been published, never zero. */
    averageRating: number | null;
    count: number;
    items: PublicRestaurantReview[];
}
