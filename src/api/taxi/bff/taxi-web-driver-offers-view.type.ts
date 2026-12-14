import type { CursorPage } from '../../../type/cursor-page.type.js';

import type { TaxiWebDriverOffer } from './taxi-web-driver-offer.type.js';

/**
 * `GET /screens/driver/offers` on `taxi-web-bff`: one page of the driver's own pending offers, each with its pickup, in
 * one answer where the page used to read the list and then each card's dispatch on its own (one plus one per offer).
 *
 * The page is iveri-mobility-api's own cursor page (`GET /dispatch-offers?status=pending`); `nextCursor` reads the next.
 */
export type TaxiWebDriverOffersView = CursorPage<TaxiWebDriverOffer>;
