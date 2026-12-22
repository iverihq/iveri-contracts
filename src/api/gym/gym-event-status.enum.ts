/** Where something the gym holds once stands. Read from the clock, except for `called-off`. */
export enum GymEventStatus {
    UPCOMING = 'upcoming',
    /** It has begun and is not over. */
    UNDER_WAY = 'under-way',
    OVER = 'over',
    /** The gym called it off and told everybody who had signed up. It stays so. */
    CALLED_OFF = 'called-off',
}
