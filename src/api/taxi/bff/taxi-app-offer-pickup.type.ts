import type { Nullable } from '../../../type/nil.type.js';
import type { MobilityServiceType } from '../../mobility/mobility-service-type.enum.js';

/**
 * Where one of the driver's own offers would take them first, as `iveri-mobility-api` answers
 * `GET /dispatch-offers/:offerId/dispatch`: the service and the pickup, nothing about the passenger.
 *
 * The pickup is nullable because Mobility expires the coordinate a **terminal** dispatch searched from; a live offer
 * always has one.
 */
export interface TaxiAppOfferPickup {
    serviceType: MobilityServiceType;
    pickupLatitude: Nullable<number>;
    pickupLongitude: Nullable<number>;
}
