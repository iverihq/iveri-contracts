/**
 * Why a passenger called a ride off, when they said. A closed set, because a company reads these as counts and free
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
}
