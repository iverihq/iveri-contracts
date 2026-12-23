/** How one kind of message about an order goes out. */
export enum OrderMessageWay {
    EMAIL = 'email',
    /** By SMS, and by email whenever the SMS cannot go. */
    SMS = 'sms',
    BOTH = 'both',
}
