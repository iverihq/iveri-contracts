/**
 * What a passenger reports about a ride that ended. A closed set, so a company reads its issues as counts and routes
 * them; the passenger's own words go in the optional note.
 */
export enum TaxiRideIssueKind {
    /** Something was left in the car. */
    LOST_ITEM = 'lost-item',
    /** How the driver behaved. */
    DRIVER_CONDUCT = 'driver-conduct',
    /** The way the driver went, or the fare. */
    ROUTE_OR_FARE = 'route-or-fare',
    /** The car itself: clean, safe, as described. */
    VEHICLE = 'vehicle',
    /** The passenger felt unsafe. */
    SAFETY = 'safety',
    OTHER = 'other',
    /** The driver ended the ride because nobody came, and the passenger says they were there. Only on such a ride. */
    NOT_PICKED_UP = 'not-picked-up',
}
