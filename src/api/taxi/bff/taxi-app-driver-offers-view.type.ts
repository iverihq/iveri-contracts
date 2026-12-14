import type { TaxiAppDriverOffer } from './taxi-app-driver-offer.type.js';

/**
 * The driver's pending offers, each with its pickup, in one answer from `taxi-app-bff`: what the offer list polls and
 * refetches on a realtime hint, where the app used to read the list and then each offer's dispatch.
 *
 * **The list is the answer**: `iveri-mobility-api`'s own status reaches the app unchanged, its 404 included (this
 * person is not set up as a driver). One offer's pickup failing is that offer's gap.
 */
export interface TaxiAppDriverOffersView {
    items: TaxiAppDriverOffer[];
}
