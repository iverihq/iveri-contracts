import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { TaxiBoardRide } from './taxi-admin.type.js';
import type { TaxiFoundItemAnswer } from './taxi-found-item-answer.enum.js';
import type { TaxiFoundItemStatus } from './taxi-found-item-status.enum.js';

/**
 * Something the driver found in the car after a completed ride: one report per ride. The driver, the ride's passenger
 * and the company read the same thing. `description` and `collectNote` are null once the ride is past the location
 * retention window; `collectNote` is also null until the company writes it.
 */
export interface TaxiFoundItem {
    id: UUID;
    rideId: UUID;
    /** In the driver's words: what it is. */
    description: Nullable<string>;
    status: TaxiFoundItemStatus;
    /** What the passenger said about it; null until they answer. They may change it while the item is open. */
    answer: Nullable<TaxiFoundItemAnswer>;
    answeredAt: Nullable<IsoDateTime>;
    /** Where and when to collect it, in the company's words. */
    collectNote: Nullable<string>;
    createdAt: IsoDateTime;
    closedAt: Nullable<IsoDateTime>;
}

/** `POST /rides/:rideId/driver/found-item`, by the ride's own driver. */
export interface ReportTaxiFoundItemRequest {
    description: string;
}

/** `POST /rides/:rideId/found-item/answer`, by the ride's passenger. */
export interface AnswerTaxiFoundItemRequest {
    answer: TaxiFoundItemAnswer;
}

/** `PUT /company/found-items/:itemId/collect-note`: written again, it replaces what the passenger reads. */
export interface SaveTaxiFoundItemCollectNoteRequest {
    collectNote: string;
}

/** `POST /company/found-items/:itemId/close`. Closing one already closed changes nothing. */
export interface CloseTaxiFoundItemRequest {
    outcome: TaxiFoundItemStatus.HANDED_BACK | TaxiFoundItemStatus.UNCLAIMED;
}

/** A found item as the company sees it, with the ride it was found after. */
export interface TaxiCompanyFoundItem extends TaxiFoundItem {
    ride: TaxiBoardRide;
}

/** `GET /company/found-items?isOpen=&limit=&offset=`: open ones oldest first, closed ones newest first. */
export type TaxiCompanyFoundItemsPage = Paginated<TaxiCompanyFoundItem>;
