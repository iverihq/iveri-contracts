import type { IsoDateTime } from '../../type/iso-date-time.type.js';

/**
 * The person collecting an online order saying they are here (`PUT /public/:slug/orders/:trackingToken/arrival`). Said
 * again, it changes the words and keeps the time.
 */
export interface SayRestaurantOrderArrivedRequest {
    /** How to find them, a car or a coat say. */
    note?: string | null;
}

/** Staff giving a diner another time for an online order that is not ready. A later one is emailed where it can be. */
export interface SetRestaurantOrderExpectedTimeRequest {
    expectedAt: IsoDateTime;
}
