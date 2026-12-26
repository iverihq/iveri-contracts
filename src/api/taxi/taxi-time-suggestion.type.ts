import type { IsoDateTime } from '../../type/iso-date-time.type.js';

import type { TaxiTimeSuggestionStatus } from './taxi-time-suggestion-status.enum.js';

/**
 * Another time the company asks about for a passenger's own booking. It moves nothing until the passenger accepts it, and
 * the agreed fare stays. Gone (null on the ride) once the company takes it back, or the passenger changes the booking.
 */
export interface TaxiTimeSuggestion {
    scheduledFor: IsoDateTime;
    status: TaxiTimeSuggestionStatus;
    suggestedAt: IsoDateTime;
    /** Until when the passenger can answer. */
    expiresAt: IsoDateTime;
}

/** `POST /company/rides/:rideId/time-suggestion`; `DELETE` on the same path takes an open one back. */
export interface SuggestTaxiRideTimeRequest {
    scheduledFor: IsoDateTime;
}

/**
 * `POST /rides/:rideId/time-suggestion/accept` and `/decline`, by the passenger. It names the time that was read, so an
 * answer never lands on a suggestion made after it.
 */
export interface AnswerTaxiTimeSuggestionRequest {
    scheduledFor: IsoDateTime;
}
