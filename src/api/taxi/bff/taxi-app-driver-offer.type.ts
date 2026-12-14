import type { MobilityDispatchOffer } from '../../mobility/mobility-dispatch-offer.type.js';

import type { TaxiAppOfferPickup } from './taxi-app-offer-pickup.type.js';
import type { TaxiAppViewPart } from './taxi-app-view-part.type.js';

/** One pending offer with its pickup, so the offer card needs no read of its own. */
export interface TaxiAppDriverOffer {
    offer: MobilityDispatchOffer;
    pickup: TaxiAppViewPart<TaxiAppOfferPickup>;
}
