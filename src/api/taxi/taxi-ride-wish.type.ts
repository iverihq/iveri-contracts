import type { UUID } from '../../type/uuid.type.js';

import type { TaxiRideWish } from './taxi-ride-wish.enum.js';

/**
 * `GET` and `PUT /usual-wishes`: the wishes a passenger keeps as their usual ones, for a request form to start from.
 * They reach a ride only when that ride is asked for with them. An empty list is none.
 */
export interface TaxiUsualWishes {
    wishes: TaxiRideWish[];
}

/**
 * `GET /offer-wishes/:dispatchId`: what the passenger behind one of the driver's offers asked for, read before the
 * driver accepts. Nothing else about the ride or the passenger is in it. 404 once the ride is no longer looking for a
 * driver.
 */
export interface TaxiOfferWishes {
    dispatchId: UUID;
    wishes: TaxiRideWish[];
}
