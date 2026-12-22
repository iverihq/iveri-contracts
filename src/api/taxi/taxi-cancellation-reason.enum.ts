/**
 * Why a ride was called off, when somebody said. A closed set, because a company reads these as counts and free
 * text would be another unbounded place a passenger's words are kept. `driver-asked` exists because a driver cannot
 * cancel; one who needs to asks the passenger.
 */
export enum TaxiCancellationReason {
    CHANGED_PLANS = 'changed-plans',
    WAITED_TOO_LONG = 'waited-too-long',
    WRONG_PICKUP = 'wrong-pickup',
    FOUND_ANOTHER_RIDE = 'found-another-ride',
    DRIVER_ASKED = 'driver-asked',
    OTHER = 'other',
    /** The driver waited at the pickup and nobody came. Only `POST /rides/:rideId/no-show` gives it. */
    NO_SHOW = 'no-show',
}

/** What a passenger, or a dispatcher for a caller, may give as their reason: every one but the driver's own. */
export type TaxiStatedCancellationReason = Exclude<TaxiCancellationReason, TaxiCancellationReason.NO_SHOW>;
