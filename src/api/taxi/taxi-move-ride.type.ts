import type { IsoDateTime } from '../../type/iso-date-time.type.js';

/**
 * `POST /rides/:rideId/move` by its passenger, and `POST /company/rides/:rideId/move` for a ride the company booked for a
 * caller: a ride booked ahead is to be collected at another time. The fare that was agreed stays.
 */
export interface MoveTaxiRideRequest {
    scheduledFor: IsoDateTime;
}
