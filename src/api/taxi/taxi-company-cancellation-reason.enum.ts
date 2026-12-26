/**
 * Why the company called off a ride nobody had taken yet. Apart from `TaxiCancellationReason`, which is what a passenger
 * says, so neither side's reasons are ever counted as the other's. The passenger reads it in their own language.
 */
export enum TaxiCompanyCancellationReason {
    NO_DRIVER_AVAILABLE = 'no-driver-available',
    CANNOT_REACH_PICKUP = 'cannot-reach-pickup',
    WEATHER_OR_ROADS = 'weather-or-roads',
    CLOSING_EARLY = 'closing-early',
    BOOKED_TWICE = 'booked-twice',
    OTHER = 'other',
}
