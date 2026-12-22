import type { MobilityDispatchOffer } from '../../mobility/mobility-dispatch-offer.type.js';
import type { DeliveryOfferParcel } from '../delivery-parcel.type.js';

import type { DeliveryWebOfferPickup } from './delivery-web-offer-pickup.type.js';
import type { DeliveryWebViewPart } from './delivery-web-view-part.type.js';

/** One pending offer on the courier's screen, with its pickup read beside it. */
export interface DeliveryWebCourierOffer {
    offer: MobilityDispatchOffer;
    /** A part: the card still shows (and can still be taken or declined) when its pickup could not be read. */
    pickup: DeliveryWebViewPart<DeliveryWebOfferPickup>;
    /** What they would be carrying. A part too: without it the offer can still be taken. */
    parcel: DeliveryWebViewPart<DeliveryOfferParcel>;
}
