/**
 * What a passenger may ask of a ride. A wish is a request the driver reads before accepting: it changes no price and
 * promises nothing. Nothing here may be a legal or a safety matter (a child seat, a wheelchair), because a driver who
 * accepts has not promised it.
 */
export enum TaxiRideWish {
    /** The passenger would rather not talk. */
    QUIET_RIDE = 'quiet-ride',
    /** A hand with bags at the pickup and the drop-off. */
    LUGGAGE_HELP = 'luggage-help',
    /** More bags than usual, so the boot should be empty. */
    LARGE_LUGGAGE = 'large-luggage',
    /** An animal is travelling too. */
    PET = 'pet',
    /** Air conditioning on when it is hot. */
    AIR_CONDITIONING = 'air-conditioning',
}
