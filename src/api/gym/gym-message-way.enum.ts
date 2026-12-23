/** How one kind of message to a member goes out. */
export enum GymMessageWay {
    EMAIL = 'email',
    /** By SMS, and by email whenever the SMS cannot go. */
    SMS = 'sms',
    BOTH = 'both',
}
