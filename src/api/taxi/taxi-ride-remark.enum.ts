/**
 * What a passenger says was good or bad about a completed ride, beside the stars. A closed set, so a company reads
 * counts and nobody has to read, translate or remove what a stranger wrote.
 */
export enum TaxiRideRemark {
    CLEAN_CAR = 'clean-car',
    CALM_DRIVING = 'calm-driving',
    POLITE = 'polite',
    KNEW_THE_WAY = 'knew-the-way',
    HELPFUL = 'helpful',
    DIRTY_CAR = 'dirty-car',
    ROUGH_DRIVING = 'rough-driving',
    RUDE = 'rude',
    LONG_WAY_ROUND = 'long-way-round',
    CAME_LATE = 'came-late',
}

/** The good ones, in the order a screen offers them. Only these ever reach the driver. */
export const TAXI_RIDE_PRAISE = [
    TaxiRideRemark.CLEAN_CAR,
    TaxiRideRemark.CALM_DRIVING,
    TaxiRideRemark.POLITE,
    TaxiRideRemark.KNEW_THE_WAY,
    TaxiRideRemark.HELPFUL,
] as const;

/** The bad ones, in the order a screen offers them. The company reads them; the driver is never shown them. */
export const TAXI_RIDE_FAULTS = [
    TaxiRideRemark.DIRTY_CAR,
    TaxiRideRemark.ROUGH_DRIVING,
    TaxiRideRemark.RUDE,
    TaxiRideRemark.LONG_WAY_ROUND,
    TaxiRideRemark.CAME_LATE,
] as const;
