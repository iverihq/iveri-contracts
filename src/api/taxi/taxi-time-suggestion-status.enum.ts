/** Where a company's suggestion of another time stands. */
export enum TaxiTimeSuggestionStatus {
    /** The passenger can still answer it. */
    OPEN = 'open',
    ACCEPTED = 'accepted',
    DECLINED = 'declined',
    /** Nobody answered in time; the booking stands as it was. */
    EXPIRED = 'expired',
}
