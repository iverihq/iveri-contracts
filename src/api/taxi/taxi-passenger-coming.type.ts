/**
 * `POST /rides/:rideId/coming`: the passenger tells a driver who is on the way, or already waiting, when they will be at
 * the car. It can be said again, and the last one counts.
 */
export interface SayTaxiPassengerComingRequest {
    /** A whole number from 0, "I am here", to 10. */
    minutes: number;
}
