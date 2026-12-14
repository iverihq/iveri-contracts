import type { Nullable } from '../../../type/nil.type.js';
import type { MobilityServiceType } from '../../mobility/mobility-service-type.enum.js';

/**
 * What a courier needs to decide on an offer before taking it: which service it is and where the pickup is, as
 * iveri-mobility-api answers `GET /dispatch-offers/:offerId/dispatch` for the caller's own offer.
 *
 * Both coordinates are nullable because Mobility redacts a terminal dispatch's pickup; a live offer always has one.
 * The drop-off and the fee are not part of it: Delivery says those only once the job is the courier's.
 */
export interface DeliveryWebOfferPickup {
    serviceType: MobilityServiceType;
    pickupLatitude: Nullable<number>;
    pickupLongitude: Nullable<number>;
}
