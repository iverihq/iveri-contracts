/** How one kind of message to a diner goes out. */
export enum RestaurantMessageWay {
    EMAIL = 'email',
    /** By SMS, and by email whenever the SMS cannot go. */
    SMS = 'sms',
    BOTH = 'both',
}
