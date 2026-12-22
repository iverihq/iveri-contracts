import type { MobilityDispatchOffer } from '../../mobility/mobility-dispatch-offer.type.js';
import type { TaxiOfferWishes } from '../taxi-ride-wish.type.js';

import type { TaxiAppOfferPickup } from './taxi-app-offer-pickup.type.js';
import type { TaxiAppViewPart } from './taxi-app-view-part.type.js';

/** One pending offer with its pickup and the passenger's wishes, so the offer card needs no read of its own. */
export interface TaxiAppDriverOffer {
    offer: MobilityDispatchOffer;
    pickup: TaxiAppViewPart<TaxiAppOfferPickup>;
    wishes: TaxiAppViewPart<TaxiOfferWishes>;
}
