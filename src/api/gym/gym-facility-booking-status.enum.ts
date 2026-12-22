/** What became of a slot somebody booked. */
export enum GymFacilityBookingStatus {
    BOOKED = 'booked',
    /** The member gave it up. */
    GIVEN_UP = 'given-up',
    /** The gym called it off, and told the member. */
    CALLED_OFF = 'called-off',
}
