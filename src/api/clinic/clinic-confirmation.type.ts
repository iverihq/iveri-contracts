import type { ClinicConfirmationOutcome } from './clinic-confirmation-outcome.enum.js';

/**
 * Reception recording whether a client is coming (`POST /appointments/:id/confirmation`), for a visit still booked. The
 * client says so themselves with `POST /me/appointments/:id/confirm`, which has no body. A visit nobody confirmed keeps
 * its time: calling it off is the clinic's decision.
 */
export interface RecordClinicConfirmationRequest {
    outcome: ClinicConfirmationOutcome;
}
