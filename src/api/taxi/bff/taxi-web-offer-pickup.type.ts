import type { Nullable } from '../../../type/nil.type.js';
import type { MobilityServiceType } from '../../mobility/mobility-service-type.enum.js';

/**
 * What a driver needs to decide on an offer before taking it: which service it is and where the pickup is, as
 * iveri-mobility-api answers `GET /dispatch-offers/:offerId/dispatch` for the caller's own offer.
 *
 * Both coordinates are nullable because Mobility redacts a terminal dispatch's pickup; a live offer always has one.
 * The destination and the fare are not part of it: Taxi says those only once the ride is the driver's.
 */
export interface TaxiWebOfferPickup {
    serviceType: MobilityServiceType;
    pickupLatitude: Nullable<number>;
    pickupLongitude: Nullable<number>;
}
