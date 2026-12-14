import type { CursorPage } from '../../../type/cursor-page.type.js';

import type { DeliveryWebCourierOffer } from './delivery-web-courier-offer.type.js';

/**
 * `GET /screens/courier/offers` on `delivery-web-bff`: one page of the courier's own pending offers, each with its
 * pickup, in one answer where the page would otherwise read the list and then each card's dispatch on its own.
 *
 * The page is iveri-mobility-api's own cursor page (`GET /dispatch-offers?status=pending`); `nextCursor` reads the next.
 * Mobility's 404 (this person is not set up as a courier) reaches the page unchanged.
 */
export type DeliveryWebCourierOffersView = CursorPage<DeliveryWebCourierOffer>;
