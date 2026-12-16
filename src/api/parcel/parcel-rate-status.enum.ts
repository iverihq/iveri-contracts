/** How the lari value of an amount was found. Nothing is ever guessed: a missing rate leaves the value null. */
export enum ParcelRateStatus {
    NOT_NEEDED = 'not-needed',
    OFFICIAL = 'official',
    EARLIER_DAY = 'earlier-day',
    OVERRIDDEN = 'overridden',
    PENDING = 'pending',
}
