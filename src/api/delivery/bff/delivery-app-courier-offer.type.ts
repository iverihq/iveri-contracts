import type { MobilityDispatchOffer } from '../../mobility/mobility-dispatch-offer.type.js';
import type { DeliveryOfferParcel } from '../delivery-parcel.type.js';

import type { DeliveryAppOfferPickup } from './delivery-app-offer-pickup.type.js';
import type { DeliveryAppViewPart } from './delivery-app-view-part.type.js';

/** One pending offer with its pickup, so the offer card needs no read of its own. */
export interface DeliveryAppCourierOffer {
    offer: MobilityDispatchOffer;
    pickup: DeliveryAppViewPart<DeliveryAppOfferPickup>;
    /** What they would be carrying. A part too: without it the offer can still be taken. */
    parcel: DeliveryAppViewPart<DeliveryOfferParcel>;
}
