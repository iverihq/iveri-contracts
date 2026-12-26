import type { TaxiCompanyCancellationReason } from './taxi-company-cancellation-reason.enum.js';

/** The longest sentence a company may add when it calls a ride off. */
export const TAXI_CALL_OFF_NOTE_MAX = 200;

/**
 * `POST /company/rides/:rideId/call-off`: the company ends a ride no driver has taken, one a passenger asked for
 * included. Refused with `ride-moved-on` once a driver has it, or it ended another way.
 */
export interface CallOffTaxiRideRequest {
    reason: TaxiCompanyCancellationReason;
    /** The company's own words, shown to the passenger as written and as the company's. */
    note?: string;
}
