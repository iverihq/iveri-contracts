import type { MobilityDispatchOffer } from '../../mobility/mobility-dispatch-offer.type.js';

import type { TaxiWebOfferPickup } from './taxi-web-offer-pickup.type.js';
import type { TaxiWebViewPart } from './taxi-web-view-part.type.js';

/** One pending offer on the driver's screen, with its pickup read beside it. */
export interface TaxiWebDriverOffer {
    offer: MobilityDispatchOffer;
    /** A part: the card still shows (and can still be taken or declined) when its pickup could not be read. */
    pickup: TaxiWebViewPart<TaxiWebOfferPickup>;
}
